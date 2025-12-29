// Refuel Module
const RefuelModule = {
    currentPlayer: null,
    currentAircraft: null,
    currentAirport: null,

    async init(player, aircraft, airport) {
        this.currentPlayer = player;
        this.currentAircraft = aircraft;
        this.currentAirport = airport;
        this.renderRefuelInfo();
        this.setupEventListeners();
    },

    renderRefuelInfo() {
        // Determine fuel type and price
        const fuelPrice = this.getFuelPrice();

        document.getElementById('refuel-airport').textContent = 
            `${this.currentAirport.name} (${this.currentAirport.id})`;
        document.getElementById('refuel-aircraft').textContent = this.currentAircraft.model;
        document.getElementById('refuel-capacity').textContent = 
            `${Utils.formatNumber(this.currentAircraft.fuel_capacity)} L`;
        document.getElementById('refuel-current').textContent = 
            `${Utils.formatNumber(this.currentPlayer.fuel_remaining)} L`;
        document.getElementById('refuel-price').textContent = Utils.formatCurrency(fuelPrice);

        // Reset input
        document.getElementById('refuel-amount').value = '';
        document.getElementById('refuel-total-cost').textContent = 'R$ 0,00';
    },

    getFuelPrice() {
        // Determine fuel type based on aircraft category
        if (this.currentAircraft.category === 'Jato') {
            return this.currentAirport.jetfuel_price;
        } else {
            return this.currentAirport.avgas_price;
        }
    },

    setupEventListeners() {
        const amountInput = document.getElementById('refuel-amount');
        const fullBtn = document.getElementById('refuel-full-btn');
        const confirmBtn = document.getElementById('confirm-refuel-btn');

        // Update cost when amount changes
        amountInput.addEventListener('input', () => {
            this.updateCost();
        });

        // Fill tank button
        fullBtn.addEventListener('click', () => {
            const maxRefuel = this.currentAircraft.fuel_capacity - this.currentPlayer.fuel_remaining;
            amountInput.value = Math.max(0, maxRefuel);
            this.updateCost();
        });

        // Confirm refuel
        confirmBtn.addEventListener('click', () => {
            this.confirmRefuel();
        });
    },

    updateCost() {
        const amount = parseFloat(document.getElementById('refuel-amount').value) || 0;
        const fuelPrice = this.getFuelPrice();
        const totalCost = amount * fuelPrice;

        document.getElementById('refuel-total-cost').textContent = Utils.formatCurrency(totalCost);

        // Validate
        const maxRefuel = this.currentAircraft.fuel_capacity - this.currentPlayer.fuel_remaining;
        const confirmBtn = document.getElementById('confirm-refuel-btn');

        if (amount <= 0) {
            confirmBtn.disabled = true;
            confirmBtn.innerHTML = '<i class="fas fa-gas-pump"></i> Informe a quantidade';
        } else if (amount > maxRefuel) {
            confirmBtn.disabled = true;
            confirmBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Quantidade excede capacidade';
        } else if (totalCost > this.currentPlayer.balance) {
            confirmBtn.disabled = true;
            confirmBtn.innerHTML = '<i class="fas fa-wallet"></i> Saldo insuficiente';
        } else {
            confirmBtn.disabled = false;
            confirmBtn.innerHTML = '<i class="fas fa-check"></i> Confirmar Abastecimento';
        }
    },

    async confirmRefuel() {
        const amount = parseFloat(document.getElementById('refuel-amount').value) || 0;
        
        if (amount <= 0) {
            Utils.showAlert('Informe a quantidade a abastecer', 'warning');
            return;
        }

        const fuelPrice = this.getFuelPrice();
        const totalCost = amount * fuelPrice;

        // Validate capacity
        const maxRefuel = this.currentAircraft.fuel_capacity - this.currentPlayer.fuel_remaining;
        if (amount > maxRefuel) {
            Utils.showAlert('Quantidade excede a capacidade do tanque!', 'danger');
            return;
        }

        // Validate balance
        if (totalCost > this.currentPlayer.balance) {
            Utils.showAlert('Saldo insuficiente!', 'danger');
            return;
        }

        // Confirm
        const confirm = window.confirm(
            `Abastecer ${Utils.formatNumber(amount, 1)} litros por ${Utils.formatCurrency(totalCost)}?`
        );

        if (!confirm) return;

        try {
            Utils.showLoading();

            // Calculate new values
            const newFuel = this.currentPlayer.fuel_remaining + amount;
            const newBalance = this.currentPlayer.balance - totalCost;

            // Update player
            await API.patchPlayer(this.currentPlayer.id, {
                fuel_remaining: newFuel,
                balance: newBalance
            });

            // Update local player object
            this.currentPlayer.fuel_remaining = newFuel;
            this.currentPlayer.balance = newBalance;

            Utils.hideLoading();
            Utils.showAlert(
                `Abastecimento concluído! ${Utils.formatNumber(amount, 1)}L adicionados.`,
                'success'
            );

            // Update displays
            this.renderRefuelInfo();
            
            // Update header
            document.getElementById('fuel-status').textContent = 
                `${Utils.formatNumber(newFuel)} / ${Utils.formatNumber(this.currentAircraft.fuel_capacity)} L`;
            document.getElementById('balance').textContent = Utils.formatCurrency(newBalance);

        } catch (error) {
            console.error('Error refueling:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao abastecer', 'danger');
        }
    }
};
