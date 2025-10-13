import { Component,  OnInit,  OnDestroy } from "@angular/core"
import { CommonModule } from "@angular/common"
import { NavbarComponent } from "../navbar/navbar"

@Component({
  selector: "app-home",
  templateUrl: "./home.html",
  styleUrls: ["./home.css"],
  standalone: true,
  imports: [CommonModule, NavbarComponent],
})
export class HomeComponent implements OnInit, OnDestroy {
  slides = [
    {
      title: "Estilo y Elegancia",
      subtitle: "Transforma tu look con nuestros expertos barberos",
      imageUrl: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=800&fit=crop",
    },
    {
      title: "Cortes Modernos",
      subtitle: "Las últimas tendencias en barbería profesional",
      imageUrl: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=800&fit=crop",
    },
    {
      title: "Experiencia Premium",
      subtitle: "Atención personalizada y resultados excepcionales",
      imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200&h=800&fit=crop",
    },
  ]

  currentSlide = 0
  private intervalId: any

  serviciosDestacados = [
    { nombre: "Corte Clásico", descripcion: "Corte tradicional con tijera y máquina", precio: 5000 },
    { nombre: "Barba Completa", descripcion: "Perfilado y arreglo de barba profesional", precio: 3500 },
    { nombre: "Corte + Barba", descripcion: "Combo completo para un look impecable", precio: 7500 },
  ]

  testimonios = [
    { nombre: "Carlos M.", comentario: "Excelente atención y muy profesionales. Siempre salgo satisfecho.", rating: 5 },
    {
      nombre: "Juan P.",
      comentario: "El mejor lugar para cortarse el pelo. Ambiente agradable y buenos precios.",
      rating: 5,
    },
    { nombre: "Diego R.", comentario: "Muy recomendable, los barberos son expertos en su trabajo.", rating: 5 },
  ]

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.nextSlide()
    }, 5000)
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1
  }

  goToSlide(index: number) {
    this.currentSlide = index
  }

  reservarTurno() {
    console.log("Navegar a reservar turno")
    // Aquí puedes agregar la navegación al calendario cuando configures las rutas
  }

  getStars(rating: number): string[] {
    return Array(rating).fill("★")
  }
}
