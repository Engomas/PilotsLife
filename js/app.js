// Main Application
const App = {
    currentPlayer: null,
    currentAircraft: null,
    currentAirport: null,
    allAircraft: [],
    allAirports: [],

    async init() {
        console.log('Initializing Pilots Life...');
        console.log('Current URL:', window.location.href);
        
        try {
            this.setupInitialScreens();
            await this.loadStaticData();
            console.log('App initialized successfully!');
        } catch (error) {
            console.error('Failed to initialize app:', error);
            Utils.hideLoading();
            Utils.showAlert(
                'Erro ao inicializar o aplicativo. Por favor, recarregue a página.\n\n' +
                'Se o problema persistir, entre em contato com o suporte.',
                'danger'
            );
        }
    },

    setupInitialScreens() {
        // New Career button
        document.getElementById('new-career-btn').addEventListener('click', () => {
            this.showScreen('new-career-form');
        });

        // Load Career button
        document.getElementById('load-career-btn').addEventListener('click', () => {
            this.loadCareersScreen();
        });

        // Back buttons
        document.getElementById('back-to-menu').addEventListener('click', () => {
            this.showScreen('career-selection');
        });

        document.getElementById('back-to-menu-2').addEventListener('click', () => {
            this.showScreen('career-selection');
        });

        // Player form submission
        document.getElementById('player-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createNewCareer();
        });

        // Logout button
        document.getElementById('logout-btn').addEventListener('click', () => {
            if (confirm('Deseja sair? Seu progresso foi salvo automaticamente.')) {
                this.logout();
            }
        });
    },

    async loadStaticData() {
        try {
            Utils.showLoading();
            console.log('Loading static data...');

            // Load aircraft
            console.log('Fetching aircraft...');
            const aircraftResponse = await API.getAircraft(1, 100);
            this.allAircraft = aircraftResponse.data || [];
            console.log(`Loaded ${this.allAircraft.length} aircraft`);

            // Load airports
            console.log('Fetching airports...');
            const airportsResponse = await API.getAirports(1, 1000);
            this.allAirports = airportsResponse.data || [];
            console.log(`Loaded ${this.allAirports.length} airports`);

            if (this.allAircraft.length === 0 || this.allAirports.length === 0) {
                throw new Error('Dados incompletos: aeronaves ou aeroportos não carregados');
            }

            Utils.hideLoading();
        } catch (error) {
            console.error('Error loading static data:', error);
            Utils.hideLoading();
            
            // More detailed error message
            let errorMsg = 'Erro ao carregar dados do jogo.\n\n';
            
            if (error.message.includes('conectar')) {
                errorMsg += 'Problema de conexão com o servidor.\n';
                errorMsg += 'Verifique sua internet e tente novamente.';
            } else if (error.message.includes('Dados incompletos')) {
                errorMsg += 'O banco de dados parece estar vazio.\n';
                errorMsg += 'Entre em contato com o suporte.';
            } else {
                errorMsg += 'Detalhes: ' + error.message;
            }
            
            Utils.showAlert(errorMsg, 'danger');
            throw error;
        }
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    },

    async loadCareersScreen() {
        try {
            Utils.showLoading();

            const response = await API.getPlayers(1, 100);
            const players = response.data;

            const container = document.getElementById('saved-careers-list');

            if (players.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-user-slash"></i>
                        <h3>Nenhuma carreira salva</h3>
                        <p>Crie uma nova carreira para começar</p>
                    </div>
                `;
            } else {
                container.innerHTML = players.map(player => `
                    <div class="career-item" data-player-id="${player.id}" style="cursor: pointer;">
                        <div class="career-item-info">
                            <h3><i class="fas fa-user"></i> ${player.name}</h3>
                            <div class="career-item-stats">
                                <span><i class="fas fa-plane"></i> ${player.current_aircraft}</span>
                                <span><i class="fas fa-clock"></i> ${Utils.formatNumber(player.total_flight_hours, 1)} horas</span>
                                <span><i class="fas fa-money-bill-wave"></i> ${Utils.formatCurrency(player.balance)}</span>
                            </div>
                        </div>
                        <div class="career-item-actions" style="display: flex; gap: 0.5rem; align-items: center;">
                            <button class="btn btn-danger btn-small delete-career-btn" data-player-id="${player.id}" data-player-name="${player.name}" style="z-index: 10;">
                                <i class="fas fa-trash"></i>
                            </button>
                            <i class="fas fa-chevron-right"></i>
                        </div>
                    </div>
                `).join('');

                // Add click handlers for career selection (entire item is clickable)
                document.querySelectorAll('.career-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        // Don't trigger if clicking delete button
                        if (e.target.closest('.delete-career-btn')) {
                            return;
                        }
                        const playerId = item.dataset.playerId;
                        this.loadCareer(playerId);
                    });
                    
                    // Add touch support for mobile
                    item.addEventListener('touchend', (e) => {
                        if (e.target.closest('.delete-career-btn')) {
                            return;
                        }
                        e.preventDefault();
                        const playerId = item.dataset.playerId;
                        this.loadCareer(playerId);
                    });
                });

                // Add click handlers for delete buttons
                document.querySelectorAll('.delete-career-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        const playerId = btn.dataset.playerId;
                        const playerName = btn.dataset.playerName;
                        this.deleteCareer(playerId, playerName);
                    });
                });
            }

            this.showScreen('load-career-screen');
            Utils.hideLoading();
        } catch (error) {
            console.error('Error loading careers:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao carregar carreiras', 'danger');
        }
    },

    async createNewCareer() {
        const name = document.getElementById('player-name').value.trim();
        
        if (!name) {
            Utils.showAlert('Digite o nome do piloto', 'warning');
            return;
        }

        try {
            Utils.showLoading();

            // Get form data
            const height = parseFloat(document.getElementById('player-height').value) || null;
            const weight = parseFloat(document.getElementById('player-weight').value) || null;
            const nationality = document.getElementById('player-nationality').value.trim() || 'Não informado';
            const languagesInput = document.getElementById('player-languages').value.trim();
            const languages = languagesInput ? languagesInput.split(',').map(l => l.trim()) : ['Português'];

            // Select random starting airport in Brazil with suitable runway for C152
            const brazilianAirports = this.allAirports.filter(airport => 
                airport.country === 'Brasil' && 
                airport.runway_length >= 490 && // C152 minimum runway
                airport.classification === 'Pequeno'
            );

            if (brazilianAirports.length === 0) {
                throw new Error('Nenhum aeroporto adequado encontrado');
            }

            const startingAirport = brazilianAirports[Math.floor(Math.random() * brazilianAirports.length)];

            // Create player
            const playerData = {
                id: Utils.generateUUID(),
                name: name,
                height: height,
                weight: weight,
                nationality: nationality,
                languages: languages,
                license_type: 'Piloto Comercial',
                current_airport: startingAirport.id,
                current_aircraft: 'C152',
                fuel_remaining: 98, // C152 full tank
                balance: 0,
                total_flight_hours: 0,
                owned_aircraft: ['C152'],
                created_at: Date.now()
            };

            await API.createPlayer(playerData);

            Utils.hideLoading();
            Utils.showAlert('Carreira criada com sucesso!', 'success');

            // Load the new career
            await this.loadCareer(playerData.id);

        } catch (error) {
            console.error('Error creating career:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao criar carreira', 'danger');
        }
    },

    async loadCareer(playerId) {
        try {
            Utils.showLoading();

            // Load player
            this.currentPlayer = await API.getPlayer(playerId);

            // Load current aircraft
            this.currentAircraft = this.allAircraft.find(a => a.id === this.currentPlayer.current_aircraft);
            
            if (!this.currentAircraft) {
                throw new Error('Aeronave atual não encontrada');
            }

            // Load current airport
            this.currentAirport = this.allAirports.find(a => a.id === this.currentPlayer.current_airport);
            
            if (!this.currentAirport) {
                throw new Error('Aeroporto atual não encontrado');
            }

            // Show dashboard
            this.showScreen('dashboard');

            // Update header
            this.updateDashboardHeader();

            // Initialize modules
            await ContractsModule.init(this.currentPlayer, this.currentAircraft, this.currentAirport);
            await AircraftModule.init(this.currentPlayer);
            await RefuelModule.init(this.currentPlayer, this.currentAircraft, this.currentAirport);
            await LogbookModule.init(this.currentPlayer);

            // Setup navigation
            this.setupNavigation();

            // Setup refresh contracts button
            document.getElementById('refresh-contracts-btn').addEventListener('click', () => {
                ContractsModule.refreshContracts();
            });

            Utils.hideLoading();

        } catch (error) {
            console.error('Error loading career:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao carregar carreira', 'danger');
            this.showScreen('career-selection');
        }
    },

    updateDashboardHeader() {
        document.getElementById('header-player-name').textContent = this.currentPlayer.name;
        document.getElementById('current-aircraft').textContent = this.currentAircraft.model;
        document.getElementById('current-location').textContent = 
            `${this.currentAirport.name} (${this.currentAirport.id})`;
        document.getElementById('fuel-status').textContent = 
            `${Utils.formatNumber(this.currentPlayer.fuel_remaining)} / ${Utils.formatNumber(this.currentAircraft.fuel_capacity)} L`;
        document.getElementById('balance').textContent = Utils.formatCurrency(this.currentPlayer.balance);
        document.getElementById('flight-hours').textContent = 
            `${Utils.formatNumber(this.currentPlayer.total_flight_hours, 1)} h`;
    },

    // Public method to update dashboard from external modules
    updateDashboard(player, aircraft, airport) {
        this.currentPlayer = player;
        this.currentAircraft = aircraft;
        this.currentAirport = airport;
        this.updateDashboardHeader();
    },

    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.content-section');

        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const sectionId = btn.dataset.section;

                // Update active button
                navButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update active section
                sections.forEach(s => s.classList.remove('active'));
                document.getElementById(`${sectionId}-section`).classList.add('active');
            });
        });
    },

    logout() {
        this.currentPlayer = null;
        this.currentAircraft = null;
        this.currentAirport = null;
        this.showScreen('career-selection');
        
        // Clear form
        document.getElementById('player-form').reset();
    },

    async deleteCareer(playerId, playerName) {
        const confirm = window.confirm(
            `⚠️ ATENÇÃO: Deseja realmente excluir a carreira de "${playerName}"?\n\n` +
            `Esta ação é IRREVERSÍVEL e todos os dados serão perdidos:\n` +
            `- Histórico de voos\n` +
            `- Progresso\n` +
            `- Saldo e aeronaves\n\n` +
            `Digite OK para confirmar a exclusão.`
        );

        if (!confirm) return;

        // Second confirmation
        const finalConfirm = window.prompt(
            `Para confirmar a exclusão permanente da carreira "${playerName}", digite: EXCLUIR`
        );

        if (finalConfirm !== 'EXCLUIR') {
            Utils.showAlert('Exclusão cancelada', 'info');
            return;
        }

        try {
            Utils.showLoading();

            // Delete player
            await API.deletePlayer(playerId);

            Utils.hideLoading();
            Utils.showAlert(`Carreira "${playerName}" excluída com sucesso`, 'success');

            // Reload careers list
            await this.loadCareersScreen();

        } catch (error) {
            console.error('Error deleting career:', error);
            Utils.hideLoading();
            Utils.showAlert('Erro ao excluir carreira', 'danger');
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
