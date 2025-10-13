import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterModule } from "@angular/router"

interface Appointment {
  id: number
  barberName: string
  barberPhoto: string
  service: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  price: number
  duration: number
}

interface Service {
  id: number
  name: string
  description: string
  duration: number
  price: number
}

@Component({
  selector: "app-client-dashboard",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./client-dashboard.component.html",
  styleUrls: ["./client-dashboard.component.css"],
})
export class ClientDashboardComponent implements OnInit {
  clientName = "Juan Pérez"
  activeView: "appointments" | "history" | "profile" = "appointments"

  upcomingAppointments: Appointment[] = [
    {
      id: 1,
      barberName: "Carlos Rodríguez",
      barberPhoto: "/barbero-profesional.jpg",
      service: "Corte + Barba",
      date: "2025-10-20",
      time: "10:00",
      status: "confirmed",
      price: 1500,
      duration: 45,
    },
    {
      id: 2,
      barberName: "Diego Martínez",
      barberPhoto: "/barbero-con-barba.jpg",
      service: "Corte Clásico",
      date: "2025-10-25",
      time: "15:00",
      status: "pending",
      price: 800,
      duration: 30,
    },
  ]

  appointmentHistory: Appointment[] = [
    {
      id: 10,
      barberName: "Carlos Rodríguez",
      barberPhoto: "/barbero-profesional.jpg",
      service: "Corte + Barba",
      date: "2025-10-10",
      time: "10:00",
      status: "completed",
      price: 1500,
      duration: 45,
    },
    {
      id: 11,
      barberName: "Diego Martínez",
      barberPhoto: "/barbero-con-barba.jpg",
      service: "Afeitado Premium",
      date: "2025-09-28",
      time: "14:00",
      status: "completed",
      price: 1200,
      duration: 30,
    },
    {
      id: 12,
      barberName: "Lucas Fernández",
      barberPhoto: "/barbero-joven.jpg",
      service: "Corte Clásico",
      date: "2025-09-15",
      time: "11:00",
      status: "completed",
      price: 800,
      duration: 30,
    },
  ]

  popularServices: Service[] = [
    {
      id: 1,
      name: "Corte Clásico",
      description: "Corte tradicional con tijera y máquina",
      duration: 30,
      price: 800,
    },
    {
      id: 2,
      name: "Corte + Barba",
      description: "Corte completo más arreglo de barba",
      duration: 45,
      price: 1500,
    },
    {
      id: 3,
      name: "Afeitado Premium",
      description: "Afeitado con navaja y toallas calientes",
      duration: 30,
      price: 1200,
    },
  ]

  ngOnInit(): void {
    // Cargar datos desde el backend
  }

  setActiveView(view: "appointments" | "history" | "profile"): void {
    this.activeView = view
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      pending: "status-pending",
      confirmed: "status-confirmed",
      completed: "status-completed",
      cancelled: "status-cancelled",
    }
    return classes[status] || ""
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      pending: "Pendiente",
      confirmed: "Confirmada",
      completed: "Completada",
      cancelled: "Cancelada",
    }
    return labels[status] || status
  }

  cancelAppointment(appointmentId: number): void {
    if (confirm("¿Estás seguro de cancelar esta cita?")) {
      const appointment = this.upcomingAppointments.find((a) => a.id === appointmentId)
      if (appointment) {
        appointment.status = "cancelled"
        console.log(`Cita ${appointmentId} cancelada`)
      }
    }
  }

  rescheduleAppointment(appointmentId: number): void {
    console.log(`Reagendar cita ${appointmentId}`)
    // Abrir modal de calendario para reagendar
  }

  bookService(serviceId: number): void {
    console.log(`Agendar servicio ${serviceId}`)
    // Redirigir al calendario de reservas
  }

  formatPrice(price: number): string {
    return `$${price.toLocaleString("es-AR")}`
  }

  formatDate(date: string): string {
    const d = new Date(date)
    return d.toLocaleDateString("es-AR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  }

  formatShortDate(date: string): string {
    const d = new Date(date)
    return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  getDaysUntilAppointment(date: string): number {
    const now = new Date()
    const appointmentDate = new Date(date)
    const diff = appointmentDate.getTime() - now.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  logout(): void {
    console.log("Cerrando sesión...")
  }
}
