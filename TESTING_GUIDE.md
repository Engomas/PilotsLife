# 🧪 Guia de Testes - Pilots Life v2.0

## Como Testar as Novas Funcionalidades

---

## 1. 🆕 Testar Novas Aeronaves (60 total)

### Passo a Passo:
1. Abra o Pilots Life
2. Crie ou carregue uma carreira
3. Vá para a aba **"Aeronaves"**
4. Role pela lista e observe:
   - ✅ Total de 60 aeronaves (antes eram 20)
   - ✅ Nomes dos desenvolvedores nos modelos:
     - Boeing 737-700/800/900 **(PMDG)**
     - Boeing 777-300ER **(PMDG)**
     - DHC-2 Beaver **(Black Square)**
     - DHC-3 Otter **(Black Square)**
     - DHC-6 Twin Otter **(Black Square)**
     - Pilatus PC-12 NGX **(Carenado)**
     - Cessna 441 Conquest II **(Carenado)**
     - Piper J-3 Cub **(Carenado)**
     - Airbus A320 **(FlyByWire)**
     - E muitos outros...

### O Que Verificar:
- [ ] Lista mostra 60 aeronaves diferentes
- [ ] Desenvolvedores aparecem entre parênteses
- [ ] Aeronaves variam de Piper Cub até A380
- [ ] Preços variam de R$ 0 (C152) até R$ 5.500.000 (A380)
- [ ] Requisitos mostram horas e saldo necessários
- [ ] Especificações técnicas estão completas

---

## 2. 🌎 Testar Novos Aeroportos (168 total)

### Passo a Passo:
1. Na tela principal, veja **"Localização"** no card de status
2. Aceite diferentes contratos e observe os destinos
3. Complete voos para se mover entre aeroportos

### Aeroportos para Testar:

#### Brasil (50 aeroportos)
- **Grandes**: SBGR (Guarulhos), SBGL (Galeão), SBBR (Brasília)
- **Regionais**: SBFL (Florianópolis), SBLO (Londrina), SBFI (Foz do Iguaçu)
- **Pequenos**: SBJD (Jundiaí), SDCO (Sorocaba), SBML (Marília)

#### América do Sul
- **Argentina**: SAEZ (Buenos Aires), SAWH (Ushuaia), SAZS (Bariloche)
- **Chile**: SCEL (Santiago), SCCI (Punta Arenas)
- **Peru**: SPJC (Lima), SPZO (Cusco)
- **Colômbia**: SKBO (Bogotá), SKCL (Cali)

#### América Central e Caribe
- **México**: MMMX (Cidade do México), MMUN (Cancún)
- **Cuba**: MUHA (Havana), MUVR (Varadero)
- **Jamaica**: MKJP (Kingston)
- **Rep. Dominicana**: MDPC (Punta Cana)

#### América do Norte
- **EUA**: KMIA (Miami), KJFK (New York), KLAX (Los Angeles)
- **Canadá**: CYYZ (Toronto), CYVR (Vancouver)

### O Que Verificar:
- [ ] Contratos mostram aeroportos de diversos países
- [ ] Códigos ICAO estão corretos (4 letras)
- [ ] Nomes completos dos aeroportos aparecem
- [ ] Preços de combustível variam por região
- [ ] Distâncias são calculadas corretamente

---

## 3. ⏱️ Testar Tempo de Voo Manual

### Passo a Passo:
1. Aceite qualquer contrato
2. Clique em **"Registrar Voo"**
3. Observe o formulário atualizado:

```
┌─────────────────────────────────────────┐
│ Registrar Voo Completado                │
├─────────────────────────────────────────┤
│                                         │
│ Rota: SBGR → SBBR                      │
│ Distância: 875 km                       │
│ Aeronave: Cessna 152                    │
│                                         │
│ Combustível Consumido (litros) *       │
│ [________]                              │
│ Consumo estimado: 64 - 96 L (aprox. 80)│
│                                         │
│ Tempo de Voo (horas) *        ← NOVO!  │
│ [________]                              │
│ Tempo estimado: ~4.7 horas              │
│                                         │
│ [Confirmar Voo]                         │
└─────────────────────────────────────────┘
```

### Teste Diferentes Cenários:

#### Teste 1: Tempo Normal
- Combustível: `80`
- Tempo: `4.5`
- ✅ Deve aceitar e registrar

#### Teste 2: Tempo Diferente do Estimado
- Combustível: `85`
- Tempo: `5.2` (mais que estimado)
- ✅ Deve aceitar (vento de proa, desvios)

#### Teste 3: Tempo Muito Curto
- Combustível: `75`
- Tempo: `1.0` (impossível para 875km)
- ⚠️ Deve avisar mas ainda permitir (piloto sabe o que faz)

#### Teste 4: Campo Vazio
- Combustível: `80`
- Tempo: `[vazio]`
- ❌ Deve mostrar: "Informe o tempo de voo"

### O Que Verificar:
- [ ] Novo campo "Tempo de Voo (horas)" aparece
- [ ] Sistema mostra tempo estimado como referência
- [ ] Campo aceita decimais (ex: 2.5, 3.7)
- [ ] Validação exige preenchimento
- [ ] Após registrar, horas acumuladas aumentam pelo valor informado
- [ ] Livro de registros mostra o tempo correto

---

## 4. 🗑️ Testar Exclusão de Carreira

### Preparação:
1. Crie uma **carreira de teste**:
   - Nome: "Teste Exclusão"
   - Dados qualquer
   - Crie a carreira

2. Saia da carreira (botão "Sair")

### Passo a Passo do Teste:

#### Teste 1: Cancelamento na Primeira Confirmação
1. Clique em **"Carregar Carreira"**
2. Encontre "Teste Exclusão"
3. Clique no **ícone de lixeira vermelha** 🗑️
4. Janela aparece:
```
⚠️ ATENÇÃO: Deseja realmente excluir a carreira de "Teste Exclusão"?

Esta ação é IRREVERSÍVEL e todos os dados serão perdidos:
- Histórico de voos
- Progresso
- Saldo e aeronaves

Digite OK para confirmar a exclusão.

[Cancelar] [OK]
```
5. Clique em **"Cancelar"**
6. ✅ Carreira deve permanecer na lista

#### Teste 2: Cancelamento na Segunda Confirmação
1. Clique novamente na **lixeira**
2. Clique em **"OK"** na primeira confirmação
3. Segunda janela aparece:
```
Para confirmar a exclusão permanente da carreira "Teste Exclusão", digite: EXCLUIR

[Campo de texto]

[Cancelar] [OK]
```
4. Digite qualquer coisa MENOS "EXCLUIR" (ex: "excluir", "sim", "ok")
5. ✅ Deve mostrar: "Exclusão cancelada"
6. ✅ Carreira deve permanecer na lista

#### Teste 3: Exclusão Bem-Sucedida
1. Clique novamente na **lixeira**
2. Clique em **"OK"** na primeira confirmação
3. Digite exatamente: `EXCLUIR` (maiúsculas, sem espaços)
4. Clique em **"OK"**
5. ✅ Loading aparece
6. ✅ Mensagem: "Carreira 'Teste Exclusão' excluída com sucesso"
7. ✅ Carreira desaparece da lista
8. ✅ Não pode ser recuperada

### O Que Verificar:
- [ ] Botão de lixeira é vermelho (btn-danger)
- [ ] Botão não afeta clique na carreira
- [ ] Primeira confirmação mostra riscos
- [ ] Segunda confirmação exige "EXCLUIR" exato
- [ ] Exclusão remove permanentemente
- [ ] Lista atualiza automaticamente
- [ ] Feedback visual em todas as etapas

---

## 5. ✅ Teste de Integração Completo

### Cenário: Carreira do Zero até Jato

1. **Criar Carreira**
   - Nome: "Piloto Pro"
   - Criar e começar

2. **Voos Iniciais** (C152)
   - Aceitar contrato curto (100-200 km)
   - "Voar" no simulador (simular)
   - Registrar: Combustível `25L`, Tempo `1.2h`
   - Verificar saldo e horas aumentaram

3. **Abastecer**
   - Ir em "Abastecimento"
   - Encher tanque
   - Verificar saldo diminuiu

4. **Progredir** (repetir voos)
   - Fazer 20+ voos curtos
   - Acumular R$ 50.000+
   - Acumular 30+ horas

5. **Alugar Nova Aeronave**
   - Ir em "Aeronaves"
   - Procurar **Piper PA-28** (Carenado)
   - Verificar se está desbloqueado
   - Alugar
   - Selecionar como atual

6. **Voar com Nova Aeronave**
   - Aceitar contratos maiores
   - Registrar tempos maiores (PA-28 é mais rápido)
   - Verificar progressão

7. **Explorar Continente**
   - Voar para Argentina
   - Depois Chile
   - Depois Peru
   - Verificar novos aeroportos

8. **Meta: Jato Executivo**
   - Continuar até 500+ horas
   - Acumular R$ 500.000+
   - Alugar **Pilatus PC-24** (Carenado) ou **Citation**
   - Voar rotas internacionais longas

9. **Gerenciar Carreiras**
   - Criar segunda carreira "Piloto Experimental"
   - Alternar entre carreiras
   - Excluir uma delas

### Checklist Final:
- [ ] Sistema persiste dados corretamente
- [ ] Tempo manual funciona em todas as aeronaves
- [ ] Aeroportos novos aparecem nos contratos
- [ ] Preços de combustível variam
- [ ] Exclusão funciona com segurança
- [ ] Múltiplas carreiras isoladas
- [ ] Performance adequada com 60 aeronaves e 168 aeroportos

---

## 🐛 Problemas Conhecidos / Reportar

Se encontrar algum problema, verifique:

### Aeronaves
- [ ] Todas as 60 aparecem na lista?
- [ ] Desenvolvedores estão entre parênteses?
- [ ] Especificações fazem sentido?
- [ ] Preços progressivos?

### Aeroportos
- [ ] Contratos geram para aeroportos válidos?
- [ ] Códigos ICAO com 4 letras?
- [ ] Distâncias calculadas corretamente?
- [ ] Preços de combustível razoáveis?

### Tempo Manual
- [ ] Campo aparece no formulário?
- [ ] Aceita decimais (2.5)?
- [ ] Validação funciona?
- [ ] Horas acumulam corretamente?

### Exclusão
- [ ] Botão aparece?
- [ ] Confirmações funcionam?
- [ ] Exclusão é permanente?
- [ ] Lista atualiza?

---

## 📊 Resultados Esperados

Após todos os testes:

✅ **60 aeronaves** funcionais e acessíveis
✅ **168 aeroportos** gerando contratos válidos
✅ **Tempo manual** registrando precisamente
✅ **Exclusão segura** protegendo dados
✅ **Sistema estável** com performance ótima
✅ **Experiência premium** com desenvolvedores renomados

---

**Bons testes, Comandante! 🧪✈️**

*Se tudo funcionar conforme esperado, o sistema está pronto para produção!*
