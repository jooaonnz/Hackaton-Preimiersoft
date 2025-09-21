// Pacientes Page JavaScript
const patients = [
    {
        id: 1,
        name: "Maria Silva Santos",
        cpf: "123.456.789-01",
        city: "São Paulo",
        state: "SP",
        currentHospital: "Hospital das Clínicas - SP",
        cid: "J44.1",
        cidDescription: "DPOC com exacerbação aguda",
        status: "internado",
        admissionDate: "2024-01-15",
    },
    {
        id: 2,
        name: "João Carlos Oliveira",
        cpf: "987.654.321-02",
        city: "Rio de Janeiro",
        state: "RJ",
        currentHospital: "Hospital Copa D'Or",
        cid: "I25.9",
        cidDescription: "Doença isquêmica crônica do coração",
        status: "ambulatorio",
        admissionDate: "2024-01-20",
    },
    {
        id: 3,
        name: "Ana Paula Costa",
        cpf: "456.789.123-03",
        city: "Belo Horizonte",
        state: "MG",
        currentHospital: "Hospital Mater Dei",
        cid: "E11.9",
        cidDescription: "Diabetes mellitus tipo 2",
        status: "alta",
        admissionDate: "2024-01-10",
    },
    {
        id: 4,
        name: "Carlos Eduardo Lima",
        cpf: "789.123.456-04",
        city: "São Paulo",
        state: "SP",
        currentHospital: "Hospital Albert Einstein",
        cid: "I10",
        cidDescription: "Hipertensão essencial",
        status: "internado",
        admissionDate: "2024-01-25",
    },
    {
        id: 5,
        name: "Fernanda Rodrigues",
        cpf: "321.654.987-05",
        city: "Salvador",
        state: "BA",
        currentHospital: "Hospital Português",
        cid: "N18.6",
        cidDescription: "Doença renal crônica",
        status: "transferencia",
        admissionDate: "2024-01-18",
    },
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const stateFilter = document.getElementById('stateFilter');
const cidFilter = document.getElementById('cidFilter');
const patientsTableBody = document.getElementById('patientsTableBody');
const patientsCount = document.querySelector('.patients-count');
const totalPatientsEl = document.querySelector('.total-patients');
const internadosEl = document.querySelector('.internados');
const ambulatorioEl = document.querySelector('.ambulatorio');
const altaEl = document.querySelector('.alta');
const transferenciaEl = document.querySelector('.transferencia');

// Utility Functions
function getStatusBadgeClass(status) {
    switch (status) {
        case 'internado':
            return 'badge-red';
        case 'ambulatorio':
            return 'badge-blue';
        case 'alta':
            return 'badge-green';
        case 'transferencia':
            return 'badge-orange';
        default:
            return 'badge-outline';
    }
}

function getStatusLabel(status) {
    switch (status) {
        case 'internado':
            return 'Internado';
        case 'ambulatorio':
            return 'Ambulatório';
        case 'alta':
            return 'Alta';
        case 'transferencia':
            return 'Transferência';
        default:
            return status;
    }
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR');
}

// Filter Functions
function filterPatients() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;
    const selectedState = stateFilter.value;
    const selectedCid = cidFilter.value;

    const filtered = patients.filter(patient => {
        const matchesSearch = patient.name.toLowerCase().includes(searchTerm) ||
            patient.cpf.includes(searchTerm) ||
            patient.currentHospital.toLowerCase().includes(searchTerm);
        const matchesStatus = selectedStatus === 'all' || patient.status === selectedStatus;
        const matchesState = selectedState === 'all' || patient.state === selectedState;
        const matchesCid = selectedCid === 'all' || patient.cid === selectedCid;

        return matchesSearch && matchesStatus && matchesState && matchesCid;
    });

    updateTable(filtered);
    updatePatientsCount(filtered.length);
}

// Update Functions
function updateTable(filteredPatients) {
    patientsTableBody.innerHTML = filteredPatients.map(patient => `
        <tr>
            <td>
                <div class="font-medium">${patient.name}</div>
            </td>
            <td>
                <code class="cpf-code">${patient.cpf}</code>
            </td>
            <td>
                <div class="location-info">
                    <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>${patient.city}, ${patient.state}</span>
                </div>
            </td>
            <td>
                <div class="text-sm">${patient.currentHospital}</div>
            </td>
            <td>
                <div class="cid-info">
                    <span class="cid-code">${patient.cid}</span>
                    <span class="cid-description">${patient.cidDescription}</span>
                </div>
            </td>
            <td>
                <span class="badge ${getStatusBadgeClass(patient.status)}">${getStatusLabel(patient.status)}</span>
            </td>
            <td>
                <span class="text-sm">${formatDate(patient.admissionDate)}</span>
            </td>
            <td>
                <div class="flex gap-2">
                    <button class="btn-action" title="Visualizar">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </button>
                    <button class="btn-action" title="Editar">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button class="btn-action" title="Prontuário">
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function updatePatientsCount(count) {
    patientsCount.textContent = `${count} pacientes encontrados`;
}

function updateStats() {
    const stats = {
        total: patients.length,
        internado: patients.filter(p => p.status === 'internado').length,
        ambulatorio: patients.filter(p => p.status === 'ambulatorio').length,
        alta: patients.filter(p => p.status === 'alta').length,
        transferencia: patients.filter(p => p.status === 'transferencia').length,
    };

    totalPatientsEl.textContent = stats.total;
    internadosEl.textContent = stats.internado;
    ambulatorioEl.textContent = stats.ambulatorio;
    altaEl.textContent = stats.alta;
    transferenciaEl.textContent = stats.transferencia;
}

// Event Listeners
searchInput.addEventListener('input', filterPatients);
statusFilter.addEventListener('change', filterPatients);
stateFilter.addEventListener('change', filterPatients);
cidFilter.addEventListener('change', filterPatients);

// Initialize
function init() {
    updateTable(patients);
    updatePatientsCount(patients.length);
    updateStats();
}

init();