import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { RouterModule } from "@angular/router"

interface Appointment {
  id: number
  clientName: string
  clientPhone: string
  service: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  price: number
  duration: number
}

interface DaySchedule {
  date: string
  dayName: string
  appointments: Appointment[]
}

interface Stats {
  todayAppointments: number
  weekAppointments: number
  todayRevenue: number
  completedToday: number
}

@Component({
  selector: "app-barber-dashboard",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: "./barber-dashboard.component.html",
  styleUrls: ["./barber-dashboard.component.css"],
})
export class BarberDashboardComponent implements OnInit {
  barberName = "Carlos Rodríguez"
  activeView: "today" | "week" | "profile" = "today"

  stats: Stats = {
    todayAppointments: 8,
    weekAppointments: 42,
    todayRevenue: 12000,
    completedToday: 5,
  }

  todayAppointments: Appointment[] = [
    {
      id: 1,
      clientName: "Juan Pérez",
      clientPhone: "+54 9 11 1234-5678",
      service: "Corte + Barba",
      date: "2025-10-15",
      time: "10:00",
      status: "confirmed",
      price: 1500,
      duration: 45,
    },
    {
      id: 2,
      clientName: "Pedro López",
      clientPhone: "+54 9 11 2345-6789",
      service: "Corte Clásico",
      date: "2025-10-15",
      time: "11:00",
      status: "pending",
      price: 800,
      duration: 30,
    },
    {
      id: 3,
      clientName: "Miguel Sánchez",
      clientPhone: "+54 9 11 3456-7890",
      service: "Afeitado Premium",
      date: "2025-10-15",
      time: "12:00",
      status: "confirmed",
      price: 1200,
      duration: 30,
    },
    {
      id: 4,
      clientName: "Roberto García",
      clientPhone: "+54 9 11 4567-8901",
      service: "Corte + Barba",
      date: "2025-10-15",
      time: "14:00",
      status: "completed",
      price: 1500,
      duration: 45,
    },
    {
      id: 5,
      clientName: "Luis Martínez",
      clientPhone: "+54 9 11 5678-9012",
      service: "Corte Clásico",
      date: "2025-10-15",
      time: "15:00",
      status: "completed",
      price: 800,
      duration: 30,
    },
  ]

  weekSchedule: DaySchedule[] = [
    {
      date: "2025-10-13",
      dayName: "Lunes",
      appointments: [
        {
          id: 10,
          clientName: "Carlos Ruiz",
          clientPhone: "+54 9 11 6789-0123",
          service: "Corte + Barba",
          date: "2025-10-13",
          time: "10:00",
          status: "completed",
          price: 1500,
          duration: 45,
        },
      ],
    },
    {
      date: "2025-10-14",
      dayName: "Martes",
      appointments: [
        {
          id: 11,
          clientName: "Jorge Díaz",
          clientPhone: "+54 9 11 7890-1234",
          service: "Corte Clásico",
          date: "2025-10-14",
          time: "11:00",
          status: "completed",
          price: 800,
          duration: 30,
        },
      ],
    },
    {
      date: "2025-10-15",
      dayName: "Miércoles",
      appointments: this.todayAppointments,
    },
  ]

  ngOnInit(): void {
    // Cargar datos desde el backend
  }

  setActiveView(view: "today" | "week" | "profile"): void {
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

  updateAppointmentStatus(appointmentId: number, newStatus: "pending" | "confirmed" | "completed" | "cancelled"): void {
    const appointment = this.todayAppointments.find((a) => a.id === appointmentId)
    if (appointment) {
      appointment.status = newStatus
      console.log(`Cita ${appointmentId} actualizada a ${newStatus}`)

      // Actualizar estadísticas
      if (newStatus === "completed") {
        this.stats.completedToday++
      }
    }
  }

  getNextAppointment(): Appointment | null {
    const now = new Date()
    const currentTime = now.getHours() * 60 + now.getMinutes()

    const upcoming = this.todayAppointments
      .filter((apt) => {
        const [hours, minutes] = apt.time.split(":").map(Number)
        const aptTime = hours * 60 + minutes
        return aptTime > currentTime && apt.status !== "completed" && apt.status !== "cancelled"
      })
      .sort((a, b) => {
        const [aHours, aMinutes] = a.time.split(":").map(Number)
        const [bHours, bMinutes] = b.time.split(":").map(Number)
        return aHours * 60 + aMinutes - (bHours * 60 + bMinutes)
      })

    return upcoming[0] || null
  }

  formatPrice(price: number): string {
    return `$${price.toLocaleString("es-AR")}`
  }

  formatDate(date: string): string {
    const d = new Date(date)
    return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  getTimeUntilAppointment(time: string): string {
    const now = new Date()
    const [hours, minutes] = time.split(":").map(Number)
    const appointmentTime = new Date(now)
    appointmentTime.setHours(hours, minutes, 0, 0)

    const diff = appointmentTime.getTime() - now.getTime()
    const minutesUntil = Math.floor(diff / 60000)

    if (minutesUntil < 0) return "En curso"
    if (minutesUntil === 0) return "Ahora"
    if (minutesUntil < 60) return `En ${minutesUntil} min`

    const hoursUntil = Math.floor(minutesUntil / 60)
    return `En ${hoursUntil}h ${minutesUntil % 60}min`
  }

  logout(): void {
    console.log("Cerrando sesión...")
  }
}
