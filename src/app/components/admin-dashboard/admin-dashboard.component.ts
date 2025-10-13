import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterModule } from "@angular/router"

interface Appointment {
  id: number
  clientName: string
  barberName: string
  service: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  price: number
}

interface Barber {
  id: number
  name: string
  email: string
  phone: string
  specialty: string
  status: "T" | "inactive"
  appointmentsToday: number
}

interface Client {
  id: number
  name: string
  email: string
  phone: string
  totalAppointments: number
  lastVisit: string
}

interface Service {
  id: number
  name: string
  duration: number
  price: number
  description: string
}

interface Stats {
  totalAppointments: number
  todayAppointments: number
  totalRevenue: number
  activeBarbers: number
}

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./admin-dashboard.component.html",
  styleUrls: ["./admin-dashboard.component.css"],
})
export class AdminDashboardComponent implements OnInit {
  activeTab: "overview" | "appointments" | "barbers" | "clients" | "services" = "overview"

  stats: Stats = {
    totalAppointments: 156,
    todayAppointments: 12,
    totalRevenue: 45600,
    activeBarbers: 5,
  }

  appointments: Appointment[] = [
    {
      id: 1,
      clientName: "Juan Pérez",
      barberName: "Carlos Rodríguez",
      service: "Corte + Barba",
      date: "2025-10-15",
      time: "10:00",
      status: "confirmed",
      price: 1500,
    },
    {
      id: 2,
      clientName: "María García",
      barberName: "Diego Martínez",
      service: "Corte Clásico",
      date: "2025-10-15",
      time: "11:00",
      status: "pending",
      price: 800,
    },
    {
      id: 3,
      clientName: "Pedro López",
      barberName: "Carlos Rodríguez",
      service: "Afeitado Premium",
      date: "2025-10-15",
      time: "14:00",
      status: "completed",
      price: 1200,
    },
  ]

  barbers: Barber[] = [
    {
      id: 1,
      name: "Carlos Rodríguez",
      email: "carlos@bellahair.com",
      phone: "+54 9 11 1234-5678",
      specialty: "Cortes modernos y barba",
      status: "inactive",
      appointmentsToday: 8,
    },
    {
      id: 2,
      name: "Diego Martínez",
      email: "diego@bellahair.com",
      phone: "+54 9 11 2345-6789",
      specialty: "Cortes clásicos",
      status: "inactive",
      appointmentsToday: 6,
    },
    {
      id: 3,
      name: "Lucas Fernández",
      email: "lucas@bellahair.com",
      phone: "+54 9 11 3456-7890",
      specialty: "Diseño y color",
      status: "inactive",
      appointmentsToday: 0,
    },
  ]

  clients: Client[] = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan@email.com",
      phone: "+54 9 11 4567-8901",
      totalAppointments: 15,
      lastVisit: "2025-10-10",
    },
    {
      id: 2,
      name: "María García",
      email: "maria@email.com",
      phone: "+54 9 11 5678-9012",
      totalAppointments: 8,
      lastVisit: "2025-10-08",
    },
  ]

  services: Service[] = [
    {
      id: 1,
      name: "Corte Clásico",
      duration: 30,
      price: 800,
      description: "Corte tradicional con tijera y máquina",
    },
    {
      id: 2,
      name: "Corte + Barba",
      duration: 45,
      price: 1500,
      description: "Corte completo más arreglo de barba",
    },
    {
      id: 3,
      name: "Afeitado Premium",
      duration: 30,
      price: 1200,
      description: "Afeitado con navaja y toallas calientes",
    },
  ]

  ngOnInit(): void {
    // Cargar datos desde el backend
  }

  setActiveTab(tab: "overview" | "appointments" | "barbers" | "clients" | "services"): void {
    this.activeTab = tab
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      pending: "status-pending",
      confirmed: "status-confirmed",
      completed: "status-completed",
      cancelled: "status-cancelled",
      active: "status-active",
      inactive: "status-inactive",
    }
    return classes[status] || ""
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      pending: "Pendiente",
      confirmed: "Confirmada",
      completed: "Completada",
      cancelled: "Cancelada",
      active: "Activo",
      inactive: "Inactivo",
    }
    return labels[status] || status
  }

  updateAppointmentStatus(appointmentId: number, newStatus: "pending" | "confirmed" | "completed" | "cancelled"): void {
    const appointment = this.appointments.find((a) => a.id === appointmentId)
    if (appointment) {
      appointment.status = newStatus
      console.log(`Cita ${appointmentId} actualizada a ${newStatus}`)
    }
  }

  deleteAppointment(appointmentId: number): void {
    if (confirm("¿Estás seguro de eliminar esta cita?")) {
      this.appointments = this.appointments.filter((a) => a.id !== appointmentId)
      console.log(`Cita ${appointmentId} eliminada`)
    }
  }

  toggleBarberStatus(barberId: number): void {
    const barber = this.barbers.find((b) => b.id === barberId)
    if (barber) {
      barber.status = barber.status === "T" ? "inactive" : "T"
      console.log(`Barbero ${barberId} ${barber.status}`)
    }
  }

  deleteBarber(barberId: number): void {
    if (confirm("¿Estás seguro de eliminar este barbero?")) {
      this.barbers = this.barbers.filter((b) => b.id !== barberId)
      console.log(`Barbero ${barberId} eliminado`)
    }
  }

  deleteClient(clientId: number): void {
    if (confirm("¿Estás seguro de eliminar este cliente?")) {
      this.clients = this.clients.filter((c) => c.id !== clientId)
      console.log(`Cliente ${clientId} eliminado`)
    }
  }

  deleteService(serviceId: number): void {
    if (confirm("¿Estás seguro de eliminar este servicio?")) {
      this.services = this.services.filter((s) => s.id !== serviceId)
      console.log(`Servicio ${serviceId} eliminado`)
    }
  }

  formatPrice(price: number): string {
    return `$${price.toLocaleString("es-AR")}`
  }

  formatDate(date: string): string {
    const d = new Date(date)
    return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  logout(): void {
    // Implementar logout
    console.log("Cerrando sesión...")
  }
}
