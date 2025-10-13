import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"

interface Barbero {
  id: number
  nombre: string
  especialidad: string
  imagen: string
}

interface Servicio {
  id: number
  nombre: string
  duracion: number
  precio: number
  descripcion: string
}

interface TimeSlot {
  hora: string
  disponible: boolean
}

@Component({
  selector: "app-calendar",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./calendar.component.html",
  styleUrls: ["./calendar.component.css"],
})
export class CalendarComponent {
  // Estado del flujo de reserva
  pasoActual = 1

  // Datos seleccionados
  fechaSeleccionada: Date | null = null
  horaSeleccionada: string | null = null
  barberoSeleccionado: Barbero | null = null
  servicioSeleccionado: Servicio | null = null

  // Calendario
  mesActual: Date = new Date()
  diasDelMes: (Date | null)[] = []
  nombresMeses: string[] = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ]
  nombresDias: string[] = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

  // Horarios disponibles
  horariosDisponibles: TimeSlot[] = [
    { hora: "09:00", disponible: true },
    { hora: "10:00", disponible: true },
    { hora: "11:00", disponible: false },
    { hora: "12:00", disponible: true },
    { hora: "14:00", disponible: true },
    { hora: "15:00", disponible: true },
    { hora: "16:00", disponible: true },
    { hora: "17:00", disponible: false },
    { hora: "18:00", disponible: true },
    { hora: "19:00", disponible: true },
  ]

  // Barberos disponibles
  barberos: Barbero[] = [
    {
      id: 1,
      nombre: "Carlos Martínez",
      especialidad: "Cortes clásicos y modernos",
      imagen: "/barbero-profesional.jpg",
    },
    {
      id: 2,
      nombre: "Juan Pérez",
      especialidad: "Barbas y afeitados",
      imagen: "/barbero-con-barba.jpg",
    },
    {
      id: 3,
      nombre: "Miguel Rodríguez",
      especialidad: "Diseños y degradados",
      imagen: "/barbero-joven.jpg",
    },
  ]

  // Servicios disponibles
  servicios: Servicio[] = [
    {
      id: 1,
      nombre: "Corte de Cabello",
      duracion: 30,
      precio: 15000,
      descripcion: "Corte personalizado según tu estilo",
    },
    {
      id: 2,
      nombre: "Corte + Barba",
      duracion: 45,
      precio: 22000,
      descripcion: "Corte de cabello y arreglo de barba",
    },
    {
      id: 3,
      nombre: "Afeitado Clásico",
      duracion: 30,
      precio: 12000,
      descripcion: "Afeitado tradicional con toalla caliente",
    },
    {
      id: 4,
      nombre: "Diseño y Degradado",
      duracion: 60,
      precio: 25000,
      descripcion: "Corte con diseños personalizados",
    },
  ]

  constructor() {
    this.generarCalendario()
  }

  // Generar días del mes
  generarCalendario(): void {
    const year = this.mesActual.getFullYear()
    const month = this.mesActual.getMonth()

    const primerDia = new Date(year, month, 1)
    const ultimoDia = new Date(year, month + 1, 0)

    const diasAnteriores = primerDia.getDay()
    const diasDelMes = ultimoDia.getDate()

    this.diasDelMes = []

    // Días vacíos del mes anterior
    for (let i = 0; i < diasAnteriores; i++) {
      this.diasDelMes.push(null)
    }

    // Días del mes actual
    for (let dia = 1; dia <= diasDelMes; dia++) {
      this.diasDelMes.push(new Date(year, month, dia))
    }
  }

  // Navegación del calendario
  mesAnterior(): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() - 1, 1)
    this.generarCalendario()
  }

  mesSiguiente(): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() + 1, 1)
    this.generarCalendario()
  }

  // Verificar si una fecha es hoy
  esHoy(fecha: Date | null): boolean {
    if (!fecha) return false
    const hoy = new Date()
    return fecha.toDateString() === hoy.toDateString()
  }

  // Verificar si una fecha está seleccionada
  estaSeleccionada(fecha: Date | null): boolean {
    if (!fecha || !this.fechaSeleccionada) return false
    return fecha.toDateString() === this.fechaSeleccionada.toDateString()
  }

  // Verificar si una fecha es válida para seleccionar
  esFechaValida(fecha: Date | null): boolean {
    if (!fecha) return false
    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)
    return fecha >= hoy
  }

  // Seleccionar fecha
  seleccionarFecha(fecha: Date | null): void {
    if (fecha && this.esFechaValida(fecha)) {
      this.fechaSeleccionada = fecha
    }
  }

  // Seleccionar hora
  seleccionarHora(slot: TimeSlot): void {
    if (slot.disponible) {
      this.horaSeleccionada = slot.hora
    }
  }

  // Seleccionar barbero
  seleccionarBarbero(barbero: Barbero): void {
    this.barberoSeleccionado = barbero
  }

  // Seleccionar servicio
  seleccionarServicio(servicio: Servicio): void {
    this.servicioSeleccionado = servicio
  }

  // Navegación entre pasos
  siguientePaso(): void {
    if (this.pasoActual < 4) {
      this.pasoActual++
    }
  }

  pasoAnterior(): void {
    if (this.pasoActual > 1) {
      this.pasoActual--
    }
  }

  // Verificar si se puede avanzar al siguiente paso
  puedeAvanzar(): boolean {
    switch (this.pasoActual) {
      case 1:
        return this.fechaSeleccionada !== null
      case 2:
        return this.horaSeleccionada !== null
      case 3:
        return this.barberoSeleccionado !== null
      case 4:
        return this.servicioSeleccionado !== null
      default:
        return false
    }
  }

  // Confirmar reserva
  confirmarReserva(): void {
    if (this.fechaSeleccionada && this.horaSeleccionada && this.barberoSeleccionado && this.servicioSeleccionado) {
      console.log("Reserva confirmada:", {
        fecha: this.fechaSeleccionada,
        hora: this.horaSeleccionada,
        barbero: this.barberoSeleccionado,
        servicio: this.servicioSeleccionado,
      })

      // Aquí puedes agregar la lógica para enviar la reserva al backend
      alert("¡Reserva confirmada exitosamente!")
      this.reiniciarReserva()
    }
  }

  // Reiniciar el proceso de reserva
  reiniciarReserva(): void {
    this.pasoActual = 1
    this.fechaSeleccionada = null
    this.horaSeleccionada = null
    this.barberoSeleccionado = null
    this.servicioSeleccionado = null
  }

  // Formatear fecha
  formatearFecha(fecha: Date): string {
    const opciones: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
    return fecha.toLocaleDateString("es-ES", opciones)
  }

  // Formatear precio
  formatearPrecio(precio: number): string {
    return `$${precio.toLocaleString("es-AR")}`
  }

  // Getter to check if all time slots are occupied
  get todosHorariosOcupados(): boolean {
    return this.horariosDisponibles.every((slot) => !slot.disponible)
  }
}
