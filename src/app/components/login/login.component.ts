import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { Router, RouterModule } from "@angular/router"

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent {
  email = ""
  password = ""
  rememberMe = false
  showPassword = false
  isLoading = false
  errorMessage = ""

  constructor(private router: Router) {}

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword
  }

  onSubmit(): void {
    this.errorMessage = ""

    // Validación básica
    if (!this.email || !this.password) {
      this.errorMessage = "Por favor completa todos los campos"
      return
    }

    if (!this.isValidEmail(this.email)) {
      this.errorMessage = "Por favor ingresa un email válido"
      return
    }

    this.isLoading = true

    // Simulación de login (aquí conectarías con tu backend)
    setTimeout(() => {
      this.isLoading = false

      // Ejemplo: determinar el rol del usuario
      // En producción, esto vendría del backend
      const userRole = this.determineUserRole(this.email)

      // Redirigir según el rol
      switch (userRole) {
        case "admin":
          this.router.navigate(["/admin-dashboard"])
          break
        case "barber":
          this.router.navigate(["/barber-dashboard"])
          break
        case "client":
          this.router.navigate(["/client-dashboard"])
          break
        default:
          this.router.navigate(["/"])
      }
    }, 1500)
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  private determineUserRole(email: string): string {
    // Lógica temporal para determinar el rol
    // En producción, esto vendría del backend
    if (email.includes("admin")) return "admin"
    if (email.includes("barber") || email.includes("barbero")) return "barber"
    return "client"
  }

  loginWithGoogle(): void {
    console.log("Login con Google")
    // Implementar OAuth con Google
  }

  loginWithFacebook(): void {
    console.log("Login con Facebook")
    // Implementar OAuth con Facebook
  }
}
