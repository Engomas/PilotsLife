# Pilots Life - Simulador de Carreira de Piloto Comercial

![Version](https://img.shields.io/badge/version-2.1.1-blue.svg)
![Status](https://img.shields.io/badge/status-Production%20Ready-success.svg)
![Mobile](https://img.shields.io/badge/mobile-optimized-green.svg)
![Airports](https://img.shields.io/badge/airports-468+-orange.svg)
![Sharing](https://img.shields.io/badge/sharing-fixed-brightgreen.svg)

## 📋 Descrição

**Pilots Life** é um simulador completo de carreira de piloto comercial desenvolvido como aplicação web. O sistema integra dados realistas de aeronaves do Microsoft Flight Simulator 2020, regras de aviação comercial, e oferece uma experiência imersiva de progressão de carreira para múltiplos jogadores.

## ✨ Funcionalidades Implementadas

### ✅ Sistema de Jogadores
- **Múltiplos jogadores** sem necessidade de login/senha
- Cadastro com informações pessoais (nome, altura, peso, nacionalidade, idiomas)
- **UUID único** para cada jogador garantindo isolamento de dados
- Sistema de seleção/criação de carreiras salvas
- **Exclusão de carreira** com confirmação dupla para segurança
- Persistência completa de todo o estado do jogador

### ✅ Banco de Aeronaves
- **60 aeronaves realistas** do MSFS2020:
  - **Monomotores básicos**: Cessna 140, 152, 170B, 172, 182, 185, 206, Piper J-3 Cub, PA-28, Mooney M20R, Diamond DA40, Cirrus SR22, Beechcraft Bonanza G36
  - **Bimotores**: Diamond DA62, Beechcraft Baron 58, Piper PA-34 Seneca, PA-44 Seminole, PA-31 Navajo, Cessna 310R
  - **Turbohélices**: Cessna 208 Caravan/Caravan EX/Amphib, Pilatus PC-6/PC-12 NGX, Daher TBM 930/940, Beechcraft King Air 90/200/350i, Piper M600, Cessna 441 Conquest II, Quest Kodiak 100, Comp Air 12, DHC-2 Beaver, DHC-3 Otter, DHC-6 Twin Otter, ATR 42/72
  - **Jatos executivos e regionais**: Honda HondaJet, Eclipse 500, Embraer Phenom 100, Pilatus PC-24, Cessna Citation CJ3+/CJ4/XLS+/Sovereign+/X+/Longitude
  - **Jatos comerciais**: Boeing 737-700/800/900 (PMDG), 737 MAX 8, 747-8, 777-300ER (PMDG), 787-10, Airbus A320/A320neo (FlyByWire), A350-900, A380-800
- Especificações técnicas completas de desenvolvedores renomados: **PMDG, Black Square, Carenado, FlyByWire**
- **Sistema de progressão**: requisitos de horas de voo e saldo para desbloquear aeronaves
- Aluguel único com acesso permanente à aeronave
- Validação de compatibilidade com pistas

### ✅ Cadastro de Aeroportos
- **468+ aeroportos** das Américas (Sul, Central e Norte) - banco criteriosamente validado
- **Brasil**: 100+ aeroportos (de pequenos a internacionais) - cobertura completa do país
- **América do Sul**: Argentina, Chile, Peru, Colômbia, Equador, Bolívia, Paraguai, Uruguai, Venezuela, Guiana, Suriname, Guiana Francesa
- **América Central e Caribe**: Costa Rica, Nicarágua, Honduras, El Salvador, Guatemala, Belize, Panamá, Cuba, Jamaica, Haiti, República Dominicana, Porto Rico, Bahamas, Cayman, Barbados, Trinidad e Tobago, Aruba, Curaçao, Sint Maarten
- **América do Norte**: México (15 aeroportos), EUA (15 principais), Canadá (5 principais), Alaska, Havaí
- Dados completos: ICAO, nome, cidade, país, coordenadas, comprimento de pista
- Classificação (Pequeno, Regional, Internacional)
- **Preços realistas** de combustível (AVGAS e Querosene) variando por país e porte
- Validação automática de compatibilidade aeronave-pista

### ✅ Sistema de Contratos
- **Geração dinâmica** baseada em:
  - Aeroporto atual do jogador
  - Capacidade da aeronave
  - Distância realista (pequenos aeroportos: até 800km, regionais: até 2000km)
  - Tipo: Passageiros, Carga ou Misto
- Validações rigorosas:
  - Peso não excede carga útil
  - Distância dentro do alcance da aeronave
  - Pista de destino compatível
  - Passageiros não excedem capacidade
- **Refresh controlado**: 10 minutos entre atualizações com contador visual
- Cálculo de recompensas baseado em: distância, peso, porte do aeroporto de destino
- Passageiros com nomes brasileiros realistas e peso individual
- Cargas diversificadas (documentos, equipamentos, materiais, etc.)

### ✅ Processo de Voo
- Aceitação de contratos com validação completa
- **Tempo de voo informado manualmente** pelo piloto após completar no simulador
- Registro manual de combustível consumido após voo no simulador
- **Validação de consumo**: alerta se fora da faixa esperada (±20%)
- Estimativa de tempo exibida como referência baseada em velocidade de cruzeiro
- Atualização automática de:
  - Saldo (crédito da recompensa)
  - Posição (move para aeroporto de destino)
  - Combustível restante
  - Horas de voo acumuladas (com base no tempo real informado)
- Histórico completo no livro de registros

### ✅ Sistema de Economia
- **Abastecimento**:
  - Preços variáveis por aeroporto
  - Combustível específico por tipo de aeronave (AVGAS/Querosene)
  - Validação de capacidade do tanque
  - Verificação de saldo antes de abastecer
  - Botão "Encher Tanque" para conveniência
- **Aluguel de Aeronaves**:
  - Pagamento único para acesso permanente
  - Sistema de requisitos (horas + saldo)
  - Bloqueio visual de aeronaves não disponíveis
  - Troca de aeronave com transferência proporcional de combustível

### ✅ Livro de Registros
- **Histórico completo** de todos os voos
- Informações detalhadas:
  - Data/hora de conclusão
  - Rota completa (origem → destino)
  - Aeronave utilizada
  - Distância e tempo de voo
  - Passageiros (com nomes) e carga
  - Peso total transportado
  - Combustível consumido
  - Recompensa recebida
  - Saldo após o voo
- **Estatísticas agregadas**:
  - Total de voos
  - Distância total percorrida
  - Horas totais de voo
  - Combustível total consumido
  - Total ganho em reais

### ✅ Interface de Usuário
- **Design moderno e responsivo**:
  - Tema dark com gradientes
  - Animações suaves
  - Ícones FontAwesome
  - Tipografia Inter
- **Dashboard completo**:
  - Cards de status (aeronave, localização, combustível, saldo, horas)
  - Navegação por abas (Contratos, Aeronaves, Abastecimento, Livro)
  - Modais informativos
  - Alertas visuais
- **Responsividade otimizada para mobile**:
  - Áreas de toque aumentadas (44px mínimo)
  - Suporte a eventos touch nativos
  - Inputs otimizados (sem zoom automático iOS)
  - Layout adaptativo para telas pequenas
  - Performance otimizada para dispositivos móveis

## 🏗️ Arquitetura Técnica

### Stack Tecnológico
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Estilo**: CSS customizado com variáveis e animações
- **Persistência**: RESTful Table API (SQLite/PostgreSQL)
- **Comunicação**: Fetch API para requisições assíncronas

### Estrutura de Arquivos
```
pilots-life/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos globais
├── js/
│   ├── api.js             # Módulo de comunicação com API
│   ├── utils.js           # Funções utilitárias
│   ├── app.js             # Lógica principal da aplicação
│   ├── contracts.js       # Sistema de contratos
│   ├── aircraft.js        # Gestão de aeronaves
│   ├── refuel.js          # Sistema de abastecimento
│   └── logbook.js         # Livro de registros
└── README.md              # Documentação
```

### Modelos de Dados

#### Players (Jogadores)
- `id`: UUID único
- `name`: Nome do piloto
- `height`, `weight`: Características físicas
- `nationality`, `languages`: Informações pessoais
- `license_type`: Tipo de licença
- `current_airport`: Aeroporto atual (ICAO)
- `current_aircraft`: Aeronave atual (ID)
- `fuel_remaining`: Combustível restante (litros)
- `balance`: Saldo em reais
- `total_flight_hours`: Horas acumuladas
- `owned_aircraft`: Array de aeronaves alugadas
- `created_at`: Data de criação

#### Aircraft (Aeronaves)
- `id`: Identificador único
- `model`, `manufacturer`, `category`: Identificação
- `fuel_capacity`, `fuel_weight_kg`: Capacidade de combustível
- `max_payload`, `mtow`, `max_passengers`: Capacidades
- `cruise_speed`, `range`, `fuel_consumption`: Performance
- `min_runway`: Pista mínima necessária
- `rental_price`: Preço único de aluguel
- `required_hours`, `required_balance`: Requisitos de desbloqueio

#### Airports (Aeroportos)
- `id`: Código ICAO
- `name`, `city`, `country`: Localização
- `latitude`, `longitude`: Coordenadas GPS
- `runway_length`: Comprimento da pista
- `classification`: Pequeno/Regional/Internacional
- `avgas_price`, `jetfuel_price`: Preços de combustível

#### Contracts (Contratos)
- `id`: UUID único
- `player_id`: ID do jogador (null se disponível)
- `origin`, `destination`: Rota (códigos ICAO)
- `type`: Passageiros/Carga/Misto
- `passengers`: Array de passageiros [{ name, weight }]
- `cargo_description`, `cargo_weight`: Detalhes da carga
- `total_weight`: Peso total
- `distance`: Distância em km
- `reward`: Recompensa em reais
- `status`: Disponível/Aceito/Concluído
- `created_at`, `expires_at`: Timestamps

#### Flights (Voos)
- `id`: UUID único
- `player_id`, `contract_id`: Referências
- `origin`, `destination`: Rota
- `aircraft`: Aeronave utilizada
- `passengers`, `cargo_description`, `cargo_weight`: Carga transportada
- `total_weight`: Peso total
- `distance`: Distância percorrida
- `fuel_consumed`: Combustível gasto
- `flight_time`: Tempo de voo em horas
- `reward`: Recompensa recebida
- `balance_after`: Saldo após o voo
- `completed_at`: Data/hora de conclusão

## 🆕 Novidades na Versão 2.1.1

### 🔗 v2.1.1 - Link Compartilhado Corrigido
- ✅ **Link compartilhado funciona**: Auto-detecção de URL base da API
- ✅ **Diagnóstico melhorado**: Logs detalhados para troubleshooting
- ✅ **Tratamento de erros**: Mensagens claras e específicas
- ✅ **Documentação**: Guia completo de solução de problemas (TROUBLESHOOTING.md)

### 🐛 v2.1 - Correções Importantes
- ✅ **Bug de seleção no mobile corrigido**: Agora é possível clicar em carreiras salvas no mobile
- ✅ **Navegação após voo corrigida**: Após completar um voo, você permanece no dashboard (não volta ao menu)
- ✅ **100+ novos aeroportos**: Expansão de 368 para 468+ aeroportos
- ✅ **Mobile otimizado**: Melhorias significativas de responsividade e usabilidade mobile

### 📝 Detalhes Completos
- **FIX_SHARING_LINK.md** - Correções de compartilhamento de link
- **TROUBLESHOOTING.md** - Guia de solução de problemas
- **CHANGELOG_v2.1.md** - Todas as correções e melhorias

---

## 🎮 Como Usar

### 1. Primeira Vez
1. Abra o site Pilots Life
2. Clique em "**Nova Carreira**"
3. Preencha seus dados:
   - Nome do piloto (obrigatório)
   - Altura, peso (opcional)
   - Nacionalidade (opcional)
   - Idiomas separados por vírgula (opcional)
4. Clique em "**Criar Carreira**"
5. Você começará em um aeroporto aleatório no Brasil com um Cessna 152

### 2. Jogadores Existentes
1. Abra o site Pilots Life
2. Clique em "**Carregar Carreira**"
3. Selecione sua carreira salva da lista
4. Para **excluir uma carreira**, clique no ícone 🗑️ vermelho e confirme (ação irreversível)

### 3. Aceitando Contratos
1. No **Dashboard**, veja os contratos disponíveis
2. Clique em um contrato para ver detalhes
3. Verifique se sua aeronave suporta o peso e distância
4. Clique em "**Aceitar Contrato**"

### 4. Realizando Voo
1. Com um contrato aceito, vá ao **simulador** (MSFS2020)
2. Configure o voo: origem → destino conforme o contrato
3. Voe e anote:
   - Tempo de voo real (horas e minutos)
   - Combustível consumido (litros ou galões)
4. Volte ao Pilots Life
5. Clique em "**Registrar Voo**"
6. Informe o **tempo de voo** (ex: 2.5 para 2h30min)
7. Informe o **combustível consumido**
8. Confirme para receber a recompensa

### 5. Abastecimento
1. Vá para a aba "**Abastecimento**"
2. Veja os preços do combustível no aeroporto atual
3. Digite a quantidade ou clique em "**Encher Tanque**"
4. Confirme o abastecimento (se tiver saldo)

### 6. Alugando Aeronaves
1. Vá para a aba "**Aeronaves**"
2. Veja as aeronaves disponíveis
3. Aeronaves bloqueadas mostram requisitos necessários
4. Quando atender aos requisitos, clique em "**Alugar**"
5. A aeronave fica permanentemente em sua frota

### 7. Consultando Histórico
1. Vá para a aba "**Livro de Registros**"
2. Veja estatísticas gerais no topo
3. Navegue pela tabela de voos realizados

## 🔧 API RESTful

A aplicação utiliza endpoints REST para gerenciamento de dados:

### Players
- `GET /tables/players?page=1&limit=100` - Listar jogadores
- `GET /tables/players/{id}` - Buscar jogador específico
- `POST /tables/players` - Criar novo jogador
- `PUT /tables/players/{id}` - Atualizar jogador (completo)
- `PATCH /tables/players/{id}` - Atualizar jogador (parcial)

### Aircraft
- `GET /tables/aircraft?page=1&limit=100` - Listar aeronaves
- `GET /tables/aircraft/{id}` - Buscar aeronave específica

### Airports
- `GET /tables/airports?page=1&limit=1000` - Listar aeroportos
- `GET /tables/airports/{id}` - Buscar aeroporto específico

### Contracts
- `GET /tables/contracts?page=1&limit=1000` - Listar contratos
- `POST /tables/contracts` - Criar novo contrato
- `PATCH /tables/contracts/{id}` - Atualizar contrato

### Flights
- `GET /tables/flights?page=1&limit=1000` - Listar voos
- `POST /tables/flights` - Registrar novo voo

## 🎯 Funcionalidades Futuras

### Médio Prazo
- [ ] Sistema de clima/meteorologia com impacto em contratos
- [ ] Modo multiplayer competitivo (rankings)
- [ ] Eventos especiais e contratos urgentes
- [ ] Sistema de manutenção preventiva de aeronaves
- [ ] Taxas de pouso e hangaragem
- [ ] Certificações e habilitações adicionais

### Longo Prazo
- [ ] Integração com SimBrief para planejamento de voo
- [ ] Sistema de economia avançado (inflação, variação de preços)
- [ ] Companhias aéreas (criar e gerenciar)
- [ ] Contratação de pilotos IA
- [ ] Internacionalização (i18n) multi-idioma
- [ ] Múltiplas moedas com conversão

## 🚀 Implantação

Para publicar o site:
1. Use a aba **Publish** desta plataforma
2. Clique em "**Publicar Projeto**"
3. Seu site ficará online com URL única
4. Compartilhe o link com outros pilotos!

## 📊 Dados Pré-Populados

### Aeronaves: 60 modelos
- Monomotores básicos (Cessna 152/172/182, Piper J-3 Cub, Diamond DA40, Cirrus SR22)
- Bimotores (Beechcraft Baron 58, Piper Seneca/Seminole/Navajo)
- Turbohélices (Cessna Caravan, Pilatus PC-6/PC-12, TBM 930/940, King Air, ATR 42/72)
- Jatos executivos (HondaJet, Citation CJ3+/CJ4/Longitude, PC-24)
- Jatos comerciais (Boeing 737/747/777/787, Airbus A320/A350/A380)
- **Desenvolvedores**: PMDG, Black Square, Carenado, FlyByWire
- Especificações técnicas realistas do MSFS2020
- Sistema de progressão balanceado

### Aeroportos: 468+ localizações validadas
- **Brasil**: 100+ aeroportos (SBBR Brasília, SBGR Guarulhos, SBRJ Santos Dumont, SBSP Congonhas, SBCG Campo Grande, SBMT Cuiabá, SBTE Teresina, etc.) - cobertura completa
- **América do Sul**: Argentina (33+), Chile (22+), Peru (13+), Colômbia (17+), Equador (11+), Bolívia (9+), Paraguai (4), Uruguai (6+), Venezuela (10+), Guiana, Suriname
- **América Central e Caribe**: Costa Rica, Panamá (Tocumen), Guatemala, Honduras (Toncontín), El Salvador, Nicarágua, Belize, Cuba, Jamaica, República Dominicana, Porto Rico, Bahamas, Barbados, Sint Maarten (Juliana)
- **México**: 33+ aeroportos (Cidade do México, Cancún, Guadalajara, Monterrey, Toluca, Veracruz, Morelia, Mazatlán, etc.)
- **Estados Unidos**: 30+ aeroportos principais (JFK, LAX, ORD, DFW, MIA, SEA, etc.)
- **Canadá**: 10+ aeroportos (YYZ Toronto, YVR Vancouver, YUL Montreal, etc.)
- **Dados validados**: ICAO corretos, coordenadas GPS precisas, comprimentos de pista reais, preços de combustível por região

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica moderna
- **CSS3**: Animações, gradientes, grid, flexbox
- **JavaScript ES6+**: Async/await, módulos, classes
- **FontAwesome 6**: Ícone profissionais
- **Google Fonts (Inter)**: Tipografia moderna
- **RESTful API**: Comunicação assíncrona
- **LocalStorage**: Cache de dados

## 📝 Notas Técnicas

### Validações Implementadas
1. **Peso**: Contratos nunca excedem carga útil da aeronave
2. **Distância**: Rotas sempre dentro de 90% do alcance máximo
3. **Pista**: Destinos sempre com pista compatível
4. **Combustível**: Validação de consumo com margem de 20%
5. **Saldo**: Verificação antes de alugar ou abastecer
6. **Capacidade**: Tanque nunca excede capacidade máxima

### Cálculos Realistas
- **Distância**: Fórmula de Haversine para coordenadas GPS
- **Consumo**: Baseado em velocidade de cruzeiro e consumo/hora
- **Tempo de voo estimado**: Distância ÷ velocidade de cruzeiro (exibido como referência)
- **Tempo de voo real**: Informado manualmente pelo piloto (registrado no livro)
- **Recompensa**: Fórmula ponderada (distância × taxa × multiplicador de aeroporto + bônus de peso)

### Performance
- Todas as requisições são assíncronas (não bloqueiam UI)
- Loading overlay para feedback visual
- Dados em cache quando possível
- Validações no cliente para UX rápida

## 🤝 Suporte

Para dúvidas, sugestões ou relato de bugs, entre em contato através da plataforma.

## 📜 Licença

Este projeto é uma demonstração educacional de sistema de simulação de carreira de piloto.

---

**Boa sorte, Comandante! Céus azuis e pouso suave! ✈️**
