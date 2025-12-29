// Contracts Module
const ContractsModule = {
    refreshTimer: null,
    refreshInterval: 600000, // 10 minutes
    lastRefresh: 0,
    currentPlayer: null,
    currentAircraft: null,
    currentAirport: null,
    availableContracts: [],
    selectedContract: null,
    acceptedContract: null,

    async init(player, aircraft, airport) {
        this.currentPlayer = player;
        this.currentAircraft = aircraft;
        this.currentAirport = airport;
        await this.loadContracts();
        this.startRefreshTimer();
    },

    async loadContracts() {
        try {
            Utils.showLoading();

            // Load all contracts for current player's airport
            const response = await API.getContracts(1, 1000);
            
            // Filter contracts for current airport that are available
            this.availableContracts = response.data.filter(contract => 
                contract.origin === this.currentAirport.id &&
                contract.status === 'Disponível' &&
                (!contract.player_id || contract.player_id === null)
            );

            // Check if player has accepted contract
            const acceptedContracts = response.data.filter(contract =>
                contract.player_id === this.currentPlayer.id &&
                contract.status === 'Aceito'
            );

            if (acceptedContracts.length > 0) {
                this.acceptedContract = acceptedContracts[0];
            }

            // If no contracts or need to generate more
            if (this.availableContracts.length < 5) {
                await this.generateContracts();
            }

            this.renderContracts();
            Utils.hideLoading();
        } catch (error) {
            console.error('Error loading contracts:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao carregar contratos', 'danger');
        }
    },

    async generateContracts() {
        try {
            // Load all airports
            const airportsResponse = await API.getAirports(1, 1000);
            const airports = airportsResponse.data;

            // Get suitable destination airports
            const destinations = this.getSuitableDestinations(
                airports,
                this.currentAirport,
                this.currentAircraft
            );

            // Generate 5-10 random contracts
            const numContracts = Math.floor(Math.random() * 6) + 5;
            
            for (let i = 0; i < numContracts && destinations.length > 0; i++) {
                const destination = destinations[Math.floor(Math.random() * destinations.length)];
                const contract = this.createContract(destination);
                
                if (contract) {
                    await API.createContract(contract);
                    this.availableContracts.push(contract);
                }
            }
        } catch (error) {
            console.error('Error generating contracts:', error);
        }
    },

    getSuitableDestinations(airports, origin, aircraft) {
        return airports.filter(airport => {
            if (airport.id === origin.id) return false;

            // Calculate distance
            const distance = Utils.calculateDistance(
                origin.latitude,
                origin.longitude,
                airport.latitude,
                airport.longitude
            );

            // Check if within aircraft range
            if (distance > aircraft.range * 0.9) return false; // 90% of max range for safety

            // Check runway compatibility
            if (airport.runway_length < aircraft.min_runway) return false;

            // Distance based on airport size
            if (origin.classification === 'Pequeno') {
                return distance <= 800; // Small airports: short/medium routes
            } else if (origin.classification === 'Regional') {
                return distance <= 2000; // Regional: medium routes
            } else {
                return true; // International: any distance within range
            }
        });
    },

    createContract(destination) {
        const distance = Utils.calculateDistance(
            this.currentAirport.latitude,
            this.currentAirport.longitude,
            destination.latitude,
            destination.longitude
        );

        // Determine contract type
        const types = ['Passageiros', 'Carga', 'Misto'];
        const type = types[Math.floor(Math.random() * types.length)];

        let passengers = [];
        let cargoDescription = '';
        let cargoWeight = 0;
        let totalWeight = 0;

        if (type === 'Passageiros') {
            // Generate passengers (up to 80% of max capacity)
            const maxPassengers = Math.floor(this.currentAircraft.max_passengers * 0.8);
            const numPassengers = Math.floor(Math.random() * maxPassengers) + 1;
            
            for (let i = 0; i < numPassengers; i++) {
                passengers.push(Utils.generatePassenger());
            }
            
            totalWeight = passengers.reduce((sum, p) => sum + p.weight, 0);
        } else if (type === 'Carga') {
            const cargo = Utils.generateCargo();
            cargoDescription = cargo.description;
            cargoWeight = cargo.weight;
            totalWeight = cargoWeight;
        } else { // Misto
            const numPassengers = Math.floor(Math.random() * Math.floor(this.currentAircraft.max_passengers * 0.5)) + 1;
            for (let i = 0; i < numPassengers; i++) {
                passengers.push(Utils.generatePassenger());
            }
            
            const cargo = Utils.generateCargo();
            cargoDescription = cargo.description;
            cargoWeight = Math.floor(cargo.weight * 0.5); // Less cargo with passengers
            
            totalWeight = passengers.reduce((sum, p) => sum + p.weight, 0) + cargoWeight;
        }

        // Validate payload
        if (totalWeight > this.currentAircraft.max_payload) {
            return null; // Invalid contract
        }

        // Calculate reward
        const reward = Utils.calculateReward(distance, totalWeight, destination.classification);

        return {
            id: Utils.generateUUID(),
            player_id: null,
            origin: this.currentAirport.id,
            destination: destination.id,
            type: type,
            passengers: passengers,
            cargo_description: cargoDescription,
            cargo_weight: cargoWeight,
            total_weight: totalWeight,
            distance: Math.round(distance),
            reward: reward,
            status: 'Disponível',
            created_at: Date.now(),
            expires_at: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
        };
    },

    renderContracts() {
        const container = document.getElementById('contracts-list');
        
        if (this.acceptedContract) {
            container.innerHTML = `
                <div class="alert alert-info">
                    <i class="fas fa-info-circle"></i>
                    Você já possui um contrato aceito. Complete o voo antes de aceitar um novo contrato.
                </div>
                ${this.renderContractCard(this.acceptedContract, true)}
            `;
            return;
        }

        if (this.availableContracts.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>Nenhum contrato disponível</h3>
                    <p>Clique em Atualizar para gerar novos contratos</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.availableContracts
            .map(contract => this.renderContractCard(contract, false))
            .join('');

        // Add click handlers
        document.querySelectorAll('.contract-card').forEach(card => {
            card.addEventListener('click', () => {
                const contractId = card.dataset.contractId;
                this.showContractDetails(contractId);
            });
        });
    },

    renderContractCard(contract, isAccepted) {
        return `
            <div class="contract-card ${isAccepted ? 'accepted' : ''}" data-contract-id="${contract.id}">
                <div class="contract-header">
                    <span class="contract-type ${contract.type.toLowerCase()}">${contract.type}</span>
                    <span class="contract-reward">${Utils.formatCurrency(contract.reward)}</span>
                </div>
                <div class="contract-route">
                    <strong>${contract.origin}</strong>
                    <i class="fas fa-arrow-right"></i>
                    <strong>${contract.destination}</strong>
                </div>
                <div class="contract-details">
                    <div>
                        <span><i class="fas fa-ruler"></i> Distância:</span>
                        <span>${Utils.formatNumber(contract.distance)} km</span>
                    </div>
                    <div>
                        <span><i class="fas fa-weight"></i> Peso Total:</span>
                        <span>${Utils.formatNumber(contract.total_weight)} kg</span>
                    </div>
                    ${contract.passengers.length > 0 ? `
                        <div>
                            <span><i class="fas fa-users"></i> Passageiros:</span>
                            <span>${contract.passengers.length}</span>
                        </div>
                    ` : ''}
                    ${contract.cargo_weight > 0 ? `
                        <div>
                            <span><i class="fas fa-box"></i> Carga:</span>
                            <span>${contract.cargo_description}</span>
                        </div>
                    ` : ''}
                </div>
                ${isAccepted ? `
                    <button class="btn btn-success" style="margin-top: 1rem; width: 100%;" 
                            onclick="ContractsModule.startFlightProcess()">
                        <i class="fas fa-plane-departure"></i> Registrar Voo
                    </button>
                ` : ''}
            </div>
        `;
    },

    async showContractDetails(contractId) {
        const contract = this.availableContracts.find(c => c.id === contractId) || this.acceptedContract;
        if (!contract) return;

        this.selectedContract = contract;

        const modal = document.getElementById('contract-modal');
        const detailsDiv = document.getElementById('contract-details');

        detailsDiv.innerHTML = `
            <div class="contract-details" style="gap: 1rem;">
                <div class="info-row">
                    <span>Tipo:</span>
                    <strong class="contract-type ${contract.type.toLowerCase()}">${contract.type}</strong>
                </div>
                <div class="info-row">
                    <span>Rota:</span>
                    <strong>${contract.origin} → ${contract.destination}</strong>
                </div>
                <div class="info-row">
                    <span>Distância:</span>
                    <strong>${Utils.formatNumber(contract.distance)} km</strong>
                </div>
                <div class="info-row">
                    <span>Peso Total:</span>
                    <strong>${Utils.formatNumber(contract.total_weight)} kg</strong>
                </div>
                ${contract.passengers.length > 0 ? `
                    <div style="margin-top: 1rem;">
                        <strong>Passageiros (${contract.passengers.length}):</strong>
                        <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">
                            ${contract.passengers.map(p => 
                                `<li>${p.name} - ${p.weight} kg</li>`
                            ).join('')}
                        </ul>
                    </div>
                ` : ''}
                ${contract.cargo_weight > 0 ? `
                    <div style="margin-top: 1rem;">
                        <strong>Carga:</strong>
                        <p>${contract.cargo_description} - ${Utils.formatNumber(contract.cargo_weight)} kg</p>
                    </div>
                ` : ''}
                <div class="info-row" style="margin-top: 1rem; font-size: 1.25rem;">
                    <span>Recompensa:</span>
                    <strong style="color: var(--success-color);">${Utils.formatCurrency(contract.reward)}</strong>
                </div>
            </div>
        `;

        modal.classList.add('active');

        // Setup event handlers
        document.querySelector('.close').onclick = () => {
            modal.classList.remove('active');
        };

        document.getElementById('cancel-contract-btn').onclick = () => {
            modal.classList.remove('active');
        };

        document.getElementById('accept-contract-btn').onclick = () => {
            this.acceptContract();
        };
    },

    async acceptContract() {
        if (!this.selectedContract) return;

        try {
            Utils.showLoading();

            // Update contract
            await API.patchContract(this.selectedContract.id, {
                player_id: this.currentPlayer.id,
                status: 'Aceito'
            });

            this.acceptedContract = this.selectedContract;
            this.selectedContract = null;

            document.getElementById('contract-modal').classList.remove('active');
            
            Utils.hideLoading();
            Utils.showAlert('Contrato aceito com sucesso!', 'success');
            
            await this.loadContracts();
        } catch (error) {
            console.error('Error accepting contract:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao aceitar contrato', 'danger');
        }
    },

    startFlightProcess() {
        if (!this.acceptedContract) return;

        const modal = document.getElementById('flight-modal');
        const detailsDiv = document.getElementById('flight-details');

        const fuelEstimate = Utils.calculateFuelEstimate(
            this.acceptedContract.distance,
            this.currentAircraft
        );

        detailsDiv.innerHTML = `
            <div class="alert alert-info">
                <i class="fas fa-info-circle"></i>
                Complete o voo no simulador e depois volte aqui para registrar.
            </div>
            <div class="contract-details" style="gap: 1rem; margin: 1rem 0;">
                <div class="info-row">
                    <span>Rota:</span>
                    <strong>${this.acceptedContract.origin} → ${this.acceptedContract.destination}</strong>
                </div>
                <div class="info-row">
                    <span>Distância:</span>
                    <strong>${Utils.formatNumber(this.acceptedContract.distance)} km</strong>
                </div>
                <div class="info-row">
                    <span>Aeronave:</span>
                    <strong>${this.currentAircraft.model}</strong>
                </div>
            </div>
        `;

        document.getElementById('fuel-estimate').innerHTML = `
            Consumo estimado: ${fuelEstimate.min} - ${fuelEstimate.max} L 
            (aprox. ${fuelEstimate.estimated} L)
        `;

        // Calculate estimated time
        const estimatedTime = (this.acceptedContract.distance / this.currentAircraft.cruise_speed).toFixed(1);
        document.getElementById('time-estimate').innerHTML = `
            Tempo estimado: ~${estimatedTime} horas (baseado na velocidade de cruzeiro)
        `;

        modal.classList.add('active');

        document.getElementById('complete-flight-btn').onclick = () => {
            this.completeFlight();
        };
    },

    async completeFlight() {
        const fuelConsumed = parseFloat(document.getElementById('fuel-consumed').value);
        const flightTime = parseFloat(document.getElementById('flight-time-input').value);

        if (!fuelConsumed || fuelConsumed <= 0) {
            Utils.showAlert('Informe o combustível consumido', 'warning');
            return;
        }

        if (!flightTime || flightTime <= 0) {
            Utils.showAlert('Informe o tempo de voo', 'warning');
            return;
        }

        // Validate fuel consumption
        const fuelEstimate = Utils.calculateFuelEstimate(
            this.acceptedContract.distance,
            this.currentAircraft
        );

        if (!Utils.validateFuelConsumption(fuelConsumed, fuelEstimate)) {
            const confirm = window.confirm(
                `O consumo informado (${fuelConsumed}L) está fora da faixa esperada (${fuelEstimate.min}-${fuelEstimate.max}L). Deseja continuar?`
            );
            if (!confirm) return;
        }

        // Check if player has enough fuel
        if (fuelConsumed > this.currentPlayer.fuel_remaining) {
            Utils.showAlert('Combustível insuficiente para este voo!', 'danger');
            return;
        }

        try {
            Utils.showLoading();

            // Update player
            const newBalance = this.currentPlayer.balance + this.acceptedContract.reward;
            const newFuel = this.currentPlayer.fuel_remaining - fuelConsumed;
            const newHours = this.currentPlayer.total_flight_hours + flightTime;

            await API.patchPlayer(this.currentPlayer.id, {
                balance: newBalance,
                fuel_remaining: newFuel,
                total_flight_hours: newHours,
                current_airport: this.acceptedContract.destination
            });

            // Create flight record
            await API.createFlight({
                id: Utils.generateUUID(),
                player_id: this.currentPlayer.id,
                contract_id: this.acceptedContract.id,
                origin: this.acceptedContract.origin,
                destination: this.acceptedContract.destination,
                aircraft: this.currentAircraft.model,
                passengers: this.acceptedContract.passengers,
                cargo_description: this.acceptedContract.cargo_description,
                cargo_weight: this.acceptedContract.cargo_weight,
                total_weight: this.acceptedContract.total_weight,
                distance: this.acceptedContract.distance,
                fuel_consumed: fuelConsumed,
                flight_time: flightTime,
                reward: this.acceptedContract.reward,
                balance_after: newBalance,
                completed_at: Date.now()
            });

            // Update contract status
            await API.patchContract(this.acceptedContract.id, {
                status: 'Concluído'
            });

            document.getElementById('flight-modal').classList.remove('active');
            
            // Clear accepted contract
            this.acceptedContract = null;
            
            Utils.hideLoading();
            Utils.showAlert('Voo registrado com sucesso!', 'success');

            // Reload player data and stay on dashboard
            await this.reloadPlayerData();
        } catch (error) {
            console.error('Error completing flight:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao registrar voo', 'danger');
        }
    },

    startRefreshTimer() {
        const updateTimer = () => {
            const now = Date.now();
            const elapsed = now - this.lastRefresh;
            const remaining = Math.max(0, this.refreshInterval - elapsed);
            
            const minutes = Math.floor(remaining / 60000);
            const seconds = Math.floor((remaining % 60000) / 1000);
            
            const timerElement = document.getElementById('refresh-timer');
            if (remaining > 0) {
                timerElement.textContent = `(${minutes}:${seconds.toString().padStart(2, '0')})`;
                document.getElementById('refresh-contracts-btn').disabled = true;
            } else {
                timerElement.textContent = '';
                document.getElementById('refresh-contracts-btn').disabled = false;
            }
        };

        this.lastRefresh = Date.now();
        updateTimer();
        
        if (this.refreshTimer) {
            clearInterval(this.refreshTimer);
        }
        
        this.refreshTimer = setInterval(updateTimer, 1000);
    },

    async refreshContracts() {
        this.lastRefresh = Date.now();
        await this.generateContracts();
        await this.loadContracts();
        this.startRefreshTimer();
    },

    async reloadPlayerData() {
        try {
            // Reload player from database
            const playerResponse = await API.getPlayer(this.currentPlayer.id);
            this.currentPlayer = playerResponse;

            // Update current airport
            const airport = this.allAirports.find(a => a.id === this.currentPlayer.current_airport);
            this.currentAirport = airport;

            // Update UI
            window.App.updateDashboard(this.currentPlayer, this.currentAircraft, this.currentAirport);

            // Reload contracts
            await this.loadContracts();

            // Update other sections if they're loaded
            if (window.AircraftManager) {
                await window.AircraftManager.loadAircraft();
            }
            if (window.RefuelManager) {
                await window.RefuelManager.updateRefuelInfo();
            }
            if (window.LogbookManager) {
                await window.LogbookManager.loadFlights();
            }
        } catch (error) {
            console.error('Error reloading player data:', error);
            Utils.showAlert('Erro ao atualizar dados. Recarregando página...', 'warning');
            setTimeout(() => window.location.reload(), 2000);
        }
    }
};
