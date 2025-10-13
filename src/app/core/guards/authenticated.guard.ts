import { Injectable } from "@angular/core"
import  { CanActivate, Router } from "@angular/router"
import  { AuthService } from "../services/auth.service"

@Injectable({
  providedIn: "root",
})
export class AuthenticatedGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      // Si ya está autenticado, redirigir según su rol
      this.authService.redirectByRole()
      return false
    }
    return true
  }
}
