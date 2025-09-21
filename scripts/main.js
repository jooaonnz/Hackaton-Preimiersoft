// Login functionality
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm")

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const email = document.getElementById("email").value
      const password = document.getElementById("password").value
      const userType = document.getElementById("userType").value

      if (email && password && userType) {
        // Store user data in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify({
            email: email,
            userType: userType,
            loginTime: new Date().toISOString(),
          }),
        )

        // Redirect to dashboard
        window.location.href = "dashboard.html"
      } else {
        alert("Por favor, preencha todos os campos.")
      }
    })
  }

  // Check if user is logged in on protected pages
  if (window.location.pathname !== "/index.html" && window.location.pathname !== "/") {
    const user = localStorage.getItem("user")
    if (!user) {
      window.location.href = "index.html"
    }
  }
})

// Utility functions
function formatNumber(num) {
  return new Intl.NumberFormat("pt-BR").format(num)
}

function formatDate(date) {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(date))
}

// Logout functionality
function logout() {
  localStorage.removeItem("user")
  window.location.href = "index.html"
}
