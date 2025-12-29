// Logbook Module
const LogbookModule = {
    currentPlayer: null,
    flights: [],

    async init(player) {
        this.currentPlayer = player;
        await this.loadFlights();
    },

    async loadFlights() {
        try {
            Utils.showLoading();

            // Load all flights
            const response = await API.getFlights(1, 1000);
            
            // Filter flights for current player
            this.flights = response.data
                .filter(flight => flight.player_id === this.currentPlayer.id)
                .sort((a, b) => b.completed_at - a.completed_at); // Most recent first

            this.renderLogbook();
            Utils.hideLoading();
        } catch (error) {
            console.error('Error loading flights:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao carregar livro de registros', 'danger');
        }
    },

    renderLogbook() {
        const container = document.getElementById('logbook-table');

        if (this.flights.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-book-open"></i>
                    <h3>Nenhum voo registrado</h3>
                    <p>Complete seu primeiro voo para ver os registros aqui</p>
                </div>
            `;
            return;
        }

        // Calculate totals
        const totalFlights = this.flights.length;
        const totalDistance = this.flights.reduce((sum, f) => sum + f.distance, 0);
        const totalHours = this.flights.reduce((sum, f) => sum + f.flight_time, 0);
        const totalFuel = this.flights.reduce((sum, f) => sum + f.fuel_consumed, 0);
        const totalEarned = this.flights.reduce((sum, f) => sum + f.reward, 0);

        container.innerHTML = `
            <div class="logbook-summary" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; padding: 1rem; background: var(--dark-bg); border-radius: 0.5rem;">
                <div style="text-align: center;">
                    <div style="color: var(--text-secondary); font-size: 0.875rem;">Total de Voos</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color);">${totalFlights}</div>
                </div>
                <div style="text-align: center;">
                    <div style="color: var(--text-secondary); font-size: 0.875rem;">Distância Total</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color);">${Utils.formatNumber(totalDistance)} km</div>
                </div>
                <div style="text-align: center;">
                    <div style="color: var(--text-secondary); font-size: 0.875rem;">Horas Totais</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color);">${Utils.formatNumber(totalHours, 1)} h</div>
                </div>
                <div style="text-align: center;">
                    <div style="color: var(--text-secondary); font-size: 0.875rem;">Combustível Total</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--warning-color);">${Utils.formatNumber(totalFuel)} L</div>
                </div>
                <div style="text-align: center;">
                    <div style="color: var(--text-secondary); font-size: 0.875rem;">Total Ganho</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--success-color);">${Utils.formatCurrency(totalEarned)}</div>
                </div>
            </div>

            <div style="overflow-x: auto;">
                <table class="logbook-table">
                    <thead>
                        <tr>
                            <th>Data/Hora</th>
                            <th>Rota</th>
                            <th>Aeronave</th>
                            <th>Distância</th>
                            <th>Tempo</th>
                            <th>Passageiros</th>
                            <th>Carga</th>
                            <th>Peso Total</th>
                            <th>Combustível</th>
                            <th>Recompensa</th>
                            <th>Saldo Final</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.flights.map(flight => this.renderFlightRow(flight)).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },

    renderFlightRow(flight) {
        return `
            <tr>
                <td style="white-space: nowrap;">${Utils.formatDate(flight.completed_at)}</td>
                <td style="white-space: nowrap;">
                    <strong>${flight.origin}</strong> 
                    <i class="fas fa-arrow-right" style="font-size: 0.75rem; margin: 0 0.25rem;"></i> 
                    <strong>${flight.destination}</strong>
                </td>
                <td>${flight.aircraft}</td>
                <td style="text-align: right;">${Utils.formatNumber(flight.distance)} km</td>
                <td style="text-align: right;">${Utils.formatNumber(flight.flight_time, 1)} h</td>
                <td style="text-align: center;">
                    ${flight.passengers.length > 0 ? `
                        <span title="${flight.passengers.map(p => p.name).join(', ')}">
                            ${flight.passengers.length} <i class="fas fa-users"></i>
                        </span>
                    ` : '-'}
                </td>
                <td>
                    ${flight.cargo_weight > 0 ? `
                        <span title="${flight.cargo_description}">
                            ${Utils.formatNumber(flight.cargo_weight)} kg
                        </span>
                    ` : '-'}
                </td>
                <td style="text-align: right;">${Utils.formatNumber(flight.total_weight)} kg</td>
                <td style="text-align: right; color: var(--warning-color);">${Utils.formatNumber(flight.fuel_consumed)} L</td>
                <td style="text-align: right; color: var(--success-color); font-weight: 600;">${Utils.formatCurrency(flight.reward)}</td>
                <td style="text-align: right; font-weight: 600;">${Utils.formatCurrency(flight.balance_after)}</td>
            </tr>
        `;
    }
};
