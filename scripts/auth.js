// Authentication functionality
class AuthManager {
  constructor() {
    this.init()
  }

  init() {
    this.setupPasswordToggles()
    this.setupFormValidation()
    this.setupPasswordStrength()
    this.setupCPFMask()
  }

  setupPasswordToggles() {
    const toggleButtons = document.querySelectorAll(".password-toggle")

    toggleButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault()
        const input = button.parentElement.querySelector("input")
        const isPassword = input.type === "password"

        input.type = isPassword ? "text" : "password"

        // Update icon
        const svg = button.querySelector("svg")
        if (isPassword) {
          svg.innerHTML = `
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>
                    `
        } else {
          svg.innerHTML = `
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    `
        }
      })
    })
  }

  setupFormValidation() {
    const loginForm = document.getElementById("loginForm")
    const registerForm = document.getElementById("registerForm")

    if (loginForm) {
      loginForm.addEventListener("submit", (e) => this.handleLogin(e))
    }

    if (registerForm) {
      registerForm.addEventListener("submit", (e) => this.handleRegister(e))
    }
  }

  setupPasswordStrength() {
    const passwordInput = document.getElementById("password")
    const strengthFill = document.getElementById("strengthFill")
    const strengthText = document.getElementById("strengthText")

    if (passwordInput && strengthFill && strengthText) {
      passwordInput.addEventListener("input", (e) => {
        const password = e.target.value
        const strength = this.calculatePasswordStrength(password)

        strengthFill.className = `strength-fill ${strength.level}`
        strengthText.textContent = strength.text
      })
    }
  }

  setupCPFMask() {
    const cpfInput = document.getElementById("cpf")
    if (cpfInput) {
      cpfInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "")
        value = value.replace(/(\d{3})(\d)/, "$1.$2")
        value = value.replace(/(\d{3})(\d)/, "$1.$2")
        value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2")
        e.target.value = value
      })
    }
  }

  calculatePasswordStrength(password) {
    if (password.length === 0) {
      return { level: "", text: "Digite uma senha" }
    }

    let score = 0

    // Length check
    if (password.length >= 8) score += 1
    if (password.length >= 12) score += 1

    // Character variety
    if (/[a-z]/.test(password)) score += 1
    if (/[A-Z]/.test(password)) score += 1
    if (/[0-9]/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password)) score += 1

    if (score <= 2) {
      return { level: "weak", text: "Senha fraca" }
    } else if (score <= 3) {
      return { level: "fair", text: "Senha razoável" }
    } else if (score <= 4) {
      return { level: "good", text: "Senha boa" }
    } else {
      return { level: "strong", text: "Senha forte" }
    }
  }

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  validateCPF(cpf) {
    cpf = cpf.replace(/\D/g, "")

    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
      return false
    }

    let sum = 0
    for (let i = 0; i < 9; i++) {
      sum += Number.parseInt(cpf.charAt(i)) * (10 - i)
    }
    let remainder = (sum * 10) % 11
    if (remainder === 10 || remainder === 11) remainder = 0
    if (remainder !== Number.parseInt(cpf.charAt(9))) return false

    sum = 0
    for (let i = 0; i < 10; i++) {
      sum += Number.parseInt(cpf.charAt(i)) * (11 - i)
    }
    remainder = (sum * 10) % 11
    if (remainder === 10 || remainder === 11) remainder = 0
    if (remainder !== Number.parseInt(cpf.charAt(10))) return false

    return true
  }

  showError(input, message) {
    input.classList.add("error")
    input.classList.remove("success")

    let errorElement = input.parentElement.querySelector(".error-message")
    if (!errorElement) {
      errorElement = document.createElement("div")
      errorElement.className = "error-message"
      input.parentElement.appendChild(errorElement)
    }
    errorElement.textContent = message
  }

  showSuccess(input) {
    input.classList.add("success")
    input.classList.remove("error")

    const errorElement = input.parentElement.querySelector(".error-message")
    if (errorElement) {
      errorElement.remove()
    }
  }

  clearValidation(input) {
    input.classList.remove("error", "success")
    const errorElement = input.parentElement.querySelector(".error-message")
    if (errorElement) {
      errorElement.remove()
    }
  }

  async handleLogin(e) {
    e.preventDefault()

    const form = e.target
    const formData = new FormData(form)
    const email = formData.get("email")
    const password = formData.get("password")

    // Clear previous validations
    const inputs = form.querySelectorAll(".input")
    inputs.forEach((input) => this.clearValidation(input))

    let isValid = true

    // Validate email
    const emailInput = form.querySelector("#email")
    if (!email) {
      this.showError(emailInput, "Email é obrigatório")
      isValid = false
    } else if (!this.validateEmail(email)) {
      this.showError(emailInput, "Email inválido")
      isValid = false
    } else {
      this.showSuccess(emailInput)
    }

    // Validate password
    const passwordInput = form.querySelector("#password")
    if (!password) {
      this.showError(passwordInput, "Senha é obrigatória")
      isValid = false
    } else if (password.length < 6) {
      this.showError(passwordInput, "Senha deve ter pelo menos 6 caracteres")
      isValid = false
    } else {
      this.showSuccess(passwordInput)
    }

    if (!isValid) return

    // Show loading state
    const submitBtn = form.querySelector(".auth-submit")
    const btnText = submitBtn.querySelector(".btn-text")
    const btnLoading = submitBtn.querySelector(".btn-loading")

    btnText.style.display = "none"
    btnLoading.style.display = "flex"
    submitBtn.disabled = true

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Store user session
      localStorage.setItem(
        "userSession",
        JSON.stringify({
          email: email,
          loginTime: new Date().toISOString(),
        }),
      )

      // Redirect to dashboard
      window.location.href = "dashboard.html"
    } catch (error) {
      console.error("Login error:", error)
      alert("Erro ao fazer login. Tente novamente.")
    } finally {
      // Reset button state
      btnText.style.display = "block"
      btnLoading.style.display = "none"
      submitBtn.disabled = false
    }
  }

  async handleRegister(e) {
    e.preventDefault()

    const form = e.target
    const formData = new FormData(form)

    // Clear previous validations
    const inputs = form.querySelectorAll(".input, .select")
    inputs.forEach((input) => this.clearValidation(input))

    let isValid = true

    // Validate all fields
    const firstName = formData.get("firstName")
    const lastName = formData.get("lastName")
    const email = formData.get("email")
    const cpf = formData.get("cpf")
    const role = formData.get("role")
    const password = formData.get("password")
    const confirmPassword = formData.get("confirmPassword")
    const terms = formData.get("terms")

    // First name validation
    const firstNameInput = form.querySelector("#firstName")
    if (!firstName || firstName.length < 2) {
      this.showError(firstNameInput, "Nome deve ter pelo menos 2 caracteres")
      isValid = false
    } else {
      this.showSuccess(firstNameInput)
    }

    // Last name validation
    const lastNameInput = form.querySelector("#lastName")
    if (!lastName || lastName.length < 2) {
      this.showError(lastNameInput, "Sobrenome deve ter pelo menos 2 caracteres")
      isValid = false
    } else {
      this.showSuccess(lastNameInput)
    }

    // Email validation
    const emailInput = form.querySelector("#email")
    if (!email) {
      this.showError(emailInput, "Email é obrigatório")
      isValid = false
    } else if (!this.validateEmail(email)) {
      this.showError(emailInput, "Email inválido")
      isValid = false
    } else {
      this.showSuccess(emailInput)
    }

    // CPF validation
    const cpfInput = form.querySelector("#cpf")
    if (!cpf) {
      this.showError(cpfInput, "CPF é obrigatório")
      isValid = false
    } else if (!this.validateCPF(cpf)) {
      this.showError(cpfInput, "CPF inválido")
      isValid = false
    } else {
      this.showSuccess(cpfInput)
    }

    // Role validation
    const roleInput = form.querySelector("#role")
    if (!role) {
      this.showError(roleInput, "Selecione uma função")
      isValid = false
    } else {
      this.showSuccess(roleInput)
    }

    // Password validation
    const passwordInput = form.querySelector("#password")
    if (!password) {
      this.showError(passwordInput, "Senha é obrigatória")
      isValid = false
    } else if (password.length < 8) {
      this.showError(passwordInput, "Senha deve ter pelo menos 8 caracteres")
      isValid = false
    } else {
      this.showSuccess(passwordInput)
    }

    // Confirm password validation
    const confirmPasswordInput = form.querySelector("#confirmPassword")
    if (!confirmPassword) {
      this.showError(confirmPasswordInput, "Confirmação de senha é obrigatória")
      isValid = false
    } else if (password !== confirmPassword) {
      this.showError(confirmPasswordInput, "Senhas não coincidem")
      isValid = false
    } else {
      this.showSuccess(confirmPasswordInput)
    }

    // Terms validation
    if (!terms) {
      alert("Você deve aceitar os termos de uso para continuar")
      isValid = false
    }

    if (!isValid) return

    // Show loading state
    const submitBtn = form.querySelector(".auth-submit")
    const btnText = submitBtn.querySelector(".btn-text")
    const btnLoading = submitBtn.querySelector(".btn-loading")

    btnText.style.display = "none"
    btnLoading.style.display = "flex"
    submitBtn.disabled = true

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Store user data
      localStorage.setItem(
        "userSession",
        JSON.stringify({
          firstName: firstName,
          lastName: lastName,
          email: email,
          role: role,
          registrationTime: new Date().toISOString(),
        }),
      )

      // Redirect to dashboard
      window.location.href = "dashboard.html"
    } catch (error) {
      console.error("Registration error:", error)
      alert("Erro ao criar conta. Tente novamente.")
    } finally {
      // Reset button state
      btnText.style.display = "block"
      btnLoading.style.display = "none"
      submitBtn.disabled = false
    }
  }
}

// Initialize authentication manager when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new AuthManager()
})
