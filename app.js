// ACS Monitoring System - Complete Management Application with All Bug Fixes

class ACSMonitoringSystem {
    constructor() {
        this.healthUnits = [
            'UBS Centro',
            'UBS Vila Nova', 
            'UBS São João',
            'UBS Santa Maria',
            'UBS Jardim das Flores',
            'UBS Bairro Alto',
            'UBS Nova Esperança'
        ];
        
        this.records = [];
        this.filteredRecords = [];
        this.currentEditId = null;
        this.currentEditUnitIndex = null;
        this.currentChart = null;
        this.chartLevel = 'municipal'; // municipal, unit, individual
        this.currentUnit = null;
    }

    init() {
        console.log('Initializing ACS System...');
        this.loadInitialData();
        this.setAutomaticDates();
        this.renderHealthUnits();
        this.renderRecordsList();
        this.filteredRecords = [...this.records];
        this.renderDashboard();
        this.renderStatistics();
        this.renderChart();
        this.bindEvents();
        console.log('ACS System initialized successfully');
        console.log('Total records loaded:', this.records.length);
    }

    loadInitialData() {
        // Load example records with ALL required fields including visits, families, people
        const exampleData = [
            {
                id: this.generateId(),
                nome: "Maria Santos",
                unidade: "UBS Centro",
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 145,
                familias_cadastradas: 89,
                pessoas_cadastradas: 312,
                data_atualizacao: "2024-09-10",
                relatorio_assinaturas: 95,
                ipm: 92,
                reunioes_equipe: 88,
                acoes_comunitarias: 93
            },
            {
                id: this.generateId(),
                nome: "João Silva",
                unidade: "UBS Vila Nova", 
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 128,
                familias_cadastradas: 76,
                pessoas_cadastradas: 287,
                data_atualizacao: "2024-09-08",
                relatorio_assinaturas: 78,
                ipm: 65,
                reunioes_equipe: 72,
                acoes_comunitarias: 81
            },
            {
                id: this.generateId(),
                nome: "Ana Costa",
                unidade: "UBS Centro",
                data_inicio: "2024-08-15", 
                data_fim: "2024-09-14",
                total_visitas: 87,
                familias_cadastradas: 54,
                pessoas_cadastradas: 198,
                data_atualizacao: "2024-09-05",
                relatorio_assinaturas: 45,
                ipm: 38,
                reunioes_equipe: 42,
                acoes_comunitarias: 35
            },
            {
                id: this.generateId(),
                nome: "Carlos Oliveira",
                unidade: "UBS São João",
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 156,
                familias_cadastradas: 92,
                pessoas_cadastradas: 334,
                data_atualizacao: "2024-09-12",
                relatorio_assinaturas: 88,
                ipm: 91,
                reunioes_equipe: 95,
                acoes_comunitarias: 87
            },
            {
                id: this.generateId(),
                nome: "Lucia Pereira",
                unidade: "UBS Santa Maria",
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 67,
                familias_cadastradas: 41,
                pessoas_cadastradas: 156,
                data_atualizacao: "2024-09-03",
                relatorio_assinaturas: 32,
                ipm: 28,
                reunioes_equipe: 31,
                acoes_comunitarias: 29
            },
            {
                id: this.generateId(),
                nome: "Pedro Almeida",
                unidade: "UBS Centro",
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 134,
                familias_cadastradas: 78,
                pessoas_cadastradas: 289,
                data_atualizacao: "2024-09-11",
                relatorio_assinaturas: 76,
                ipm: 82,
                reunioes_equipe: 79,
                acoes_comunitarias: 85
            },
            {
                id: this.generateId(),
                nome: "Fernanda Lima",
                unidade: "UBS Vila Nova",
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 142,
                familias_cadastradas: 85,
                pessoas_cadastradas: 305,
                data_atualizacao: "2024-09-09",
                relatorio_assinaturas: 91,
                ipm: 89,
                reunioes_equipe: 92,
                acoes_comunitarias: 88
            },
            {
                id: this.generateId(),
                nome: "Roberto Santos",
                unidade: "UBS São João",
                data_inicio: "2024-08-15",
                data_fim: "2024-09-14",
                total_visitas: 118,
                familias_cadastradas: 69,
                pessoas_cadastradas: 245,
                data_atualizacao: "2024-09-07",
                relatorio_assinaturas: 67,
                ipm: 73,
                reunioes_equipe: 69,
                acoes_comunitarias: 71
            }
        ];

        this.records = exampleData;
        console.log('Example data loaded:', this.records.length, 'records');
        
        // Debug: Log total visits from loaded data
        const totalVisitsDebug = this.records.reduce((sum, record) => {
            console.log(`${record.nome}: ${record.total_visitas} visits`);
            return sum + (record.total_visitas || 0);
        }, 0);
        console.log('Debug - Total visits should be:', totalVisitsDebug);
    }

    generateId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }

    setAutomaticDates() {
        const today = new Date();
        const currentDay = today.getDate();
        
        let startDate, endDate;
        
        if (currentDay < 15) {
            startDate = new Date(today.getFullYear(), today.getMonth() - 1, 15);
            endDate = new Date(today.getFullYear(), today.getMonth(), 14);
        } else {
            startDate = new Date(today.getFullYear(), today.getMonth(), 15);
            endDate = new Date(today.getFullYear(), today.getMonth() + 1, 14);
        }

        const startDateEl = document.getElementById('startDate');
        const endDateEl = document.getElementById('endDate');
        const dataAtualizacaoEl = document.getElementById('dataAtualizacao');
        
        if (startDateEl) startDateEl.value = startDate.toISOString().split('T')[0];
        if (endDateEl) endDateEl.value = endDate.toISOString().split('T')[0];
        if (dataAtualizacaoEl) dataAtualizacaoEl.value = today.toISOString().split('T')[0];
    }

    bindEvents() {
        console.log('Binding events...');
        
        // Tab system - FIXED
        const tabButtons = document.querySelectorAll('.tab-button');
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const tabId = button.getAttribute('data-tab');
                console.log('Tab clicked:', tabId);
                this.switchTab(tabId);
            });
        });

        // Collapsible unit management - FIXED
        this.bindCollapsibleEvents();
        
        // Health unit management
        this.bindHealthUnitEvents();
        
        // ACS form submission
        this.bindACSFormEvents();

        // Modal events
        this.bindModalEvents();

        // Dashboard search and filter events
        this.bindDashboardEvents();

        // Chart events
        this.bindChartEvents();
        
        console.log('Events bound successfully');
    }

    bindCollapsibleEvents() {
        const unitHeader = document.getElementById('unitManagementHeader');
        if (unitHeader) {
            unitHeader.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const section = document.querySelector('.unit-management-section');
                if (section) {
                    section.classList.toggle('collapsed');
                    console.log('Unit management section toggled:', section.classList.contains('collapsed') ? 'collapsed' : 'expanded');
                }
            });
            
            // Also handle keyboard navigation
            unitHeader.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const section = document.querySelector('.unit-management-section');
                    if (section) {
                        section.classList.toggle('collapsed');
                    }
                }
            });
            
            // Make it focusable
            unitHeader.setAttribute('tabindex', '0');
            console.log('Collapsible events bound to unit management header');
        }
    }

    bindHealthUnitEvents() {
        const addUnitBtn = document.getElementById('addUnitBtn');
        if (addUnitBtn) {
            addUnitBtn.onclick = (e) => {
                e.preventDefault();
                this.addHealthUnit();
            };
        }

        const newUnitName = document.getElementById('newUnitName');
        if (newUnitName) {
            newUnitName.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.addHealthUnit();
                }
            });
        }
    }

    bindACSFormEvents() {
        const acsForm = document.getElementById('acsForm');
        if (acsForm) {
            acsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission();
            });
        }
    }

    bindModalEvents() {
        // Edit record modal
        const closeEditModal = document.getElementById('closeEditModal');
        if (closeEditModal) {
            closeEditModal.onclick = () => this.closeEditModal();
        }

        const cancelEdit = document.getElementById('cancelEdit');
        if (cancelEdit) {
            cancelEdit.onclick = () => this.closeEditModal();
        }

        const saveEdit = document.getElementById('saveEdit');
        if (saveEdit) {
            saveEdit.onclick = () => this.saveEdit();
        }

        // Edit unit modal
        const closeEditUnitModal = document.getElementById('closeEditUnitModal');
        if (closeEditUnitModal) {
            closeEditUnitModal.onclick = () => this.closeEditUnitModal();
        }

        const cancelEditUnit = document.getElementById('cancelEditUnit');
        if (cancelEditUnit) {
            cancelEditUnit.onclick = () => this.closeEditUnitModal();
        }

        const saveEditUnit = document.getElementById('saveEditUnit');
        if (saveEditUnit) {
            saveEditUnit.onclick = () => this.saveEditUnit();
        }

        // Modal overlay clicks
        const editModalOverlay = document.querySelector('#editModal .modal-overlay');
        if (editModalOverlay) {
            editModalOverlay.onclick = () => this.closeEditModal();
        }

        const editUnitModalOverlay = document.querySelector('#editUnitModal .modal-overlay');
        if (editUnitModalOverlay) {
            editUnitModalOverlay.onclick = () => this.closeEditUnitModal();
        }
    }

    bindDashboardEvents() {
        // Dashboard filters
        const searchName = document.getElementById('searchName');
        if (searchName) {
            searchName.addEventListener('input', () => this.applyFilters());
        }

        const filterUnit = document.getElementById('filterUnit');
        if (filterUnit) {
            filterUnit.addEventListener('change', () => this.applyFilters());
        }

        const clearFilters = document.getElementById('clearFilters');
        if (clearFilters) {
            clearFilters.onclick = () => this.clearFilters();
        }

        // Insertion tab filters
        const insertionSearchName = document.getElementById('insertionSearchName');
        if (insertionSearchName) {
            insertionSearchName.addEventListener('input', () => this.applyInsertionFilters());
        }

        const insertionFilterUnit = document.getElementById('insertionFilterUnit');
        if (insertionFilterUnit) {
            insertionFilterUnit.addEventListener('change', () => this.applyInsertionFilters());
        }

        const clearInsertionFilters = document.getElementById('clearInsertionFilters');
        if (clearInsertionFilters) {
            clearInsertionFilters.onclick = () => this.clearInsertionFilters();
        }
    }

    bindChartEvents() {
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.onclick = () => this.goBackChart();
        }
    }

    switchTab(tabId) {
        if (!tabId) {
            console.error('No tab ID provided');
            return;
        }
        
        console.log('Switching to tab:', tabId);
        
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            console.log('Tab button activated');
        }

        // Update tab content - FIXED: Remove conflicting style properties
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.classList.add('active');
            console.log('Tab content shown:', tabId);
        } else {
            console.error('Tab content not found:', tabId);
        }

        // Refresh dashboard when switching to it
        if (tabId === 'dashboard') {
            setTimeout(() => {
                this.renderDashboard();
                this.renderStatistics();
                this.renderChart();
                console.log('Dashboard rendered after tab switch');
            }, 100);
        }
    }

    // Health Unit Management
    addHealthUnit() {
        const newUnitNameEl = document.getElementById('newUnitName');
        if (!newUnitNameEl) return;
        
        const unitName = newUnitNameEl.value.trim();
        
        if (!unitName) {
            alert('Por favor, digite o nome da unidade de saúde.');
            return;
        }

        if (this.healthUnits.includes(unitName)) {
            alert('Esta unidade já existe.');
            return;
        }

        this.healthUnits.push(unitName);
        newUnitNameEl.value = '';
        this.renderHealthUnits();
        this.showSuccessMessage('Unidade adicionada com sucesso!');
    }

    editHealthUnit(index) {
        this.currentEditUnitIndex = index;
        const editUnitName = document.getElementById('editUnitName');
        const editUnitModal = document.getElementById('editUnitModal');
        
        if (editUnitName && editUnitModal && this.healthUnits[index]) {
            editUnitName.value = this.healthUnits[index];
            editUnitModal.classList.remove('hidden');
        }
    }

    deleteHealthUnit(index) {
        const unitName = this.healthUnits[index];
        
        // Check if unit has associated records
        const hasRecords = this.records.some(record => record.unidade === unitName);
        
        if (hasRecords) {
            alert('Não é possível excluir esta unidade pois existem ACS cadastrados nela.');
            return;
        }

        if (confirm(`Tem certeza que deseja excluir a unidade "${unitName}"?`)) {
            this.healthUnits.splice(index, 1);
            this.renderHealthUnits();
            this.showSuccessMessage('Unidade excluída com sucesso!');
        }
    }

    saveEditUnit() {
        const editUnitName = document.getElementById('editUnitName');
        if (!editUnitName) return;
        
        const newName = editUnitName.value.trim();
        
        if (!newName) {
            alert('Por favor, digite o nome da unidade.');
            return;
        }

        if (this.healthUnits.includes(newName) && this.healthUnits.indexOf(newName) !== this.currentEditUnitIndex) {
            alert('Uma unidade com este nome já existe.');
            return;
        }

        const oldName = this.healthUnits[this.currentEditUnitIndex];
        this.healthUnits[this.currentEditUnitIndex] = newName;

        // Update records with the new unit name
        this.records.forEach(record => {
            if (record.unidade === oldName) {
                record.unidade = newName;
            }
        });

        this.renderHealthUnits();
        this.renderRecordsList();
        this.renderDashboard();
        this.renderStatistics();
        this.renderChart();
        this.closeEditUnitModal();
        this.showSuccessMessage('Unidade atualizada com sucesso!');
    }

    closeEditUnitModal() {
        const editUnitModal = document.getElementById('editUnitModal');
        if (editUnitModal) {
            editUnitModal.classList.add('hidden');
        }
        this.currentEditUnitIndex = null;
    }

    // ACS Records Management
    handleFormSubmission() {
        const formData = this.getFormData();
        
        if (this.validateForm(formData)) {
            if (this.currentEditId) {
                this.updateRecord(formData);
            } else {
                this.addRecord(formData);
            }
        }
    }

    getFormData() {
        return {
            id: this.currentEditId || this.generateId(),
            nome: this.getElementValue('acsName'),
            unidade: this.getElementValue('healthUnit'),
            data_inicio: this.getElementValue('startDate'),
            data_fim: this.getElementValue('endDate'),
            total_visitas: parseInt(this.getElementValue('totalVisitas')) || 0,
            familias_cadastradas: parseInt(this.getElementValue('familiasCadastradas')) || 0,
            pessoas_cadastradas: parseInt(this.getElementValue('pessoasCadastradas')) || 0,
            data_atualizacao: this.getElementValue('dataAtualizacao'),
            relatorio_assinaturas: parseFloat(this.getElementValue('relatorioAssinaturas')) || 0,
            ipm: parseFloat(this.getElementValue('ipm')) || 0,
            reunioes_equipe: parseFloat(this.getElementValue('reunioesEquipe')) || 0,
            acoes_comunitarias: parseFloat(this.getElementValue('acoesComunitarias')) || 0
        };
    }

    getElementValue(id) {
        const element = document.getElementById(id);
        return element ? element.value.trim() : '';
    }

    validateForm(data) {
        if (!data.nome) {
            alert('Por favor, digite o nome do ACS.');
            return false;
        }

        if (!data.unidade) {
            alert('Por favor, selecione uma unidade de saúde.');
            return false;
        }

        if (!data.data_atualizacao) {
            alert('Por favor, informe a data de atualização.');
            return false;
        }

        if (data.total_visitas < 0) {
            alert('Total de visitas deve ser maior ou igual a zero.');
            return false;
        }

        if (data.familias_cadastradas < 0) {
            alert('Total de famílias deve ser maior ou igual a zero.');
            return false;
        }

        if (data.pessoas_cadastradas < 0) {
            alert('Total de pessoas deve ser maior ou igual a zero.');
            return false;
        }

        const fields = [
            { key: 'relatorio_assinaturas', name: 'Relatório de Assinaturas' },
            { key: 'ipm', name: 'IPM' },
            { key: 'reunioes_equipe', name: 'Reuniões de Equipe' },
            { key: 'acoes_comunitarias', name: 'Ações Comunitárias' }
        ];

        for (let field of fields) {
            if (data[field.key] < 0 || data[field.key] > 100) {
                alert(`${field.name} deve estar entre 0 e 100%.`);
                return false;
            }
        }

        return true;
    }

    addRecord(record) {
        this.records.push(record);
        this.clearForm();
        this.renderRecordsList();
        this.filteredRecords = [...this.records];
        this.renderDashboard();
        this.renderStatistics();
        this.renderChart();
        this.showSuccessMessage('Registro adicionado com sucesso!');
    }

    updateRecord(updatedRecord) {
        const index = this.records.findIndex(r => r.id === this.currentEditId);
        if (index !== -1) {
            this.records[index] = updatedRecord;
            this.clearForm();
            this.renderRecordsList();
            this.filteredRecords = [...this.records];
            this.renderDashboard();
            this.renderStatistics();
            this.renderChart();
            this.showSuccessMessage('Registro atualizado com sucesso!');
        }
    }

    editRecord(id) {
        const record = this.records.find(r => r.id === id);
        if (!record) return;

        this.currentEditId = id;

        // Fill edit modal with ALL fields
        this.setElementValue('editAcsName', record.nome);
        
        const editHealthUnit = document.getElementById('editHealthUnit');
        if (editHealthUnit) {
            editHealthUnit.innerHTML = this.getUnitOptions();
            editHealthUnit.value = record.unidade;
        }

        this.setElementValue('editTotalVisitas', record.total_visitas);
        this.setElementValue('editFamiliasCadastradas', record.familias_cadastradas);
        this.setElementValue('editPessoasCadastradas', record.pessoas_cadastradas);
        this.setElementValue('editDataAtualizacao', record.data_atualizacao);
        this.setElementValue('editRelatorioAssinaturas', record.relatorio_assinaturas);
        this.setElementValue('editIpm', record.ipm);
        this.setElementValue('editReunioes', record.reunioes_equipe);
        this.setElementValue('editAcoes', record.acoes_comunitarias);

        const editModal = document.getElementById('editModal');
        if (editModal) {
            editModal.classList.remove('hidden');
        }
    }

    setElementValue(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.value = value;
        }
    }

    saveEdit() {
        const updatedData = {
            id: this.currentEditId,
            nome: this.getElementValue('editAcsName'),
            unidade: this.getElementValue('editHealthUnit'),
            data_inicio: this.getElementValue('startDate'),
            data_fim: this.getElementValue('endDate'),
            total_visitas: parseInt(this.getElementValue('editTotalVisitas')) || 0,
            familias_cadastradas: parseInt(this.getElementValue('editFamiliasCadastradas')) || 0,
            pessoas_cadastradas: parseInt(this.getElementValue('editPessoasCadastradas')) || 0,
            data_atualizacao: this.getElementValue('editDataAtualizacao'),
            relatorio_assinaturas: parseFloat(this.getElementValue('editRelatorioAssinaturas')) || 0,
            ipm: parseFloat(this.getElementValue('editIpm')) || 0,
            reunioes_equipe: parseFloat(this.getElementValue('editReunioes')) || 0,
            acoes_comunitarias: parseFloat(this.getElementValue('editAcoes')) || 0
        };

        if (this.validateEditForm(updatedData)) {
            this.updateRecord(updatedData);
            this.closeEditModal();
        }
    }

    validateEditForm(data) {
        return this.validateForm(data);
    }

    deleteRecord(id) {
        const record = this.records.find(r => r.id === id);
        if (!record) return;

        if (confirm(`Tem certeza que deseja excluir o registro de ${record.nome}?`)) {
            this.records = this.records.filter(r => r.id !== id);
            this.renderRecordsList();
            this.filteredRecords = [...this.records];
            this.renderDashboard();
            this.renderStatistics();
            this.renderChart();
            this.showSuccessMessage('Registro excluído com sucesso!');
        }
    }

    closeEditModal() {
        const editModal = document.getElementById('editModal');
        if (editModal) {
            editModal.classList.add('hidden');
        }
        this.currentEditId = null;
    }

    clearForm() {
        const acsForm = document.getElementById('acsForm');
        if (acsForm) {
            acsForm.reset();
        }
        this.setAutomaticDates();
        this.currentEditId = null;
        
        const submitText = document.getElementById('submitText');
        if (submitText) {
            submitText.textContent = 'Adicionar Registro';
        }
    }

    // Statistics Calculation (COMPLETELY FIXED)
    calculateStatistics() {
        console.log('Calculating statistics for', this.records.length, 'records');
        
        const totalACS = this.records.length;
        
        // FIXED: Ensure proper calculation of total visits
        let totalVisitas = 0;
        let totalFamilias = 0;
        let totalPessoas = 0;
        
        this.records.forEach((record, index) => {
            const visits = parseInt(record.total_visitas) || 0;
            const families = parseInt(record.familias_cadastradas) || 0;
            const people = parseInt(record.pessoas_cadastradas) || 0;
            
            console.log(`Record ${index + 1} (${record.nome}): ${visits} visits, ${families} families, ${people} people`);
            
            totalVisitas += visits;
            totalFamilias += families;
            totalPessoas += people;
        });
        
        console.log('Calculated totals:', { totalVisitas, totalFamilias, totalPessoas });
        
        const populacaoItuporanga = 26525;
        const coberturaVisitas = totalVisitas > 0 ? ((totalVisitas / populacaoItuporanga) * 100) : 0;
        
        // Calculate average performance across all 4 metrics
        let totalPerformance = 0;
        let recordsCount = 0;
        
        this.records.forEach(record => {
            const avgPerformance = (
                (parseFloat(record.relatorio_assinaturas) || 0) +
                (parseFloat(record.ipm) || 0) +
                (parseFloat(record.reunioes_equipe) || 0) +
                (parseFloat(record.acoes_comunitarias) || 0)
            ) / 4;
            totalPerformance += avgPerformance;
            recordsCount++;
        });
        
        const mediaPerformance = recordsCount > 0 ? totalPerformance / recordsCount : 0;

        const stats = {
            totalACS,
            totalVisitas,
            totalFamilias,
            totalPessoas,
            coberturaVisitas,
            mediaPerformance
        };
        
        console.log('Final calculated stats:', stats);
        return stats;
    }

    renderStatistics() {
        console.log('Rendering statistics...');
        const stats = this.calculateStatistics();
        
        console.log('Setting statistics display with values:', stats);
        
        // Force update the DOM elements
        this.setElementText('totalACS', stats.totalACS.toLocaleString('pt-BR'));
        this.setElementText('totalVisitas', stats.totalVisitas.toLocaleString('pt-BR'));
        this.setElementText('totalFamilias', stats.totalFamilias.toLocaleString('pt-BR'));
        this.setElementText('totalPessoas', stats.totalPessoas.toLocaleString('pt-BR'));
        this.setElementText('coberturaVisitas', stats.coberturaVisitas.toFixed(1) + '%');
        this.setElementText('mediaPerformance', stats.mediaPerformance.toFixed(1) + '%');
        
        console.log('Statistics rendered successfully');
    }

    setElementText(id, text) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
            console.log(`Set ${id} to: ${text}`);
        } else {
            console.error(`Element ${id} not found`);
        }
    }

    // Chart Methods
    renderChart() {
        const canvas = document.getElementById('performanceChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Destroy existing chart
        if (this.currentChart) {
            this.currentChart.destroy();
        }

        if (this.chartLevel === 'municipal') {
            this.renderMunicipalChart(ctx);
        } else if (this.chartLevel === 'unit') {
            this.renderUnitChart(ctx);
        }
    }

    renderMunicipalChart(ctx) {
        const unitData = this.getUnitData();
        
        this.currentChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: unitData.labels,
                datasets: [{
                    label: 'Média de Performance (%)',
                    data: unitData.averages,
                    backgroundColor: '#1FB8CD',
                    borderColor: '#13343B',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        const unitName = unitData.labels[index];
                        this.drillDownToUnit(unitName);
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Clique nas barras para ver detalhes por unidade'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });

        document.getElementById('chartTitle').textContent = 'Performance Geral por Unidade';
        document.getElementById('chartBreadcrumb').textContent = 'Ituporanga/SC';
        document.getElementById('backButton').classList.add('hidden');
    }

    renderUnitChart(ctx) {
        const unitRecords = this.records.filter(r => r.unidade === this.currentUnit);
        
        const labels = unitRecords.map(r => r.nome);
        const data = unitRecords.map(r => {
            return (r.relatorio_assinaturas + r.ipm + r.reunioes_equipe + r.acoes_comunitarias) / 4;
        });

        this.currentChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Média de Performance (%)',
                    data: data,
                    backgroundColor: '#FFC185',
                    borderColor: '#13343B',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });

        document.getElementById('chartTitle').textContent = `Performance Individual - ${this.currentUnit}`;
        document.getElementById('chartBreadcrumb').textContent = `Ituporanga/SC > ${this.currentUnit}`;
        document.getElementById('backButton').classList.remove('hidden');
    }

    getUnitData() {
        const unitGroups = {};
        
        this.records.forEach(record => {
            if (!unitGroups[record.unidade]) {
                unitGroups[record.unidade] = [];
            }
            unitGroups[record.unidade].push(record);
        });

        const labels = Object.keys(unitGroups).sort();
        const averages = labels.map(unit => {
            const records = unitGroups[unit];
            const totalAvg = records.reduce((sum, record) => {
                const avg = (record.relatorio_assinaturas + record.ipm + record.reunioes_equipe + record.acoes_comunitarias) / 4;
                return sum + avg;
            }, 0);
            return records.length > 0 ? totalAvg / records.length : 0;
        });

        return { labels, averages };
    }

    drillDownToUnit(unitName) {
        this.chartLevel = 'unit';
        this.currentUnit = unitName;
        this.renderChart();
    }

    goBackChart() {
        if (this.chartLevel === 'unit') {
            this.chartLevel = 'municipal';
            this.currentUnit = null;
            this.renderChart();
        }
    }

    // Rendering Methods
    renderHealthUnits() {
        const unitsList = document.getElementById('unitsList');
        if (unitsList) {
            unitsList.innerHTML = this.healthUnits.map((unit, index) => `
                <div class="unit-item">
                    <span class="unit-name">${unit}</span>
                    <div class="unit-actions">
                        <button class="btn btn--sm btn--secondary" onclick="window.acsSystem.editHealthUnit(${index})">
                            Editar
                        </button>
                        <button class="btn btn--sm btn--outline" onclick="window.acsSystem.deleteHealthUnit(${index})">
                            Excluir
                        </button>
                    </div>
                </div>
            `).join('');
        }

        this.updateUnitSelects();
    }

    updateUnitSelects() {
        const selects = ['healthUnit', 'filterUnit', 'insertionFilterUnit'];
        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (select) {
                const currentValue = select.value;
                select.innerHTML = this.getUnitOptions(selectId === 'filterUnit' || selectId === 'insertionFilterUnit');
                if (this.healthUnits.includes(currentValue)) {
                    select.value = currentValue;
                }
            }
        });
    }

    getUnitOptions(includeAll = false) {
        let options = includeAll ? '<option value="">Todas as unidades</option>' : '<option value="">Selecione uma unidade</option>';
        return options + this.healthUnits.map(unit => `<option value="${unit}">${unit}</option>`).join('');
    }

    renderRecordsList() {
        const recordsList = document.getElementById('recordsList');
        if (!recordsList) return;
        
        let displayRecords = [...this.records];

        // Apply insertion tab filters
        const insertionSearchName = document.getElementById('insertionSearchName');
        const insertionFilterUnit = document.getElementById('insertionFilterUnit');
        
        const searchTerm = insertionSearchName ? insertionSearchName.value.toLowerCase().trim() : '';
        const selectedUnit = insertionFilterUnit ? insertionFilterUnit.value : '';

        if (searchTerm || selectedUnit) {
            displayRecords = this.records.filter(record => {
                const matchesName = !searchTerm || record.nome.toLowerCase().includes(searchTerm);
                const matchesUnit = !selectedUnit || record.unidade === selectedUnit;
                return matchesName && matchesUnit;
            });
        }
        
        if (displayRecords.length === 0) {
            recordsList.innerHTML = '<div class="empty-state"><h3>Nenhum registro encontrado</h3><p>Adicione novos registros ou ajuste os filtros de busca.</p></div>';
            return;
        }

        recordsList.innerHTML = displayRecords.map(record => `
            <div class="record-item">
                <div class="record-header">
                    <div>
                        <div class="record-name">${record.nome}</div>
                        <div class="record-unit">${record.unidade}</div>
                    </div>
                    <div class="record-actions">
                        <button class="btn btn--sm btn--secondary" onclick="window.acsSystem.editRecord('${record.id}')">
                            Editar
                        </button>
                        <button class="btn btn--sm btn--outline" onclick="window.acsSystem.deleteRecord('${record.id}')">
                            Excluir
                        </button>
                    </div>
                </div>
                <div class="record-details">
                    <div class="record-detail">
                        <div class="record-detail-label">Período</div>
                        <div class="record-detail-value">${this.formatDateRange(record.data_inicio, record.data_fim)}</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Total de Visitas</div>
                        <div class="record-detail-value">${(record.total_visitas || 0).toLocaleString('pt-BR')}</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Famílias Cadastradas</div>
                        <div class="record-detail-value">${(record.familias_cadastradas || 0).toLocaleString('pt-BR')}</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Pessoas Cadastradas</div>
                        <div class="record-detail-value">${(record.pessoas_cadastradas || 0).toLocaleString('pt-BR')}</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Data de Atualização</div>
                        <div class="record-detail-value">${this.formatDate(record.data_atualizacao)}</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Rel. Assinaturas</div>
                        <div class="record-detail-value">${record.relatorio_assinaturas.toFixed(1)}%</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">IPM</div>
                        <div class="record-detail-value">${record.ipm.toFixed(1)}%</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Reuniões Equipe</div>
                        <div class="record-detail-value">${record.reunioes_equipe.toFixed(1)}%</div>
                    </div>
                    <div class="record-detail">
                        <div class="record-detail-label">Ações Comunitárias</div>
                        <div class="record-detail-value">${record.acoes_comunitarias.toFixed(1)}%</div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Filter Methods
    applyInsertionFilters() {
        this.renderRecordsList();
    }

    clearInsertionFilters() {
        const insertionSearchName = document.getElementById('insertionSearchName');
        const insertionFilterUnit = document.getElementById('insertionFilterUnit');
        
        if (insertionSearchName) insertionSearchName.value = '';
        if (insertionFilterUnit) insertionFilterUnit.value = '';
        
        this.renderRecordsList();
    }

    applyFilters() {
        const searchName = document.getElementById('searchName');
        const filterUnit = document.getElementById('filterUnit');
        
        const searchTerm = searchName ? searchName.value.toLowerCase().trim() : '';
        const selectedUnit = filterUnit ? filterUnit.value : '';

        this.filteredRecords = this.records.filter(record => {
            const matchesName = !searchTerm || record.nome.toLowerCase().includes(searchTerm);
            const matchesUnit = !selectedUnit || record.unidade === selectedUnit;
            return matchesName && matchesUnit;
        });

        this.renderDashboard();
    }

    clearFilters() {
        const searchName = document.getElementById('searchName');
        const filterUnit = document.getElementById('filterUnit');
        
        if (searchName) searchName.value = '';
        if (filterUnit) filterUnit.value = '';
        
        this.filteredRecords = [...this.records];
        this.renderDashboard();
    }

    renderDashboard() {
        const dataDisplay = document.getElementById('dataDisplay');
        if (!dataDisplay) return;
        
        const groupedRecords = this.groupRecordsByUnit();

        if (Object.keys(groupedRecords).length === 0) {
            dataDisplay.innerHTML = this.renderEmptyState();
            return;
        }

        let html = '';
        Object.entries(groupedRecords).forEach(([unit, records]) => {
            html += this.renderUnitSection(unit, records);
        });

        dataDisplay.innerHTML = html;
        
        setTimeout(() => {
            this.bindCollapseEvents();
        }, 100);
    }

    groupRecordsByUnit() {
        const grouped = {};
        
        this.filteredRecords.forEach(record => {
            if (!grouped[record.unidade]) {
                grouped[record.unidade] = [];
            }
            grouped[record.unidade].push(record);
        });

        const sortedUnits = Object.keys(grouped).sort();
        const sortedGrouped = {};
        
        sortedUnits.forEach(unit => {
            sortedGrouped[unit] = grouped[unit].sort((a, b) => a.nome.localeCompare(b.nome));
        });

        return sortedGrouped;
    }

    renderUnitSection(unit, records) {
        return `
            <div class="unit-section" data-unit="${unit}">
                <div class="unit-header" tabindex="0" role="button">
                    <div>
                        <h3>${unit}</h3>
                        <div class="unit-count">${records.length} ACS cadastrado${records.length !== 1 ? 's' : ''}</div>
                    </div>
                    <span class="unit-toggle">▼</span>
                </div>
                <div class="acs-cards">
                    ${records.map(record => this.renderACSCard(record)).join('')}
                </div>
            </div>
        `;
    }

    renderACSCard(record) {
        return `
            <div class="acs-card">
                <div class="acs-header">
                    <div class="acs-info">
                        <div class="acs-name">${record.nome}</div>
                        <div class="acs-period">
                            ${this.formatDateRange(record.data_inicio, record.data_fim)}
                        </div>
                    </div>
                </div>
                <div class="acs-stats">
                    <div class="acs-stat">
                        <div class="acs-stat-number">${(record.total_visitas || 0).toLocaleString('pt-BR')}</div>
                        <div class="acs-stat-label">Visitas</div>
                    </div>
                    <div class="acs-stat">
                        <div class="acs-stat-number">${(record.familias_cadastradas || 0).toLocaleString('pt-BR')}</div>
                        <div class="acs-stat-label">Famílias</div>
                    </div>
                    <div class="acs-stat">
                        <div class="acs-stat-number">${(record.pessoas_cadastradas || 0).toLocaleString('pt-BR')}</div>
                        <div class="acs-stat-label">Pessoas</div>
                    </div>
                </div>
                <div class="acs-update-date">
                    Dados atualizados em: ${this.formatDate(record.data_atualizacao)}
                </div>
                <div class="performance-metrics">
                    <div class="metric ${this.getPerformanceClass(record.relatorio_assinaturas)}">
                        <span class="metric-label">Relatório de Assinaturas</span>
                        <span class="metric-value">${record.relatorio_assinaturas.toFixed(1)}%</span>
                    </div>
                    <div class="metric ${this.getPerformanceClass(record.ipm)}">
                        <span class="metric-label">IPM</span>
                        <span class="metric-value">${record.ipm.toFixed(1)}%</span>
                    </div>
                    <div class="metric ${this.getPerformanceClass(record.reunioes_equipe)}">
                        <span class="metric-label">Reuniões de Equipe</span>
                        <span class="metric-value">${record.reunioes_equipe.toFixed(1)}%</span>
                    </div>
                    <div class="metric ${this.getPerformanceClass(record.acoes_comunitarias)}">
                        <span class="metric-label">Ações Comunitárias</span>
                        <span class="metric-value">${record.acoes_comunitarias.toFixed(1)}%</span>
                    </div>
                </div>
            </div>
        `;
    }

    bindCollapseEvents() {
        document.querySelectorAll('.unit-header').forEach(header => {
            header.onclick = (e) => {
                const unitSection = e.currentTarget.closest('.unit-section');
                unitSection.classList.toggle('collapsed');
            };

            header.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const unitSection = e.currentTarget.closest('.unit-section');
                    unitSection.classList.toggle('collapsed');
                }
            });
        });
    }

    renderEmptyState() {
        return `
            <div class="empty-state">
                <h3>Nenhum registro encontrado</h3>
                <p>Adicione novos registros na aba "Inserção de Dados" ou ajuste os filtros de busca.</p>
            </div>
        `;
    }

    // Utility Methods
    getPerformanceClass(percentage) {
        if (percentage >= 90) return 'metric--success';
        if (percentage >= 50) return 'metric--warning';
        return 'metric--error';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }

    formatDateRange(startDate, endDate) {
        return `${this.formatDate(startDate)} - ${this.formatDate(endDate)}`;
    }

    showSuccessMessage(message) {
        const successElement = document.getElementById('successMessage');
        if (successElement) {
            successElement.textContent = message;
            successElement.classList.remove('hidden');
            successElement.classList.add('show');
            
            setTimeout(() => {
                successElement.classList.remove('show');
                successElement.classList.add('hidden');
            }, 3000);
        }
    }
}

// Global functions for onclick handlers
window.editHealthUnit = (index) => window.acsSystem.editHealthUnit(index);
window.deleteHealthUnit = (index) => window.acsSystem.deleteHealthUnit(index);
window.editRecord = (id) => window.acsSystem.editRecord(id);
window.deleteRecord = (id) => window.acsSystem.deleteRecord(id);

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing ACS system...');
    window.acsSystem = new ACSMonitoringSystem();
    window.acsSystem.init();
});