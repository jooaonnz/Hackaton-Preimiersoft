// Dashboard functionality
document.addEventListener("DOMContentLoaded", () => {
  // Sidebar toggle functionality
  const sidebarToggle = document.getElementById("sidebarToggle")
  const sidebar = document.getElementById("sidebar")

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed")
    })
  }

  // Logout button functionality
  const logoutButtons = document.querySelectorAll(".btn-outline")
  const logout = () => {
    // Placeholder for logout functionality
    alert("Logout functionality not implemented")
  }
  logoutButtons.forEach((button) => {
    if (button.textContent.trim() === "Sair") {
      button.addEventListener("click", logout)
    }
  })

  // Animate progress bars on load
  const progressBars = document.querySelectorAll(".progress-fill")
  progressBars.forEach((bar) => {
    const width = bar.style.width
    bar.style.width = "0%"
    setTimeout(() => {
      bar.style.width = width
    }, 500)
  })

  // Animate stat values on load
  const statValues = document.querySelectorAll(".stat-value")
  statValues.forEach((stat) => {
    const finalValue = stat.textContent
    const numericValue = Number.parseInt(finalValue.replace(/[^\d]/g, ""))

    if (!isNaN(numericValue)) {
      animateValue(stat, 0, numericValue, 1000, finalValue)
    }
  })
})

// Animate number values
function animateValue(element, start, end, duration, finalText) {
  const startTime = performance.now()
  const isPercentage = finalText.includes("%")
  const hasComma = finalText.includes(".")

  function updateValue(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    const currentValue = Math.floor(start + (end - start) * progress)

    if (isPercentage) {
      element.textContent = currentValue + "%"
    } else if (hasComma) {
      element.textContent = formatNumber(currentValue)
    } else {
      element.textContent = currentValue.toLocaleString("pt-BR")
    }

    if (progress < 1) {
      requestAnimationFrame(updateValue)
    } else {
      element.textContent = finalText
    }
  }

  requestAnimationFrame(updateValue)
}

// Format number with comma
function formatNumber(number) {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

// Mobile responsiveness
function handleResize() {
  const sidebar = document.getElementById("sidebar")
  if (window.innerWidth <= 768 && sidebar) {
    sidebar.classList.add("collapsed")
  }
}

window.addEventListener("resize", handleResize)
handleResize() // Call on load
