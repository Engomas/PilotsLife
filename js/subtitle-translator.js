const fileInput = document.getElementById('srt-file');
const apiKeyInput = document.getElementById('api-key');
const modelInput = document.getElementById('model');
const timeOffsetInput = document.getElementById('time-offset');
const outputNameInput = document.getElementById('output-name');
const processBtn = document.getElementById('process-btn');
const downloadBtn = document.getElementById('download-btn');
const statusLog = document.getElementById('status-log');
const preview = document.getElementById('preview');
const directLinkEl = document.getElementById('direct-link');
const copyLinkBtn = document.getElementById('copy-link-btn');

let outputSrt = '';

function appendStatus(message) {
  statusLog.textContent += `\n${message}`;
  statusLog.scrollTop = statusLog.scrollHeight;
}

function parseTimeToMs(value) {
  const match = value.match(/^(\d{2}):(\d{2}):(\d{2}),(\d{3})$/);
  if (!match) throw new Error(`Timestamp inválido: ${value}`);
  const [, hh, mm, ss, ms] = match.map(Number);
  return (((hh * 60) + mm) * 60 + ss) * 1000 + ms;
}

function formatMs(ms) {
  const safe = Math.max(0, Math.round(ms));
  const hh = Math.floor(safe / 3600000);
  const mm = Math.floor((safe % 3600000) / 60000);
  const ss = Math.floor((safe % 60000) / 1000);
  const mss = safe % 1000;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')},${String(mss).padStart(3, '0')}`;
}

function parseSrt(content) {
  const blocks = content.trim().split(/\n\s*\n/);
  return blocks.map((block) => {
    const lines = block.split(/\n/).map((line) => line.replace(/\r/g, ''));
    const index = Number(lines[0]?.trim());
    const timing = lines[1]?.trim();
    const textLines = lines.slice(2);
    const [start, end] = (timing || '').split(' --> ');

    return { index, start, end, textLines };
  }).filter((item) => Number.isFinite(item.index) && item.start && item.end);
}

function buildSrt(cues) {
  return `${cues.map((cue) => [cue.index, `${cue.start} --> ${cue.end}`, ...cue.textLines].join('\n')).join('\n\n')}\n`;
}

function shiftTiming(cues, offsetSeconds) {
  const delta = Number(offsetSeconds) * 1000;
  return cues.map((cue) => {
    const startMs = parseTimeToMs(cue.start) + delta;
    const endMs = parseTimeToMs(cue.end) + delta;
    return {
      ...cue,
      start: formatMs(startMs),
      end: formatMs(Math.max(startMs, endMs))
    };
  });
}

async function translateCues(cues, apiKey, model) {
  const payload = cues.map((cue) => ({ index: cue.index, lines: cue.textLines }));

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: 'system',
          content: 'Você é um tradutor especialista em legendas audiovisuais. Detecte o idioma de entrada e traduza para português do Brasil natural, localizado e contextualizado, preservando o mesmo número de linhas por bloco.'
        },
        {
          role: 'user',
          content: `Retorne SOMENTE JSON válido no formato {"sourceLanguage":"...","translated":[{"index":1,"lines":["..."]}]}.\n\nBlocos de legenda:\n${JSON.stringify(payload)}`
        }
      ],
      text: {
        format: {
          type: 'json_schema',
          name: 'srt_translation',
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              sourceLanguage: { type: 'string' },
              translated: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    index: { type: 'number' },
                    lines: {
                      type: 'array',
                      items: { type: 'string' }
                    }
                  },
                  required: ['index', 'lines']
                }
              }
            },
            required: ['sourceLanguage', 'translated']
          }
        }
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Falha na tradução (${response.status}). Confira sua API key e tente novamente. Detalhes: ${errText}`);
  }

  const data = await response.json();
  const outputText = data.output_text || data.output?.[0]?.content?.[0]?.text;
  if (!outputText) throw new Error('A IA não retornou conteúdo válido. Tente novamente com o mesmo arquivo.');

  return JSON.parse(outputText);
}

function initializeLinkHelper() {
  const link = window.location.href;
  directLinkEl.textContent = link;
  copyLinkBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link);
      appendStatus('Link copiado com sucesso.');
    } catch (_error) {
      appendStatus('Não consegui copiar automaticamente. Copie manualmente o link acima.');
    }
  });
}

processBtn.addEventListener('click', async () => {
  statusLog.textContent = 'Iniciando processamento...';
  preview.textContent = '';
  downloadBtn.disabled = true;
  outputSrt = '';

  try {
    const file = fileInput.files?.[0];
    if (!file) throw new Error('Selecione um arquivo .SRT primeiro.');
    if (!file.name.toLowerCase().endsWith('.srt')) throw new Error('Esse arquivo não é .SRT. Selecione um arquivo com final .srt.');

    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) throw new Error('Cole sua OpenAI API Key (começa com sk-).');

    const model = modelInput.value.trim() || 'gpt-4.1';
    const offset = Number(timeOffsetInput.value || '0');

    appendStatus('Lendo arquivo de legenda...');
    const source = await file.text();
    const cues = parseSrt(source);
    if (!cues.length) throw new Error('Não consegui ler blocos válidos no SRT. Verifique se o arquivo está no formato padrão.');

    appendStatus(`Blocos encontrados: ${cues.length}`);
    appendStatus('Traduzindo e localizando para pt-BR...');
    const translation = await translateCues(cues, apiKey, model);
    appendStatus(`Idioma de origem detectado: ${translation.sourceLanguage}`);

    const translatedMap = new Map(translation.translated.map((item) => [item.index, item.lines]));
    const merged = cues.map((cue) => ({ ...cue, textLines: translatedMap.get(cue.index) || cue.textLines }));

    appendStatus(`Aplicando ajuste de tempo: ${offset}s`);
    const shifted = shiftTiming(merged, offset);

    outputSrt = buildSrt(shifted);
    preview.textContent = outputSrt.slice(0, 3000);

    const suggested = file.name.replace(/\.srt$/i, '-ptbr.srt');
    outputNameInput.value = outputNameInput.value.trim() || suggested;

    appendStatus('Concluído. Agora clique em "Baixar SRT".');
    downloadBtn.disabled = false;
  } catch (error) {
    appendStatus(`Erro: ${error.message}`);
  }
});

downloadBtn.addEventListener('click', () => {
  if (!outputSrt) return;

  const fileName = (outputNameInput.value.trim() || 'legenda-traduzida.srt').replace(/\s+/g, '-');
  const blob = new Blob([outputSrt], { type: 'application/x-subrip;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName.toLowerCase().endsWith('.srt') ? fileName : `${fileName}.srt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

initializeLinkHelper();
