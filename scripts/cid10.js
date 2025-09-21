// Dados CID
const cidData = [
  {
    code: "J44.1",
    description: "Doença pulmonar obstrutiva crônica com exacerbação aguda",
    category: "Doenças do aparelho respiratório",
    specialty: "Pneumologia",
    totalCases: 3247,
    activePatients: 1856,
    associatedHospitals: 45,
    severity: "alta",
  },
  {
    code: "I25.9",
    description: "Doença isquêmica crônica do coração, não especificada",
    category: "Doenças do aparelho circulatório",
    specialty: "Cardiologia",
    totalCases: 2856,
    activePatients: 1634,
    associatedHospitals: 38,
    severity: "alta",
  },
  {
    code: "E11.9",
    description: "Diabetes mellitus não-insulino-dependente - sem complicações",
    category: "Doenças endócrinas, nutricionais e metabólicas",
    specialty: "Endocrinologia",
    totalCases: 2634,
    activePatients: 1423,
    associatedHospitals: 42,
    severity: "media",
  },
  {
    code: "I10",
    description: "Hipertensão essencial",
    category: "Doenças do aparelho circulatório",
    specialty: "Cardiologia",
    totalCases: 2423,
    activePatients: 1298,
    associatedHospitals: 51,
    severity: "media",
  },
  {
    code: "N18.6",
    description: "Doença renal em estágio final",
    category: "Doenças do aparelho geniturinário",
    specialty: "Nefrologia",
    totalCases: 2187,
    activePatients: 1876,
    associatedHospitals: 28,
    severity: "alta",
  },
  {
    code: "K59.0",
    description: "Constipação",
    category: "Doenças do aparelho digestivo",
    specialty: "Gastroenterologia",
    totalCases: 1934,
    activePatients: 856,
    associatedHospitals: 35,
    severity: "baixa",
  },
  {
    code: "M79.3",
    description: "Paniculite, não especificada",
    category: "Doenças do sistema osteomuscular",
    specialty: "Reumatologia",
    totalCases: 1756,
    activePatients: 723,
    associatedHospitals: 22,
    severity: "baixa",
  },
  {
    code: "F32.9",
    description: "Episódio depressivo não especificado",
    category: "Transtornos mentais e comportamentais",
    specialty: "Psiquiatria",
    totalCases: 1645,
    activePatients: 1234,
    associatedHospitals: 18,
    severity: "media",
  },
];

// Categorias e especialidades
const categories = [
  "Todas as categorias",
  "Doenças do aparelho respiratório",
  "Doenças do aparelho circulatório",
  "Doenças endócrinas, nutricionais e metabólicas",
  "Doenças do aparelho geniturinário",
  "Doenças do aparelho digestivo",
  "Doenças do sistema osteomuscular",
  "Transtornos mentais e comportamentais",
];

const specialties = [
  "Todas as especialidades",
  "Pneumologia",
  "Cardiologia",
  "Endocrinologia",
  "Nefrologia",
  "Gastroenterologia",
  "Reumatologia",
  "Psiquiatria",
];

// Elementos DOM
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const specialtyFilter = document.getElementById("specialtyFilter");
const severityFilter = document.getElementById("severityFilter");
const cidTableBody = document.getElementById("cidTableBody");

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  // Preencher dropdowns
  populateDropdowns();

  // Atualizar estatísticas
  updateStats();

  // Carregar tabela inicial
  updateTable();

  // Adicionar event listeners
  setupEventListeners();
});

// Funções de utilidade
function populateDropdowns() {
  // Preencher categorias
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  // Preencher especialidades
  specialties.forEach((specialty) => {
    const option = document.createElement("option");
    option.value = specialty;
    option.textContent = specialty;
    specialtyFilter.appendChild(option);
  });
}

function updateStats() {
  // Atualizar contadores
  document.querySelector(".cids-count").textContent = cidData.length;

  const totalCases = cidData.reduce((acc, cid) => acc + cid.totalCases, 0);
  document.querySelector(".total-cases").textContent =
    totalCases.toLocaleString();

  const totalActivePatients = cidData.reduce(
    (acc, cid) => acc + cid.activePatients,
    0
  );
  document.querySelector(".active-patients").textContent =
    totalActivePatients.toLocaleString();

  document.querySelector(".specialties-count").textContent =
    specialties.length - 1;
}

function getSeverityColor(severity) {
  switch (severity) {
    case "alta":
      return "badge-destructive";
    case "media":
      return "badge-default";
    case "baixa":
      return "badge-secondary";
    default:
      return "badge-secondary";
  }
}

function getSeverityLabel(severity) {
  switch (severity) {
    case "alta":
      return "Alta";
    case "media":
      return "Média";
    case "baixa":
      return "Baixa";
    default:
      return severity;
  }
}

function setupEventListeners() {
  // Filtros
  searchInput.addEventListener("input", updateTable);
  categoryFilter.addEventListener("change", updateTable);
  specialtyFilter.addEventListener("change", updateTable);
  severityFilter.addEventListener("change", updateTable);
}

function updateTable() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedSpecialty = specialtyFilter.value;
  const selectedSeverity = severityFilter.value;

  const filteredCids = cidData.filter((cid) => {
    const matchesSearch =
      cid.code.toLowerCase().includes(searchTerm) ||
      cid.description.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selectedCategory === "Todas as categorias" ||
      cid.category === selectedCategory;
    const matchesSpecialty =
      selectedSpecialty === "Todas as especialidades" ||
      cid.specialty === selectedSpecialty;
    const matchesSeverity =
      selectedSeverity === "all" || cid.severity === selectedSeverity;

    return (
      matchesSearch && matchesCategory && matchesSpecialty && matchesSeverity
    );
  });

  // Atualizar contador de resultados
  document.querySelector(
    ".cids-found"
  ).textContent = `${filteredCids.length} classificações encontradas`;

  // Limpar tabela
  cidTableBody.innerHTML = "";

  // Preencher tabela com resultados filtrados
  filteredCids.forEach((cid) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td><code class="code">${cid.code}</code></td>
            <td>
                <div class="max-w-xs">
                    <p class="text-sm font-medium truncate" title="${
                      cid.description
                    }">
                        ${cid.description}
                    </p>
                </div>
            </td>
            <td>
                <span class="badge badge-outline">
                    ${cid.category.split(" ")[2] || cid.category.split(" ")[0]}
                </span>
            </td>
            <td><span class="text-sm">${cid.specialty}</span></td>
            <td><span class="font-medium">${cid.totalCases.toLocaleString()}</span></td>
            <td><span class="font-medium">${cid.activePatients.toLocaleString()}</span></td>
            <td><span class="text-sm">${cid.associatedHospitals}</span></td>
            <td>
                <span class="badge ${getSeverityColor(cid.severity)}">
                    ${getSeverityLabel(cid.severity)}
                </span>
            </td>
            <td>
                <div class="flex items-center gap-2">
                    <button class="btn-action" title="Visualizar">
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </button>
                    <button class="btn-action" title="Editar">
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                </div>
            </td>
        `;
    cidTableBody.appendChild(row);
  });
}
