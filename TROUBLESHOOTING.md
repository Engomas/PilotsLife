# 🔧 Guia de Solução de Problemas - Pilots Life

## 🚨 Problema: Link Compartilhado Não Funciona

### Sintomas Comuns
- ❌ Página abre mas fica em branco
- ❌ Mostra "Erro ao carregar dados"
- ❌ Fica travado em "Carregando..."
- ❌ Console mostra erros de API

---

## 🔍 Diagnóstico Rápido

### Passo 1: Abrir Console do Navegador
1. Pressione **F12** (ou Command+Option+I no Mac)
2. Vá para a aba **Console**
3. Recarregue a página (F5 ou Ctrl+R)
4. Procure por mensagens de erro em vermelho

### Passo 2: Verificar Informações de Debug
Ao abrir o console, você deve ver:
```
=== Pilots Life v2.1 ===
URL: [sua URL aqui]
Protocol: https:
Host: [seu domínio]
Pathname: /[caminho]
```

### Passo 3: Verificar Requisições de API
No console, procure por:
```
API Base URL: [URL da API]
Fetching aircraft...
Loaded X aircraft
Fetching airports...
Loaded Y airports
```

---

## ✅ Soluções por Tipo de Erro

### Erro 1: "Failed to fetch" ou "Não foi possível conectar"

**Causa**: API não está acessível ou problema de CORS

**Soluções**:

1. **Verificar se o projeto foi publicado corretamente**
   ```
   - Vá para a aba Publish
   - Verifique se status é "Publicado"
   - Copie a URL oficial do Publish
   - Use ESSA URL para compartilhar (não use localhost)
   ```

2. **Verificar se a URL está completa**
   ```
   ✅ Correto: https://seu-dominio.com/pilots-life
   ❌ Errado: https://seu-dominio.com (faltando /pilots-life)
   ```

3. **Limpar cache do navegador**
   ```
   Chrome: Ctrl+Shift+Delete
   Safari: Command+Option+E
   Firefox: Ctrl+Shift+Delete
   ```

---

### Erro 2: "404 Not Found" na API

**Causa**: Caminho da API está incorreto

**Soluções**:

1. **Verificar estrutura de arquivos**
   ```
   Certifique-se que a API está acessível em:
   https://sua-url/tables/players
   ```

2. **Teste direto da API**
   ```
   No navegador, acesse:
   https://sua-url/tables/players?page=1&limit=1
   
   Deve retornar JSON com dados dos jogadores
   ```

3. **Verificar configuração do servidor**
   ```
   A plataforma Publish deve configurar automaticamente
   Se não funcionar, verifique com o suporte da plataforma
   ```

---

### Erro 3: Página em branco (nenhum erro)

**Causa**: JavaScript não está carregando ou erro silencioso

**Soluções**:

1. **Verificar no console se há erros de sintaxe**
   ```
   Procure por "Syntax Error" ou "Unexpected token"
   ```

2. **Verificar se todos os arquivos JS carregaram**
   ```
   Abra o console e digite:
   typeof App
   typeof API
   typeof Utils
   
   Todos devem retornar "object" ou "function"
   ```

3. **Forçar reload sem cache**
   ```
   Ctrl+Shift+R (Windows/Linux)
   Command+Shift+R (Mac)
   ```

---

### Erro 4: "Dados incompletos: aeronaves ou aeroportos não carregados"

**Causa**: Banco de dados vazio ou não populado

**Soluções**:

1. **Verificar se o banco foi populado**
   ```
   O banco deve ter:
   - 60 aeronaves
   - 468+ aeroportos
   ```

2. **Re-publicar o projeto**
   ```
   - Vá para Publish tab
   - Clique em "Re-publicar" ou "Update"
   - Aguarde conclusão
   - Teste novamente
   ```

3. **Verificar dados manualmente**
   ```
   Acesse: https://sua-url/tables/aircraft?page=1&limit=1
   Acesse: https://sua-url/tables/airports?page=1&limit=1
   
   Ambos devem retornar dados
   ```

---

## 🌐 Problemas Específicos de Plataforma

### Problema: URL diferente entre desenvolvimento e produção

**Solução Automática Implementada**: ✅
```javascript
// O código agora detecta automaticamente a URL base
// Funciona em qualquer domínio sem configuração manual
```

**Como verificar**:
1. Abra o console
2. Procure por: `API Base URL: ...`
3. Deve mostrar a URL correta do seu ambiente

---

### Problema: CORS (Cross-Origin Resource Sharing)

**Sintoma**: 
```
Access to fetch at '...' from origin '...' has been blocked by CORS policy
```

**Causa**: API não permite requisições do seu domínio

**Solução**:
1. A plataforma Publish deve configurar CORS automaticamente
2. Se não funcionar, entre em contato com suporte da plataforma
3. Informe que precisa de CORS habilitado para APIs REST

---

## 📱 Problemas Específicos de Mobile

### Problema: Funciona no desktop mas não no mobile

**Soluções**:

1. **Verificar conexão de dados**
   ```
   - Teste com WiFi
   - Teste com dados móveis
   - Verifique se não está em modo avião
   ```

2. **Limpar cache do navegador mobile**
   ```
   iOS Safari: Ajustes > Safari > Limpar Histórico
   Android Chrome: Configurações > Privacidade > Limpar dados
   ```

3. **Testar em modo anônimo/privado**
   ```
   iOS: Modo Privado do Safari
   Android: Modo Anônimo do Chrome
   ```

---

## 🔧 Checklist de Verificação Completa

Antes de reportar um bug, verifique:

### Ambiente
- [ ] URL está correta e completa
- [ ] Projeto foi publicado (não é localhost)
- [ ] Navegador é moderno (Chrome, Firefox, Safari, Edge)
- [ ] JavaScript está habilitado
- [ ] Sem extensões bloqueando (AdBlock, etc.)

### Conexão
- [ ] Internet está funcionando
- [ ] Outras páginas web abrem normalmente
- [ ] Firewall não está bloqueando
- [ ] VPN não está interferindo

### Console
- [ ] Console não mostra erros críticos
- [ ] API Base URL está correto
- [ ] Aeronaves e aeroportos carregaram
- [ ] Sem erros de CORS

### Cache
- [ ] Cache foi limpo
- [ ] Tentou em modo anônimo
- [ ] Tentou forçar reload (Ctrl+Shift+R)

---

## 🆘 Como Obter Ajuda

### Informações para Incluir no Suporte

```markdown
**Problema**: [Descreva o que acontece]

**URL**: [Cole a URL completa]

**Navegador**: [Ex: Chrome 119, Safari 17, etc.]

**Dispositivo**: [Ex: iPhone 12, Windows 10, etc.]

**Console Logs**: 
[Cole os logs do console, especialmente:]
- URL exibida
- API Base URL
- Qualquer erro em vermelho

**Screenshot**: [Se possível, anexe]

**Passos para Reproduzir**:
1. [Primeiro passo]
2. [Segundo passo]
3. [Onde o erro acontece]
```

---

## 🎯 Soluções Rápidas Mais Comuns

### ⚡ 90% dos problemas são resolvidos por:

1. **Usar a URL correta da aba Publish**
   - ✅ Não use localhost
   - ✅ Use a URL que a plataforma gerou
   - ✅ Copie a URL completa (com https://)

2. **Limpar cache e reload**
   - ✅ Ctrl+Shift+R no desktop
   - ✅ Limpar cache no mobile
   - ✅ Testar em modo anônimo

3. **Verificar console por erros**
   - ✅ F12 → Console
   - ✅ Procure linhas vermelhas
   - ✅ Leia a mensagem de erro

4. **Re-publicar se necessário**
   - ✅ Publish tab → Update/Re-publish
   - ✅ Aguarde conclusão
   - ✅ Use a nova URL

---

## 📞 Contato e Suporte

### Recursos Disponíveis
- 📘 **README.md** - Documentação completa
- 📝 **CHANGELOG_v2.1.md** - Últimas mudanças
- 🧪 **TESTING_GUIDE_v2.1.md** - Guia de testes
- 🚀 **PUBLISH_INSTRUCTIONS.md** - Como publicar

### Canais de Suporte
1. Documentação do projeto (arquivos .md)
2. Console do navegador (F12)
3. Suporte da plataforma Publish
4. Issues/bugs através da plataforma

---

## ✅ Verificação Final

Depois de aplicar as soluções:

1. [ ] Link abre a página
2. [ ] Tela de seleção de carreira aparece
3. [ ] Console não mostra erros críticos
4. [ ] Consegue criar nova carreira
5. [ ] Consegue ver contratos
6. [ ] Funciona em mobile
7. [ ] Funciona em diferentes navegadores

---

**Pilots Life v2.1**  
🔧 *Problemas? Nós ajudamos!*  
✈️ *Céus azuis e troubleshooting rápido!*
