# 🧪 Guia de Testes - Pilots Life v2.1

## 📋 Como Testar as Correções

---

## ✅ Teste 1: Seleção de Carreira no Mobile

### Objetivo
Verificar se é possível clicar e carregar carreiras salvas em dispositivos móveis.

### Dispositivos Recomendados
- 📱 iPhone (iOS 12+)
- 📱 Android (5.0+)
- 📱 iPad/Tablets

### Passos para Testar

1. **Abrir o Pilots Life no mobile**
   ```
   - Use o navegador nativo (Safari no iOS, Chrome no Android)
   - Abra a URL do projeto
   ```

2. **Criar uma carreira de teste** (se não tiver)
   ```
   - Clique em "Nova Carreira"
   - Digite: "Teste Mobile"
   - Clique em "Criar Carreira"
   - Aguarde carregar
   - Clique em "Sair" (canto superior direito)
   ```

3. **Testar carregamento de carreira**
   ```
   - Clique em "Carregar Carreira"
   - Você verá a lista de carreiras
   - Toque em QUALQUER PARTE do card da carreira
   - Aguarde 1-2 segundos
   ```

4. **Verificações**
   - ✅ O card deve ter feedback visual ao tocar
   - ✅ A carreira deve carregar e mostrar o dashboard
   - ✅ Os dados devem aparecer corretamente
   - ✅ Não deve voltar para o menu

### ❌ Comportamento Antigo (Bug)
```
Problema: Tocava no card mas nada acontecia
Causa: Área clicável muito pequena
```

### ✅ Comportamento Novo (Corrigido)
```
Solução: Todo o card é clicável
Resultado: Carrega corretamente no primeiro toque
```

### 🎯 Resultado Esperado
**APROVADO** se:
- ✅ Card responde ao primeiro toque
- ✅ Carreira carrega corretamente
- ✅ Dashboard aparece com todos os dados

---

## ✅ Teste 2: Navegação Após Completar Voo

### Objetivo
Verificar se o jogador permanece no dashboard após completar um voo.

### Dispositivos
- 💻 Desktop (qualquer navegador)
- 📱 Mobile (iOS/Android)

### Passos para Testar

1. **Criar ou carregar uma carreira**
   ```
   - Se não tiver: criar nova carreira
   - Se tiver: carregar carreira existente
   ```

2. **Aceitar um contrato**
   ```
   - No dashboard, vá para aba "Contratos"
   - Escolha um contrato disponível
   - Clique para ver detalhes
   - Clique em "Aceitar Contrato"
   - Aguarde confirmação
   ```

3. **Simular voo no MSFS2020** (ou apenas para teste)
   ```
   - Anote a rota do contrato (ex: SBSP → SBKP)
   - Para teste rápido, pode inventar valores
   ```

4. **Registrar o voo**
   ```
   - Clique no botão "Registrar Voo" do contrato aceito
   - Digite tempo de voo: 1.5 (horas)
   - Digite combustível consumido: 30 (litros)
   - Clique em "Confirmar Voo"
   - Aguarde processar
   ```

5. **Verificações Importantes**
   - ✅ Modal de voo deve fechar
   - ✅ Alerta de sucesso deve aparecer: "Voo registrado com sucesso!"
   - ✅ Você deve PERMANECER no dashboard
   - ✅ Dashboard deve atualizar automaticamente:
     - Saldo aumentou
     - Horas de voo aumentaram
     - Combustível diminuiu
     - Localização mudou para destino
   - ✅ Contratos devem recarregar
   - ✅ Não deve voltar para o menu inicial

### ❌ Comportamento Antigo (Bug)
```
Problema: Após confirmar voo, voltava para menu inicial
Causa: window.location.reload() recarregava tudo
Resultado: Perdia contexto, tinha que fazer login de novo
```

### ✅ Comportamento Novo (Corrigido)
```
Solução: Atualização parcial dos dados
Resultado: Permanece no dashboard, dados atualizados
```

### 🎯 Resultado Esperado
**APROVADO** se:
- ✅ Permanece no dashboard
- ✅ Saldo atualizado corretamente
- ✅ Horas de voo atualizadas
- ✅ Combustível diminuído
- ✅ Localização mudou
- ✅ Contratos recarregados
- ✅ Interface fluida (sem reload)

---

## ✅ Teste 3: Novos Aeroportos

### Objetivo
Verificar se os novos aeroportos aparecem nos contratos.

### Passos para Testar

1. **Criar carreira ou carregar existente**

2. **Verificar aeroporto inicial**
   ```
   - Dashboard → Localização
   - Anote o código ICAO (ex: SBSP)
   ```

3. **Atualizar contratos várias vezes**
   ```
   - Clique em "Atualizar" na aba Contratos
   - Aguarde 10 minutos ou force atualização
   - Repita 3-5 vezes
   ```

4. **Verificar destinos**
   ```
   - Olhe os destinos dos contratos
   - Verifique se aparecem novos aeroportos:
     - Brasil: SBCG, SBMT, SBTE, SBSL, etc.
     - México: MMTO, MMVR, MMMD, etc.
     - América do Sul: SCCI, SKCG, SPJL, etc.
   ```

5. **Testar voo para novo aeroporto**
   ```
   - Aceite contrato para novo aeroporto
   - Registre voo
   - Verifique se localização atualiza corretamente
   ```

### 🎯 Resultado Esperado
**APROVADO** se:
- ✅ Novos códigos ICAO aparecem nos contratos
- ✅ Nomes dos aeroportos estão corretos
- ✅ Coordenadas funcionam (distância calculada)
- ✅ Preços de combustível aparecem
- ✅ Voos para novos aeroportos funcionam

### 📝 Lista de Verificação Rápida

Novos aeroportos que DEVEM aparecer:

**Brasil**:
- ✅ SBCG - Campo Grande
- ✅ SBMT - Cuiabá
- ✅ SBTE - Teresina
- ✅ SBSL - São Luís
- ✅ SBCF - Confins

**México**:
- ✅ MMTO - Toluca
- ✅ MMVR - Veracruz
- ✅ MMMD - Morelia

**América do Sul**:
- ✅ SCCI - Concepción (Chile)
- ✅ SKCG - Cartagena (Colômbia)
- ✅ SPJL - Juliaca (Peru)

---

## ✅ Teste 4: Responsividade Mobile

### Objetivo
Verificar melhorias de UX no mobile.

### Dispositivos
- 📱 iPhone/iPad
- 📱 Android phones/tablets

### Aspectos a Testar

#### 1. Áreas de Toque
```
✅ Botões grandes o suficiente (mínimo 44px)
✅ Cards clicáveis em toda área
✅ Sem necessidade de zoom para clicar
✅ Feedback visual ao tocar
```

#### 2. Inputs e Formulários
```
✅ Inputs não causam zoom automático
✅ Teclado adequado para cada campo (numérico para números)
✅ Campos fáceis de preencher
✅ Navegação entre campos funciona
```

#### 3. Modais
```
✅ Modais ocupam boa parte da tela
✅ Scroll funciona dentro do modal
✅ Botões acessíveis
✅ Fechar modal funciona
```

#### 4. Navegação
```
✅ Menu de abas funciona
✅ Transições suaves
✅ Scroll natural
✅ Sem lag ou travamento
```

#### 5. Layout
```
✅ Texto legível sem zoom
✅ Cards bem espaçados
✅ Informações organizadas
✅ Sem overlap de elementos
```

### 🎯 Resultado Esperado
**APROVADO** se:
- ✅ Todos os elementos tocáveis respondem
- ✅ Inputs não causam zoom
- ✅ Interface fluida e responsiva
- ✅ Sem problemas de layout
- ✅ Experiência comparável ao desktop

---

## ✅ Teste 5: Integração Completa

### Objetivo
Testar fluxo completo do jogo em mobile.

### Cenário de Teste Completo

#### Fase 1: Setup (5 minutos)
```
1. Abrir Pilots Life no mobile
2. Criar nova carreira: "Teste Integração"
3. Preencher dados opcionais
4. Criar carreira
5. Verificar dashboard
```

#### Fase 2: Primeiro Voo (10 minutos)
```
6. Ir para aba "Contratos"
7. Escolher contrato curto (100-200km)
8. Aceitar contrato
9. Ir para aba "Abastecimento"
10. Verificar combustível
11. Voltar para "Contratos"
12. Registrar voo:
    - Tempo: 0.5 horas
    - Combustível: 15 litros
13. Confirmar
14. Verificar que permanece no dashboard
15. Verificar atualizações:
    - Saldo ✅
    - Horas ✅
    - Combustível ✅
    - Localização ✅
```

#### Fase 3: Progressão (10 minutos)
```
16. Aceitar outro contrato
17. Registrar segundo voo
18. Ir para aba "Livro de Registros"
19. Verificar 2 voos registrados
20. Ir para aba "Aeronaves"
21. Ver aeronaves disponíveis
22. Ir para "Abastecimento"
23. Abastecer 50L
24. Verificar saldo diminuiu
```

#### Fase 4: Gerenciamento (5 minutos)
```
25. Clicar em "Sair"
26. Carregar carreira novamente
27. Verificar que dados persistiram:
    - Horas de voo ✅
    - Saldo ✅
    - Localização ✅
    - Histórico ✅
28. Excluir carreira de teste
29. Confirmar exclusão
```

### 🎯 Resultado Esperado
**APROVADO** se todo o fluxo funcionar sem erros.

---

## 📊 Relatório de Testes

### Template para Reportar Resultados

```markdown
## Teste Realizado em: [Data]

### Dispositivo
- Modelo: [ex: iPhone 12]
- SO: [ex: iOS 16.5]
- Navegador: [ex: Safari]

### Teste 1: Seleção de Carreira Mobile
- Status: ✅ APROVADO / ❌ REPROVADO
- Observações: [descreva]

### Teste 2: Navegação Após Voo
- Status: ✅ APROVADO / ❌ REPROVADO
- Observações: [descreva]

### Teste 3: Novos Aeroportos
- Status: ✅ APROVADO / ❌ REPROVADO
- Novos aeroportos encontrados: [liste]

### Teste 4: Responsividade Mobile
- Status: ✅ APROVADO / ❌ REPROVADO
- Problemas encontrados: [liste]

### Teste 5: Integração Completa
- Status: ✅ APROVADO / ❌ REPROVADO
- Etapa que falhou: [se houver]

### Conclusão Geral
✅ Sistema aprovado para produção
❌ Necessita correções

### Bugs Encontrados
[Liste qualquer bug novo encontrado]
```

---

## 🐛 Como Reportar Bugs

Se encontrar algum problema durante os testes:

### Informações Necessárias
1. **Dispositivo**: Modelo e SO
2. **Navegador**: Nome e versão
3. **Passos para reproduzir**: Detalhados
4. **Comportamento esperado**: O que deveria acontecer
5. **Comportamento atual**: O que aconteceu
6. **Screenshots**: Se possível
7. **Console do navegador**: Erros (F12 → Console)

### Exemplo de Bug Report
```markdown
**Bug**: Carreira não carrega no Samsung Galaxy S10

**Passos**:
1. Abrir Pilots Life no Chrome Android
2. Clicar em "Carregar Carreira"
3. Clicar em carreira "João Silva"
4. Aguardar 5 segundos

**Esperado**: Dashboard deve aparecer

**Atual**: Fica travado na tela de carregamento

**Console**: "TypeError: Cannot read property 'id' of undefined"

**Device**: Samsung Galaxy S10, Android 12, Chrome 110
```

---

## ✅ Checklist Final de QA

Antes de aprovar para produção:

### Funcionalidades Core
- [ ] Criar carreira funciona
- [ ] Carregar carreira funciona (mobile)
- [ ] Aceitar contrato funciona
- [ ] Registrar voo funciona
- [ ] Permanece no dashboard após voo ✨
- [ ] Abastecimento funciona
- [ ] Trocar aeronave funciona
- [ ] Livro de registros funciona
- [ ] Excluir carreira funciona

### Novos Aeroportos
- [ ] Aeroportos brasileiros aparecem
- [ ] Aeroportos mexicanos aparecem
- [ ] Aeroportos sul-americanos aparecem
- [ ] Códigos ICAO corretos
- [ ] Nomes corretos
- [ ] Coordenadas corretas

### Mobile UX
- [ ] Toque responsivo em cards
- [ ] Inputs não causam zoom
- [ ] Modais adaptados
- [ ] Layout responsivo
- [ ] Sem sobreposição de elementos
- [ ] Performance adequada

### Desktop
- [ ] Todas as funcionalidades funcionam
- [ ] Layout correto
- [ ] Performance adequada

### Regressão
- [ ] Funcionalidades antigas ainda funcionam
- [ ] Sem novos bugs introduzidos
- [ ] Performance não degradou

---

## 🎯 Critérios de Aprovação

### ✅ Sistema APROVADO se:
- Todos os 5 testes principais passarem
- Sem bugs críticos encontrados
- Performance aceitável (< 3s load time)
- Funciona em iOS e Android
- Funciona em desktop

### ❌ Sistema REPROVADO se:
- Qualquer teste crítico falhar
- Bugs que impedem uso encontrados
- Performance inaceitável (> 5s load time)
- Não funciona em mobile

---

## 📞 Suporte Durante Testes

Se precisar de ajuda:
1. Consulte CHANGELOG_v2.1.md
2. Consulte README.md
3. Verifique console do navegador (F12)
4. Reporte problemas detalhadamente

---

**Pilots Life v2.1 - Guia de Testes**  
✅ **Teste com critério, aprove com confiança!**  
🧪 **Boa testagem!**
