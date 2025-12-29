// Utility Functions
const Utils = {
    // Generate UUID v4
    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    },

    // Format currency in Brazilian Reais
    formatCurrency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },

    // Format number
    formatNumber(value, decimals = 0) {
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    },

    // Calculate distance between two coordinates using Haversine formula
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth radius in km
        const dLat = this.toRad(lat2 - lat1);
        const dLon = this.toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    },

    toRad(degrees) {
        return degrees * (Math.PI / 180);
    },

    // Calculate estimated fuel consumption
    calculateFuelEstimate(distance, aircraft) {
        // Time in hours = distance / cruise speed
        const timeHours = distance / aircraft.cruise_speed;
        // Fuel = consumption * time
        const fuelEstimate = aircraft.fuel_consumption * timeHours;
        return {
            min: Math.floor(fuelEstimate * 0.8),
            max: Math.ceil(fuelEstimate * 1.2),
            estimated: Math.round(fuelEstimate)
        };
    },

    // Calculate contract reward
    calculateReward(distance, weight, airportClassification) {
        // Base rate per km
        let baseRate = 2.5;

        // Airport multiplier
        const airportMultipliers = {
            'Pequeno': 1.0,
            'Regional': 1.3,
            'Internacional': 1.6
        };

        const airportMultiplier = airportMultipliers[airportClassification] || 1.0;

        // Weight bonus (R$ 0.5 per kg)
        const weightBonus = weight * 0.5;

        // Distance bonus (increases with distance)
        const distanceBonus = distance > 500 ? distance * 0.3 : 0;

        const reward = (distance * baseRate * airportMultiplier) + weightBonus + distanceBonus;
        return Math.round(reward);
    },

    // Generate random passenger
    generatePassenger() {
        const firstNames = [
            'João', 'Maria', 'José', 'Ana', 'Pedro', 'Paula', 'Carlos', 'Juliana',
            'Fernando', 'Camila', 'Ricardo', 'Beatriz', 'Rafael', 'Mariana', 'Lucas',
            'Fernanda', 'Gustavo', 'Patricia', 'Bruno', 'Amanda', 'Diego', 'Letícia',
            'Thiago', 'Natália', 'Felipe', 'Carolina', 'Rodrigo', 'Gabriela'
        ];

        const lastNames = [
            'Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves',
            'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho',
            'Rocha', 'Almeida', 'Nascimento', 'Araújo', 'Melo', 'Barbosa', 'Cardoso',
            'Correia', 'Dias', 'Monteiro', 'Mendes', 'Moreira', 'Castro', 'Campos'
        ];

        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const weight = Math.floor(Math.random() * (100 - 50 + 1)) + 50; // 50-100 kg

        return {
            name: `${firstName} ${lastName}`,
            weight: weight
        };
    },

    // Generate cargo description
    generateCargo() {
        const cargoTypes = [
            { name: 'Documentos comerciais', weightRange: [20, 50] },
            { name: 'Equipamentos eletrônicos', weightRange: [50, 150] },
            { name: 'Peças automotivas', weightRange: [100, 300] },
            { name: 'Material médico', weightRange: [30, 100] },
            { name: 'Amostras laboratoriais', weightRange: [10, 40] },
            { name: 'Ferramentas industriais', weightRange: [80, 200] },
            { name: 'Produtos farmacêuticos', weightRange: [25, 80] },
            { name: 'Equipamentos de informática', weightRange: [40, 120] },
            { name: 'Material de construção', weightRange: [150, 400] },
            { name: 'Alimentos refrigerados', weightRange: [100, 350] },
            { name: 'Roupas e tecidos', weightRange: [60, 180] },
            { name: 'Livros e publicações', weightRange: [80, 250] }
        ];

        const cargo = cargoTypes[Math.floor(Math.random() * cargoTypes.length)];
        const weight = Math.floor(
            Math.random() * (cargo.weightRange[1] - cargo.weightRange[0] + 1)
        ) + cargo.weightRange[0];

        return {
            description: cargo.name,
            weight: weight
        };
    },

    // Show loading overlay
    showLoading() {
        document.getElementById('loading').classList.add('active');
    },

    // Hide loading overlay
    hideLoading() {
        document.getElementById('loading').classList.remove('active');
    },

    // Show alert message
    showAlert(message, type = 'info') {
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;
        
        document.body.appendChild(alert);
        
        setTimeout(() => {
            alert.remove();
        }, 5000);
    },

    // Format date
    formatDate(timestamp) {
        const date = new Date(timestamp);
        return new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    },

    // Check if player can afford
    canAfford(playerBalance, cost) {
        return playerBalance >= cost;
    },

    // Check if player meets requirements
    meetsRequirements(playerHours, playerBalance, requiredHours, requiredBalance) {
        return playerHours >= requiredHours && playerBalance >= requiredBalance;
    },

    // Validate fuel consumption
    validateFuelConsumption(consumed, estimated) {
        const min = estimated.min;
        const max = estimated.max;
        return consumed >= min && consumed <= max;
    }
};
