// Aircraft Module
const AircraftModule = {
    currentPlayer: null,
    allAircraft: [],

    async init(player) {
        this.currentPlayer = player;
        await this.loadAircraft();
    },

    async loadAircraft() {
        try {
            Utils.showLoading();
            const response = await API.getAircraft(1, 100);
            this.allAircraft = response.data;
            this.renderAircraft();
            Utils.hideLoading();
        } catch (error) {
            console.error('Error loading aircraft:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao carregar aeronaves', 'danger');
        }
    },

    renderAircraft() {
        const container = document.getElementById('aircraft-list');
        
        if (this.allAircraft.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-plane-slash"></i>
                    <h3>Nenhuma aeronave disponível</h3>
                </div>
            `;
            return;
        }

        container.innerHTML = this.allAircraft
            .map(aircraft => this.renderAircraftCard(aircraft))
            .join('');

        // Add event listeners for rent buttons
        document.querySelectorAll('.rent-aircraft-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const aircraftId = btn.dataset.aircraftId;
                this.rentAircraft(aircraftId);
            });
        });

        // Add event listeners for select buttons
        document.querySelectorAll('.select-aircraft-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const aircraftId = btn.dataset.aircraftId;
                this.selectAircraft(aircraftId);
            });
        });
    },

    renderAircraftCard(aircraft) {
        const isOwned = this.currentPlayer.owned_aircraft.includes(aircraft.id);
        const isCurrent = this.currentPlayer.current_aircraft === aircraft.id;
        const meetsRequirements = Utils.meetsRequirements(
            this.currentPlayer.total_flight_hours,
            this.currentPlayer.balance,
            aircraft.required_hours,
            aircraft.required_balance
        );

        let cardClass = 'aircraft-card';
        if (isCurrent) cardClass += ' current';
        else if (isOwned) cardClass += ' owned';

        let actionButton = '';
        if (isCurrent) {
            actionButton = '<span class="btn btn-success btn-small" style="width: 100%;"><i class="fas fa-check"></i> Aeronave Atual</span>';
        } else if (isOwned) {
            actionButton = `<button class="btn btn-primary btn-small select-aircraft-btn" style="width: 100%;" data-aircraft-id="${aircraft.id}">
                <i class="fas fa-plane"></i> Selecionar
            </button>`;
        } else if (meetsRequirements) {
            actionButton = `<button class="btn btn-warning btn-small rent-aircraft-btn" style="width: 100%;" data-aircraft-id="${aircraft.id}">
                <i class="fas fa-key"></i> Alugar
            </button>`;
        } else {
            actionButton = `<button class="btn btn-secondary btn-small" style="width: 100%;" disabled>
                <i class="fas fa-lock"></i> Bloqueado
            </button>`;
        }

        return `
            <div class="${cardClass}">
                <div class="aircraft-header">
                    <h3>${aircraft.model}</h3>
                    <p class="aircraft-category">${aircraft.manufacturer} • ${aircraft.category}</p>
                </div>
                
                <div class="aircraft-specs">
                    <div>
                        <span><i class="fas fa-users"></i> Passageiros:</span>
                        <strong>${aircraft.max_passengers}</strong>
                    </div>
                    <div>
                        <span><i class="fas fa-weight"></i> Carga Útil:</span>
                        <strong>${Utils.formatNumber(aircraft.max_payload)} kg</strong>
                    </div>
                    <div>
                        <span><i class="fas fa-gas-pump"></i> Capacidade:</span>
                        <strong>${Utils.formatNumber(aircraft.fuel_capacity)} L</strong>
                    </div>
                    <div>
                        <span><i class="fas fa-tachometer-alt"></i> Vel. Cruzeiro:</span>
                        <strong>${Utils.formatNumber(aircraft.cruise_speed)} km/h</strong>
                    </div>
                    <div>
                        <span><i class="fas fa-route"></i> Alcance:</span>
                        <strong>${Utils.formatNumber(aircraft.range)} km</strong>
                    </div>
                    <div>
                        <span><i class="fas fa-road"></i> Pista Mínima:</span>
                        <strong>${Utils.formatNumber(aircraft.min_runway)} m</strong>
                    </div>
                    <div>
                        <span><i class="fas fa-burn"></i> Consumo:</span>
                        <strong>${Utils.formatNumber(aircraft.fuel_consumption)} L/h</strong>
                    </div>
                </div>

                ${aircraft.required_hours > 0 || aircraft.required_balance > 0 ? `
                    <div class="aircraft-requirements">
                        <h4><i class="fas fa-exclamation-triangle"></i> Requisitos</h4>
                        <div style="display: grid; gap: 0.25rem;">
                            ${aircraft.required_hours > 0 ? `
                                <div style="display: flex; justify-content: space-between;">
                                    <span>Horas de Voo:</span>
                                    <strong style="color: ${this.currentPlayer.total_flight_hours >= aircraft.required_hours ? 'var(--success-color)' : 'var(--danger-color)'}">
                                        ${Utils.formatNumber(this.currentPlayer.total_flight_hours, 1)} / ${Utils.formatNumber(aircraft.required_hours)} h
                                    </strong>
                                </div>
                            ` : ''}
                            ${aircraft.required_balance > 0 ? `
                                <div style="display: flex; justify-content: space-between;">
                                    <span>Saldo Mínimo:</span>
                                    <strong style="color: ${this.currentPlayer.balance >= aircraft.required_balance ? 'var(--success-color)' : 'var(--danger-color)'}">
                                        ${Utils.formatCurrency(this.currentPlayer.balance)} / ${Utils.formatCurrency(aircraft.required_balance)}
                                    </strong>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                ` : ''}

                ${aircraft.rental_price > 0 ? `
                    <div class="aircraft-price">
                        <i class="fas fa-tag"></i> ${Utils.formatCurrency(aircraft.rental_price)}
                    </div>
                ` : `
                    <div style="text-align: center; padding: 1rem; color: var(--success-color);">
                        <i class="fas fa-gift"></i> Aeronave Inicial
                    </div>
                `}

                ${actionButton}
            </div>
        `;
    },

    async rentAircraft(aircraftId) {
        const aircraft = this.allAircraft.find(a => a.id === aircraftId);
        if (!aircraft) return;

        // Confirm purchase
        const confirm = window.confirm(
            `Deseja alugar ${aircraft.model} por ${Utils.formatCurrency(aircraft.rental_price)}?\n\n` +
            `Esta aeronave ficará disponível permanentemente em sua frota.`
        );

        if (!confirm) return;

        // Check if can afford
        if (!Utils.canAfford(this.currentPlayer.balance, aircraft.rental_price)) {
            Utils.showAlert('Saldo insuficiente!', 'danger');
            return;
        }

        // Check requirements
        if (!Utils.meetsRequirements(
            this.currentPlayer.total_flight_hours,
            this.currentPlayer.balance,
            aircraft.required_hours,
            aircraft.required_balance
        )) {
            Utils.showAlert('Você não atende aos requisitos desta aeronave!', 'danger');
            return;
        }

        try {
            Utils.showLoading();

            // Add aircraft to owned list
            const ownedAircraft = [...this.currentPlayer.owned_aircraft, aircraftId];

            // Deduct cost
            const newBalance = this.currentPlayer.balance - aircraft.rental_price;

            // Update player
            await API.patchPlayer(this.currentPlayer.id, {
                owned_aircraft: ownedAircraft,
                balance: newBalance
            });

            // Update local player object
            this.currentPlayer.owned_aircraft = ownedAircraft;
            this.currentPlayer.balance = newBalance;

            Utils.hideLoading();
            Utils.showAlert(`${aircraft.model} alugada com sucesso!`, 'success');

            // Refresh display
            this.renderAircraft();
            
            // Update balance in header
            document.getElementById('balance').textContent = Utils.formatCurrency(newBalance);

        } catch (error) {
            console.error('Error renting aircraft:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao alugar aeronave', 'danger');
        }
    },

    async selectAircraft(aircraftId) {
        const aircraft = this.allAircraft.find(a => a.id === aircraftId);
        if (!aircraft) return;

        const confirm = window.confirm(
            `Deseja selecionar ${aircraft.model} como sua aeronave atual?\n\n` +
            `O combustível será transferido proporcionalmente.`
        );

        if (!confirm) return;

        try {
            Utils.showLoading();

            // Get current aircraft
            const currentAircraft = this.allAircraft.find(a => a.id === this.currentPlayer.current_aircraft);

            // Calculate fuel transfer (percentage based)
            const currentPercentage = this.currentPlayer.fuel_remaining / currentAircraft.fuel_capacity;
            const newFuel = Math.floor(aircraft.fuel_capacity * currentPercentage);

            // Update player
            await API.patchPlayer(this.currentPlayer.id, {
                current_aircraft: aircraftId,
                fuel_remaining: newFuel
            });

            // Update local player object
            this.currentPlayer.current_aircraft = aircraftId;
            this.currentPlayer.fuel_remaining = newFuel;

            Utils.hideLoading();
            Utils.showAlert(`${aircraft.model} selecionada com sucesso!`, 'success');

            // Refresh display
            this.renderAircraft();

            // Update header
            document.getElementById('current-aircraft').textContent = aircraft.model;
            document.getElementById('fuel-status').textContent = 
                `${Utils.formatNumber(newFuel)} / ${Utils.formatNumber(aircraft.fuel_capacity)} L`;

        } catch (error) {
            console.error('Error selecting aircraft:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao selecionar aeronave', 'danger');
        }
    }
};
