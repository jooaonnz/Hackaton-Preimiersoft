import { Chart } from "@/components/ui/chart"
// Import Page JavaScript
class DocumentImportManager {
  constructor() {
    this.processingQueue = []
    this.logs = []
    this.chart = null
    this.chartData = {
      labels: [],
      datasets: [
        {
          label: "Documentos/min",
          data: [],
          borderColor: "rgb(59, 130, 246)",
          backgroundColor: "rgba(59, 130, 246, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    }

    this.init()
  }

  init() {
    this.setupEventListeners()
    this.initChart()
    this.loadMockData()
    this.startRealTimeUpdates()
  }

  setupEventListeners() {
    // File upload
    const uploadZone = document.getElementById("uploadZone")
    const fileInput = document.getElementById("fileInput")
    const selectFilesBtn = document.getElementById("selectFilesBtn")

    selectFilesBtn.addEventListener("click", () => fileInput.click())
    fileInput.addEventListener("change", (e) => this.handleFileSelect(e.target.files))

    // Drag and drop
    uploadZone.addEventListener("dragover", (e) => {
      e.preventDefault()
      uploadZone.classList.add("dragover")
    })

    uploadZone.addEventListener("dragleave", () => {
      uploadZone.classList.remove("dragover")
    })

    uploadZone.addEventListener("drop", (e) => {
      e.preventDefault()
      uploadZone.classList.remove("dragover")
      this.handleFileSelect(e.dataTransfer.files)
    })

    uploadZone.addEventListener("click", () => fileInput.click())

    // Refresh queue
    document.getElementById("refreshQueue").addEventListener("click", () => {
      this.refreshQueue()
    })

    // Clear logs
    document.getElementById("clearLogs").addEventListener("click", () => {
      this.clearLogs()
    })
  }

  handleFileSelect(files) {
    Array.from(files).forEach((file) => {
      this.addToQueue(file)
    })
  }

  addToQueue(file) {
    const queueItem = {
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: this.getFileType(file.name),
      status: "processing",
      progress: 0,
      timestamp: new Date(),
      retryCount: 0,
    }

    this.processingQueue.push(queueItem)
    this.updateQueueDisplay()
    this.processFile(queueItem)
    this.addLog("info", `Arquivo adicionado à fila: ${file.name}`)
  }

  getFileType(filename) {
    const extension = filename.split(".").pop().toLowerCase()
    const typeMap = {
      xlsx: "excel",
      xls: "excel",
      xml: "xml",
      hl7: "hl7",
      json: "fhir",
    }
    return typeMap[extension] || "unknown"
  }

  async processFile(queueItem) {
    try {
      // Simulate file processing
      for (let progress = 0; progress <= 100; progress += 10) {
        queueItem.progress = progress
        this.updateQueueDisplay()
        await this.sleep(200)
      }

      // Simulate random success/failure
      const success = Math.random() > 0.2 // 80% success rate

      if (success) {
        queueItem.status = "success"
        this.addLog("success", `Arquivo processado com sucesso: ${queueItem.name}`)
      } else {
        queueItem.status = "error"
        this.addLog("error", `Erro ao processar arquivo: ${queueItem.name}`)

        // Auto retry logic
        if (queueItem.retryCount < 3) {
          setTimeout(() => {
            queueItem.retryCount++
            queueItem.status = "retry"
            queueItem.progress = 0
            this.addLog("warning", `Tentativa ${queueItem.retryCount + 1} para: ${queueItem.name}`)
            this.processFile(queueItem)
          }, 2000)
        }
      }

      this.updateQueueDisplay()
      this.updateProcessingCount()
    } catch (error) {
      queueItem.status = "error"
      this.addLog("error", `Erro crítico: ${error.message}`)
      this.updateQueueDisplay()
    }
  }

  updateQueueDisplay() {
    const queueContainer = document.getElementById("processingQueue")
    queueContainer.innerHTML = ""

    this.processingQueue.slice(-10).forEach((item) => {
      const queueElement = this.createQueueElement(item)
      queueContainer.appendChild(queueElement)
    })
  }

  createQueueElement(item) {
    const element = document.createElement("div")
    element.className = "queue-item"

    const iconColors = {
      excel: "#22c55e",
      xml: "#3b82f6",
      hl7: "#a855f7",
      fhir: "#f59e0b",
      unknown: "#6b7280",
    }

    element.innerHTML = `
            <div class="queue-item-info">
                <div class="queue-item-icon" style="background-color: ${iconColors[item.type]}20; color: ${iconColors[item.type]}">
                    ${item.type.toUpperCase().substring(0, 3)}
                </div>
                <div class="queue-item-details">
                    <h4>${item.name}</h4>
                    <p>${this.formatFileSize(item.size)} • ${this.formatTime(item.timestamp)}</p>
                </div>
            </div>
            <div class="queue-item-status">
                <div class="status-badge ${item.status}">
                    ${this.getStatusText(item.status)}
                </div>
                ${
                  item.status === "processing"
                    ? `
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${item.progress}%"></div>
                    </div>
                `
                    : ""
                }
                ${item.retryCount > 0 ? `<span class="text-xs text-muted-foreground">Tentativa ${item.retryCount + 1}</span>` : ""}
            </div>
        `

    return element
  }

  getStatusText(status) {
    const statusMap = {
      processing: "Processando",
      success: "Sucesso",
      error: "Erro",
      retry: "Tentando novamente",
    }
    return statusMap[status] || status
  }

  updateProcessingCount() {
    const processingCount = this.processingQueue.filter(
      (item) => item.status === "processing" || item.status === "retry",
    ).length
    document.getElementById("processingCount").textContent = processingCount
  }

  addLog(level, message) {
    const logEntry = {
      timestamp: new Date(),
      level,
      message,
    }

    this.logs.unshift(logEntry)
    if (this.logs.length > 100) {
      this.logs = this.logs.slice(0, 100)
    }

    this.updateLogsDisplay()
  }

  updateLogsDisplay() {
    const logsContainer = document.getElementById("logsContainer")
    logsContainer.innerHTML = ""

    this.logs.slice(0, 20).forEach((log) => {
      const logElement = document.createElement("div")
      logElement.className = "log-entry"
      logElement.innerHTML = `
                <span class="log-timestamp">${this.formatTime(log.timestamp)}</span>
                <span class="log-level ${log.level}">[${log.level.toUpperCase()}]</span>
                <span class="log-message">${log.message}</span>
            `
      logsContainer.appendChild(logElement)
    })

    logsContainer.scrollTop = 0
  }

  clearLogs() {
    this.logs = []
    this.updateLogsDisplay()
  }

  refreshQueue() {
    this.updateQueueDisplay()
    this.updateProcessingCount()
    this.addLog("info", "Fila de processamento atualizada")
  }

  initChart() {
    const ctx = document.getElementById("ingestionChart").getContext("2d")

    this.chart = new Chart(ctx, {
      type: "line",
      data: this.chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            display: true,
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
            ticks: {
              color: "#9ca3af",
            },
          },
          y: {
            display: true,
            beginAtZero: true,
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
            ticks: {
              color: "#9ca3af",
            },
          },
        },
        elements: {
          point: {
            radius: 3,
            hoverRadius: 6,
          },
        },
      },
    })
  }

  updateChart() {
    const now = new Date()
    const timeLabel = now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })

    // Simulate ingestion rate
    const rate = Math.floor(Math.random() * 50) + 10

    this.chartData.labels.push(timeLabel)
    this.chartData.datasets[0].data.push(rate)

    // Keep only last 10 data points
    if (this.chartData.labels.length > 10) {
      this.chartData.labels.shift()
      this.chartData.datasets[0].data.shift()
    }

    this.chart.update("none")
  }

  startRealTimeUpdates() {
    // Update chart every 30 seconds
    setInterval(() => {
      this.updateChart()
    }, 30000)

    // Update processing count every 5 seconds
    setInterval(() => {
      this.updateProcessingCount()
    }, 5000)

    // Initial chart data
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.updateChart()
      }, i * 1000)
    }
  }

  loadMockData() {
    // Add some mock queue items
    const mockFiles = [
      { name: "pacientes_janeiro.xlsx", size: 2048576, type: "excel" },
      { name: "exames_laboratorio.xml", size: 1024000, type: "xml" },
      { name: "dados_hl7.hl7", size: 512000, type: "hl7" },
    ]

    mockFiles.forEach((file, index) => {
      setTimeout(() => {
        this.addToQueue(file)
      }, index * 1000)
    })
  }

  formatFileSize(bytes) {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  formatTime(date) {
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new DocumentImportManager()
})
