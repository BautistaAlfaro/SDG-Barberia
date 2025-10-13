import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { Router, RouterModule } from "@angular/router"

interface PasswordStrength {
  score: number
  label: string
  color: string
}

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./register.component.html",
  styleUrls: ["./register.component.css"],
})
export class RegisterComponent {
  name = ""
  email = ""
  phone = ""
  password = ""
  confirmPassword = ""
  acceptTerms = false
  showPassword = false
  showConfirmPassword = false
  isLoading = false
  errorMessage = ""

  constructor(private router: Router) {}

  get passwordStrength(): PasswordStrength {
    if (!this.password) {
      return { score: 0, label: "", color: "" }
    }

    let score = 0

    // Longitud
    if (this.password.length >= 8) score++
    if (this.password.length >= 12) score++

    // Complejidad
    if (/[a-z]/.test(this.password)) score++
    if (/[A-Z]/.test(this.password)) score++
    if (/[0-9]/.test(this.password)) score++
    if (/[^a-zA-Z0-9]/.test(this.password)) score++

    if (score <= 2) {
      return { score: 1, label: "Débil", color: "#ef4444" }
    } else if (score <= 4) {
      return { score: 2, label: "Media", color: "#f59e0b" }
    } else {
      return { score: 3, label: "Fuerte", color: "#10b981" }
    }
  }

  togglePasswordVisibility(field: "password" | "confirm"): void {
    if (field === "password") {
      this.showPassword = !this.showPassword
    } else {
      this.showConfirmPassword = !this.showConfirmPassword
    }
  }

  onSubmit(): void {
    this.errorMessage = ""

    // Validaciones
    if (!this.name || !this.email || !this.phone || !this.password || !this.confirmPassword) {
      this.errorMessage = "Por favor completa todos los campos"
      return
    }

    if (!this.isValidEmail(this.email)) {
      this.errorMessage = "Por favor ingresa un email válido"
      return
    }

    if (!this.isValidPhone(this.phone)) {
      this.errorMessage = "Por favor ingresa un teléfono válido"
      return
    }

    if (this.password.length < 8) {
      this.errorMessage = "La contraseña debe tener al menos 8 caracteres"
      return
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = "Las contraseñas no coinciden"
      return
    }

    if (!this.acceptTerms) {
      this.errorMessage = "Debes aceptar los términos y condiciones"
      return
    }

    this.isLoading = true

    // Simulación de registro (aquí conectarías con tu backend)
    setTimeout(() => {
      this.isLoading = false
      // Redirigir al login o dashboard
      this.router.navigate(["/login"])
    }, 1500)
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  private isValidPhone(phone: string): boolean {
    const phoneRegex = /^[0-9]{10,}$/
    return phoneRegex.test(phone.replace(/[\s\-$$$$]/g, ""))
  }

  registerWithGoogle(): void {
    console.log("Registro con Google")
    // Implementar OAuth con Google
  }

  registerWithFacebook(): void {
    console.log("Registro con Facebook")
    // Implementar OAuth con Facebook
  }
}
