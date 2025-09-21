// Dashboard data and state management
const stateData = {
  AC: { name: "Acre", patients: 12847, hospitals: 45, doctors: 234, occupancy: 67 },
  AL: { name: "Alagoas", patients: 28456, hospitals: 89, doctors: 567, occupancy: 78 },
  AP: { name: "Amapá", patients: 8934, hospitals: 23, doctors: 145, occupancy: 56 },
  AM: { name: "Amazonas", patients: 45678, hospitals: 156, doctors: 789, occupancy: 82 },
  BA: { name: "Bahia", patients: 89234, hospitals: 234, doctors: 1234, occupancy: 85 },
  CE: { name: "Ceará", patients: 67890, hospitals: 178, doctors: 890, occupancy: 79 },
  DF: { name: "Distrito Federal", patients: 34567, hospitals: 67, doctors: 456, occupancy: 88 },
  ES: { name: "Espírito Santo", patients: 45123, hospitals: 89, doctors: 567, occupancy: 76 },
  GO: { name: "Goiás", patients: 56789, hospitals: 134, doctors: 678, occupancy: 81 },
  MA: { name: "Maranhão", patients: 43210, hospitals: 123, doctors: 543, occupancy: 73 },
  MT: { name: "Mato Grosso", patients: 38765, hospitals: 98, doctors: 432, occupancy: 69 },
  MS: { name: "Mato Grosso do Sul", patients: 29876, hospitals: 76, doctors: 345, occupancy: 71 },
  MG: { name: "Minas Gerais", patients: 123456, hospitals: 345, doctors: 1567, occupancy: 83 },
  PA: { name: "Pará", patients: 67543, hospitals: 167, doctors: 789, occupancy: 77 },
  PB: { name: "Paraíba", patients: 32109, hospitals: 87, doctors: 432, occupancy: 74 },
  PR: { name: "Paraná", patients: 87654, hospitals: 198, doctors: 987, occupancy: 80 },
  PE: { name: "Pernambuco", patients: 76543, hospitals: 189, doctors: 876, occupancy: 84 },
  PI: { name: "Piauí", patients: 23456, hospitals: 67, doctors: 234, occupancy: 68 },
  RJ: { name: "Rio de Janeiro", patients: 98765, hospitals: 234, doctors: 1234, occupancy: 89 },
  RN: { name: "Rio Grande do Norte", patients: 34567, hospitals: 78, doctors: 345, occupancy: 75 },
  RS: { name: "Rio Grande do Sul", patients: 87654, hospitals: 234, doctors: 1098, occupancy: 82 },
  RO: { name: "Rondônia", patients: 18765, hospitals: 45, doctors: 187, occupancy: 65 },
  RR: { name: "Roraima", patients: 6789, hospitals: 18, doctors: 89, occupancy: 58 },
  SC: { name: "Santa Catarina", patients: 65432, hospitals: 145, doctors: 654, occupancy: 78 },
  SP: { name: "São Paulo", patients: 234567, hospitals: 567, doctors: 2345, occupancy: 91 },
  SE: { name: "Sergipe", patients: 21098, hospitals: 56, doctors: 210, occupancy: 72 },
  TO: { name: "Tocantins", patients: 16543, hospitals: 43, doctors: 165, occupancy: 63 },
}

let currentMetric = "patients"
let isDarkMode = false

// Initialize dashboard
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Dashboard initializing...")
  initializeMap()
  setupEventListeners()
  updateMapColors()
  console.log("[v0] Dashboard initialized successfully")
})

// Initialize map functionality
function initializeMap() {
  // Initialize brazil-map
  const mapContainer = document.getElementById("brazilMap")
  
  if (typeof BrazilMap !== 'undefined') {
    try {
      // Create the map instance
      const brazilMap = new BrazilMap(mapContainer)

      // Wait for map to be rendered
      setTimeout(() => {
        const states = document.querySelectorAll("#brazilMap path")

        states.forEach((state) => {
          // Add hover effects
          state.addEventListener("mouseenter", function (e) {
            showTooltip(e, this.id)
            this.style.opacity = "0.8"
            this.style.transform = "scale(1.05)"
            this.style.transformOrigin = "center"
          })

          state.addEventListener("mouseleave", function () {
            hideTooltip()
            this.style.opacity = "1"
            this.style.transform = "scale(1)"
          })

          // Add click functionality
          state.addEventListener("click", function () {
            selectState(this.id)
          })
        })

        // Update colors after map is loaded
        updateMapColors()
      }, 500)
    } catch (error) {
      console.error("Error initializing BrazilMap:", error)
      // Fallback to manual SVG if library fails
      createFallbackMap()
    }
  } else {
    console.error("BrazilMap library not loaded")
    // Fallback to manual SVG
    createFallbackMap()
  }
}

// Fallback function to create a simple SVG map
function createFallbackMap() {
  const mapContainer = document.getElementById("brazilMap")
  mapContainer.innerHTML = `
    <svg id="brazilMapSVG" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
      <!-- Acre -->
      <path id="AC" d="M120,280 L160,280 L160,320 L120,320 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Alagoas -->
      <path id="AL" d="M580,380 L600,380 L600,400 L580,400 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Amapá -->
      <path id="AP" d="M320,120 L360,120 L360,160 L320,160 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Amazonas -->
      <path id="AM" d="M80,180 L280,180 L280,280 L80,280 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Bahia -->
      <path id="BA" d="M480,320 L580,320 L580,420 L480,420 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Ceará -->
      <path id="CE" d="M520,260 L580,260 L580,300 L520,300 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Distrito Federal -->
      <path id="DF" d="M460,360 L470,360 L470,370 L460,370 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Espírito Santo -->
      <path id="ES" d="M540,400 L560,400 L560,420 L540,420 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Goiás -->
      <path id="GO" d="M420,340 L480,340 L480,400 L420,400 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Maranhão -->
      <path id="MA" d="M440,240 L520,240 L520,300 L440,300 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Mato Grosso -->
      <path id="MT" d="M340,320 L420,320 L420,380 L340,380 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Mato Grosso do Sul -->
      <path id="MS" d="M360,380 L420,380 L420,440 L360,440 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Minas Gerais -->
      <path id="MG" d="M460,400 L540,400 L540,480 L460,480 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Pará -->
      <path id="PA" d="M280,180 L440,180 L440,280 L280,280 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Paraíba -->
      <path id="PB" d="M580,280 L600,280 L600,300 L580,300 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Paraná -->
      <path id="PR" d="M420,480 L480,480 L480,520 L420,520 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Pernambuco -->
      <path id="PE" d="M540,300 L600,300 L600,340 L540,340 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Piauí -->
      <path id="PI" d="M480,260 L520,260 L520,320 L480,320 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Rio de Janeiro -->
      <path id="RJ" d="M520,440 L560,440 L560,480 L520,480 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Rio Grande do Norte -->
      <path id="RN" d="M580,260 L600,260 L600,280 L580,280 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Rio Grande do Sul -->
      <path id="RS" d="M400,520 L460,520 L460,560 L400,560 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Rondônia -->
      <path id="RO" d="M280,280 L340,280 L340,320 L280,320 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Roraima -->
      <path id="RR" d="M240,120 L320,120 L320,180 L240,180 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Santa Catarina -->
      <path id="SC" d="M440,520 L500,520 L500,540 L440,540 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- São Paulo -->
      <path id="SP" d="M480,440 L540,440 L540,500 L480,500 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Sergipe -->
      <path id="SE" d="M580,340 L600,340 L600,360 L580,360 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
      <!-- Tocantins -->
      <path id="TO" d="M420,280 L480,280 L480,340 L420,340 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="1" />
    </svg>
  `
  
  // Add event listeners to fallback map
  setTimeout(() => {
    const states = document.querySelectorAll("#brazilMapSVG path")
    states.forEach((state) => {
      state.addEventListener("mouseenter", function (e) {
        showTooltip(e, this.id)
        this.style.opacity = "0.8"
        this.style.transform = "scale(1.05)"
        this.style.transformOrigin = "center"
      })

      state.addEventListener("mouseleave", function () {
        hideTooltip()
        this.style.opacity = "1"
        this.style.transform = "scale(1)"
      })

      state.addEventListener("click", function () {
        selectState(this.id)
      })
    })
    updateMapColors()
  }, 100)
}

// Setup event listeners
function setupEventListeners() {
  // Metric selector
  const metricSelect = document.getElementById("mapMetric")
  if (metricSelect) {
    metricSelect.addEventListener("change", function () {
      currentMetric = this.value
      updateMapColors()
    })
  }

  // State search
  const searchInput = document.getElementById("stateSearch")
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchStates(this.value)
    })
  }

  // Theme toggle
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme)
  }
}

// Show tooltip
function showTooltip(event, stateId) {
  const tooltip = document.getElementById("tooltip")
  const data = stateData[stateId]

  if (!data || !tooltip) return

  const metricValue = data[currentMetric]
  const metricLabel = getMetricLabel(currentMetric)

  tooltip.innerHTML = `
        <div class="tooltip-header">
            <strong>${data.name}</strong>
        </div>
        <div class="tooltip-content">
            <div class="tooltip-metric">
                <span class="tooltip-label">${metricLabel}:</span>
                <span class="tooltip-value">${formatValue(metricValue, currentMetric)}</span>
            </div>
            <div class="tooltip-stats">
                <div>Pacientes: ${data.patients.toLocaleString()}</div>
                <div>Hospitais: ${data.hospitals}</div>
                <div>Médicos: ${data.doctors}</div>
                <div>Ocupação: ${data.occupancy}%</div>
            </div>
        </div>
    `

  tooltip.style.display = "block"
  tooltip.style.left = event.pageX + 10 + "px"
  tooltip.style.top = event.pageY - 10 + "px"
}

// Hide tooltip
function hideTooltip() {
  const tooltip = document.getElementById("tooltip")
  if (tooltip) {
    tooltip.style.display = "none"
  }
}

// Select state and show details
function selectState(stateId) {
  const data = stateData[stateId]
  const stateInfo = document.getElementById("stateInfo")

  if (!data || !stateInfo) return

  // Highlight selected state
  document.querySelectorAll("#brazilMap path, #brazilMapSVG path").forEach((path) => {
    path.classList.remove("selected")
  })
  document.getElementById(stateId).classList.add("selected")

  // Update state info panel
  stateInfo.innerHTML = `
        <div class="state-details">
            <h4>${data.name}</h4>
            <div class="state-stats">
                <div class="state-stat">
                    <span class="stat-label">Pacientes Ativos</span>
                    <span class="stat-value">${data.patients.toLocaleString()}</span>
                </div>
                <div class="state-stat">
                    <span class="stat-label">Hospitais</span>
                    <span class="stat-value">${data.hospitals}</span>
                </div>
                <div class="state-stat">
                    <span class="stat-label">Médicos</span>
                    <span class="stat-value">${data.doctors}</span>
                </div>
                <div class="state-stat">
                    <span class="stat-label">Taxa de Ocupação</span>
                    <span class="stat-value">${data.occupancy}%</span>
                </div>
            </div>
            <div class="state-actions">
                <button class="btn btn-primary">Ver Detalhes</button>
                <button class="btn btn-outline">Gerar Relatório</button>
            </div>
        </div>
    `
}

// Update map colors based on current metric
function updateMapColors() {
  // Wait a bit for the map to be fully rendered
  setTimeout(() => {
    // Try both selectors - brazil-map library and fallback SVG
    const states = document.querySelectorAll("#brazilMap path, #brazilMapSVG path")
    const values = Object.values(stateData).map((state) => state[currentMetric])
    const min = Math.min(...values)
    const max = Math.max(...values)

    states.forEach((state) => {
      const data = stateData[state.id]
      if (data) {
        const value = data[currentMetric]
        const intensity = (value - min) / (max - min)
        const color = getColorForIntensity(intensity)
        state.setAttribute("fill", color)
      }
    })
  }, 200)
}

// Get color based on intensity
function getColorForIntensity(intensity) {
  const colors = [
    "#e0e7ff", // lightest
    "#c7d2fe",
    "#a5b4fc",
    "#818cf8",
    "#6366f1",
    "#4f46e5", // darkest
  ]

  const index = Math.floor(intensity * (colors.length - 1))
  return colors[index]
}

// Search states
function searchStates(query) {
  // Wait a bit for the map to be fully rendered
  setTimeout(() => {
    // Try both selectors - brazil-map library and fallback SVG
    const states = document.querySelectorAll("#brazilMap path, #brazilMapSVG path")

    states.forEach((state) => {
      const data = stateData[state.id]
      if (data) {
        const matches = data.name.toLowerCase().includes(query.toLowerCase())
        state.style.opacity = matches || query === "" ? "1" : "0.3"
      }
    })
  }, 100)
}

// Toggle theme
function toggleTheme() {
  isDarkMode = !isDarkMode
  document.body.classList.toggle("dark-mode", isDarkMode)

  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    themeToggle.textContent = isDarkMode ? "☀️" : "🌙"
  }

  updateMapColors()
}

// Helper functions
function getMetricLabel(metric) {
  const labels = {
    patients: "Pacientes",
    hospitals: "Hospitais",
    doctors: "Médicos",
    occupancy: "Taxa de Ocupação",
  }
  return labels[metric] || metric
}

function formatValue(value, metric) {
  if (metric === "occupancy") {
    return value + "%"
  }
  return value.toLocaleString()
}

// Simulate real-time updates
setInterval(() => {
  // Update random state data
  const stateIds = Object.keys(stateData)
  const randomState = stateIds[Math.floor(Math.random() * stateIds.length)]
  const data = stateData[randomState]

  // Small random changes
  data.patients += Math.floor(Math.random() * 10) - 5
  data.occupancy += Math.floor(Math.random() * 4) - 2
  data.occupancy = Math.max(0, Math.min(100, data.occupancy))

  updateMapColors()
}, 30000) // Update every 30 seconds
