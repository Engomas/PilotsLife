# 📊 Estrutura de Dados - Pilots Life

## Visão Geral das Tabelas

O sistema utiliza 5 tabelas principais para gerenciar toda a aplicação:

```
players ─────┬──────> aircraft (relação: current_aircraft)
             │
             ├──────> airports (relação: current_airport)
             │
             └──────> contracts (relação via player_id)
                           │
                           └──────> flights (relação via contract_id)
```

---

## 1️⃣ Players (Jogadores)

Armazena informações de cada carreira de piloto.

### Campos

| Campo | Tipo | Descrição | Exemplo |
|-------|------|-----------|---------|
| `id` | text (UUID) | Identificador único do jogador | `"123e4567-e89b..."` |
| `name` | text | Nome do piloto | `"Carlos Silva"` |
| `height` | number | Altura em cm (opcional) | `175` |
| `weight` | number | Peso em kg (opcional) | `75` |
| `nationality` | text | Nacionalidade | `"Brasileiro"` |
| `languages` | array | Idiomas falados | `["Português", "Inglês"]` |
| `license_type` | text | Tipo de licença | `"Piloto Comercial"` |
| `current_airport` | text | Código ICAO do aeroporto atual | `"SBGR"` |
| `current_aircraft` | text | ID da aeronave atual | `"C152"` |
| `fuel_remaining` | number | Combustível restante em litros | `85.5` |
| `balance` | number | Saldo em reais | `12500.00` |
| `total_flight_hours` | number | Horas de voo acumuladas | `42.5` |
| `owned_aircraft` | array | IDs das aeronaves alugadas | `["C152", "C172", "C182"]` |
| `created_at` | datetime | Timestamp de criação | `1703856000000` |

### Regras de Negócio
- ✅ `id` é único e imutável
- ✅ `name` é obrigatório
- ✅ `current_aircraft` deve estar em `owned_aircraft`
- ✅ `fuel_remaining` ≤ capacidade da `current_aircraft`
- ✅ `balance` pode ser 0 ou positivo
- ✅ `total_flight_hours` é cumulativo (nunca diminui)

---

## 2️⃣ Aircraft (Aeronaves)

Catálogo de aeronaves disponíveis no jogo.

### Campos

| Campo | Tipo | Descrição | Exemplo |
|-------|------|-----------|---------|
| `id` | text | Identificador único | `"C152"` |
| `model` | text | Modelo completo | `"Cessna 152"` |
| `manufacturer` | text | Fabricante | `"Cessna"` |
| `category` | text | Categoria | `"Monomotor"` |
| `fuel_capacity` | number | Capacidade de combustível (L) | `98` |
| `fuel_weight_kg` | number | Peso do combustível cheio (kg) | `71` |
| `max_payload` | number | Carga útil máxima (kg) | `220` |
| `mtow` | number | Peso máximo de decolagem (kg) | `757` |
| `max_passengers` | number | Número máximo de passageiros | `1` |
| `cruise_speed` | number | Velocidade de cruzeiro (km/h) | `185` |
| `range` | number | Alcance prático (km) | `700` |
| `fuel_consumption` | number | Consumo médio (L/h) | `22` |
| `min_runway` | number | Pista mínima necessária (m) | `490` |
| `rental_price` | number | Preço único de aluguel (R$) | `0` (C152 é grátis) |
| `required_hours` | number | Horas mínimas para alugar | `0` |
| `required_balance` | number | Saldo mínimo para alugar (R$) | `0` |

### Categorias Disponíveis
- **Monomotor**: C152, C172, C182, PA-28, DA40, SR22, BE36
- **Bimotor**: DA62, BE58
- **Turbohélice**: C208, PC-6, TBM930, KA350, ATR42, ATR72
- **Jato**: CJ4, Longitude, A320neo, B737MAX8, B787

### Progressão de Desbloqueio

| Aeronave | Horas Mínimas | Saldo Mínimo | Preço Aluguel |
|----------|---------------|--------------|---------------|
| Cessna 152 | 0 | R$ 0 | **Grátis** |
| Cessna 172 | 20 | R$ 15.000 | R$ 15.000 |
| Cessna 182 | 50 | R$ 28.000 | R$ 28.000 |
| Diamond DA62 | 100 | R$ 85.000 | R$ 85.000 |
| King Air 350i | 300 | R$ 250.000 | R$ 250.000 |
| ATR 72 | 450 | R$ 420.000 | R$ 420.000 |
| A320neo | 1000 | R$ 1.200.000 | R$ 1.200.000 |
| B787 | 1500 | R$ 2.500.000 | R$ 2.500.000 |

---

## 3️⃣ Airports (Aeroportos)

Base de dados de aeroportos das Américas.

### Campos

| Campo | Tipo | Descrição | Exemplo |
|-------|------|-----------|---------|
| `id` | text (ICAO) | Código ICAO do aeroporto | `"SBGR"` |
| `name` | text | Nome completo | `"Aeroporto Internacional de Guarulhos"` |
| `city` | text | Cidade | `"São Paulo"` |
| `country` | text | País | `"Brasil"` |
| `latitude` | number | Latitude GPS | `-23.4356` |
| `longitude` | number | Longitude GPS | `-46.4731` |
| `runway_length` | number | Comprimento da maior pista (m) | `3700` |
| `classification` | text | Tipo de aeroporto | `"Internacional"` |
| `avgas_price` | number | Preço AVGAS por litro (R$) | `8.50` |
| `jetfuel_price` | number | Preço querosene por litro (R$) | `6.20` |

### Classificações
- **Pequeno**: Pistas < 2000m, combustível mais caro
- **Regional**: Pistas 2000-3000m, preços médios
- **Internacional**: Pistas > 3000m, combustível mais barato

### Distribuição Geográfica
- 🇧🇷 **Brasil**: 25 aeroportos
- 🌎 **América do Sul**: 12 aeroportos (Argentina, Chile, Peru, etc.)
- 🌎 **América Central**: 3 aeroportos (Panamá, Costa Rica)
- 🇲🇽 **México**: 3 aeroportos
- 🇺🇸 **EUA**: 5 aeroportos principais

---

## 4️⃣ Contracts (Contratos)

Ofertas de voo geradas dinamicamente ou aceitas por jogadores.

### Campos

| Campo | Tipo | Descrição | Exemplo |
|-------|------|-----------|---------|
| `id` | text (UUID) | ID único do contrato | `"abc123..."` |
| `player_id` | text | ID do jogador (null se disponível) | `null` ou UUID |
| `origin` | text | Aeroporto de origem (ICAO) | `"SBGR"` |
| `destination` | text | Aeroporto de destino (ICAO) | `"SBBR"` |
| `type` | text | Tipo de contrato | `"Passageiros"` |
| `passengers` | array | Lista de passageiros | `[{name, weight}...]` |
| `cargo_description` | text | Descrição da carga | `"Equipamentos médicos"` |
| `cargo_weight` | number | Peso da carga (kg) | `150` |
| `total_weight` | number | Peso total (kg) | `450` |
| `distance` | number | Distância (km) | `875` |
| `reward` | number | Recompensa (R$) | `3250.00` |
| `status` | text | Status atual | `"Disponível"` |
| `created_at` | datetime | Timestamp de criação | `1703856000000` |
| `expires_at` | datetime | Timestamp de expiração | `1703942400000` |

### Tipos de Contrato
- **Passageiros**: Apenas passageiros
- **Carga**: Apenas carga
- **Misto**: Passageiros + carga

### Status Possíveis
- `"Disponível"`: Contrato livre para aceitar
- `"Aceito"`: Jogador aceitou, aguardando conclusão
- `"Concluído"`: Voo realizado e registrado

### Cálculo de Recompensa
```javascript
recompensa = (distância × taxa_base × multiplicador_aeroporto) + 
             (peso × 0.5) + 
             (distância > 500 ? distância × 0.3 : 0)
```

Onde:
- `taxa_base` = R$ 2,50/km
- `multiplicador_aeroporto` = 1.0 (Pequeno), 1.3 (Regional), 1.6 (Internacional)

---

## 5️⃣ Flights (Voos)

Registro histórico de todos os voos completados.

### Campos

| Campo | Tipo | Descrição | Exemplo |
|-------|------|-----------|---------|
| `id` | text (UUID) | ID único do voo | `"xyz789..."` |
| `player_id` | text | ID do jogador | UUID |
| `contract_id` | text | ID do contrato executado | UUID |
| `origin` | text | Origem (ICAO) | `"SBGR"` |
| `destination` | text | Destino (ICAO) | `"SBBR"` |
| `aircraft` | text | Aeronave utilizada | `"Cessna 172"` |
| `passengers` | array | Lista de passageiros | `[{name, weight}...]` |
| `cargo_description` | text | Descrição da carga | `"Documentos"` |
| `cargo_weight` | number | Peso da carga (kg) | `80` |
| `total_weight` | number | Peso total (kg) | `320` |
| `distance` | number | Distância (km) | `875` |
| `fuel_consumed` | number | Combustível gasto (L) | `145` |
| `flight_time` | number | Tempo de voo (horas) | `3.87` |
| `reward` | number | Recompensa (R$) | `3250.00` |
| `balance_after` | number | Saldo após voo (R$) | `15750.00` |
| `completed_at` | datetime | Data/hora de conclusão | `1703859600000` |

### Regras de Registro
- ✅ Apenas voos com contratos aceitos
- ✅ `fuel_consumed` deve ser plausível (validação ±20%)
- ✅ `flight_time` calculado automaticamente (distância ÷ velocidade)
- ✅ Imutável após criação (histórico permanente)

---

## 🔄 Fluxo de Dados Típico

### Novo Jogador
```
1. POST /tables/players → Cria jogador
2. GET /tables/aircraft → Carrega catálogo
3. GET /tables/airports → Carrega aeroportos
```

### Aceitar Contrato
```
1. GET /tables/contracts → Lista contratos disponíveis
2. PATCH /tables/contracts/{id} → Marca como aceito
   - Define player_id
   - Altera status para "Aceito"
```

### Completar Voo
```
1. POST /tables/flights → Registra voo
2. PATCH /tables/players/{id} → Atualiza jogador
   - Incrementa total_flight_hours
   - Adiciona reward ao balance
   - Subtrai fuel_consumed de fuel_remaining
   - Atualiza current_airport
3. PATCH /tables/contracts/{id} → Marca contrato como concluído
```

### Alugar Aeronave
```
1. PATCH /tables/players/{id} → Atualiza jogador
   - Adiciona aircraft_id a owned_aircraft
   - Subtrai rental_price do balance
```

### Abastecer
```
1. PATCH /tables/players/{id} → Atualiza jogador
   - Adiciona litros a fuel_remaining
   - Subtrai custo do balance
```

---

## 📐 Validações Críticas

### Peso Total
```javascript
total_weight ≤ aircraft.max_payload
```

### Alcance
```javascript
distance ≤ aircraft.range × 0.9  // 90% para segurança
```

### Pista
```javascript
airport.runway_length ≥ aircraft.min_runway
```

### Combustível
```javascript
fuel_consumed ≤ player.fuel_remaining
estimated_min ≤ fuel_consumed ≤ estimated_max
```

### Capacidade do Tanque
```javascript
player.fuel_remaining + refuel_amount ≤ aircraft.fuel_capacity
```

### Saldo
```javascript
player.balance ≥ custo_operacao
```

---

## 🔍 Consultas Úteis

### Buscar voos de um jogador
```javascript
GET /tables/flights?page=1&limit=100
// Filtrar no cliente: flights.filter(f => f.player_id === player.id)
```

### Buscar contratos disponíveis em um aeroporto
```javascript
GET /tables/contracts?page=1&limit=1000
// Filtrar: contracts.filter(c => 
//   c.origin === airport_id && 
//   c.status === 'Disponível' && 
//   c.player_id === null
// )
```

### Calcular estatísticas
```javascript
total_voos = flights.length
total_distancia = flights.reduce((sum, f) => sum + f.distance, 0)
total_horas = flights.reduce((sum, f) => sum + f.flight_time, 0)
total_ganho = flights.reduce((sum, f) => sum + f.reward, 0)
```

---

Esta estrutura garante integridade referencial e permite escalabilidade para futuras funcionalidades! 🚀
