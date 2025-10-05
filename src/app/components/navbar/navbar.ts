import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule } from "@angular/router"

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./navbar.html",
  styleUrl: "./navbar.css",
})
export class NavbarComponent {
  isMenuOpen = false
  showUserDropdown = false

  toggleUserDropdown(): void {
    this.showUserDropdown = !this.showUserDropdown
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen
    if (!this.isMenuOpen) {
      this.showUserDropdown = false
    }
  }

  closeMenu(): void {
    this.isMenuOpen = false
  }
}
