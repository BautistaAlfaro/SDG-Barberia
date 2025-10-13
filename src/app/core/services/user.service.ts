import { Injectable } from "@angular/core"
import {  HttpClient, HttpParams } from "@angular/common/http"
import {  Observable, catchError, of } from "rxjs"

export interface CreateUserDto {
  firstName: string
  lastName: string
  dni: string
  email: string
  password: string
  phone?: string
  userType: "Admin" | "Barbero" | "Cliente"
}

export interface UpdateUserDto {
  firstName?: string
  lastName?: string
  dni?: string
  email?: string
  phone?: string
  userType?: "Admin" | "Barbero" | "Cliente"
  isActive?: boolean
}

export interface UserStats {
  totalUsers: number
  adminCount: number
  barberoCount: number
  clienteCount: number
  activeUsers: number
  newUsersThisMonth: number
}

@Injectable({
  providedIn: "root",
})
export class UserService {
  private readonly baseUrl = "http://localhost:3000/api/users"

  constructor(private http: HttpClient) {}

  getAllUsers(filter: any = {}): Observable<any> {
    let params = new HttpParams()

    if (filter.userType) {
      params = params.set("userType", filter.userType)
    }
    if (filter.isActive !== undefined) {
      params = params.set("isActive", filter.isActive.toString())
    }
    if (filter.search) {
      params = params.set("search", filter.search)
    }
    if (filter.page) {
      params = params.set("page", filter.page.toString())
    }
    if (filter.limit) {
      params = params.set("limit", filter.limit.toString())
    }

    return this.http.get(`${this.baseUrl}`, { params }).pipe(
      catchError((err) => {
        console.error("Error fetching users:", err)
        return of({ data: [], error: "Error al cargar usuarios" })
      }),
    )
  }

  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`).pipe(
      catchError((err) => {
        console.error("Error fetching user:", err)
        return of({ data: null, error: "Error al cargar usuario" })
      }),
    )
  }

  createUser(userData: CreateUserDto): Observable<any> {
    return this.http.post(`${this.baseUrl}`, userData).pipe(
      catchError((err) => {
        console.error("Error creating user:", err)
        return of({ error: err.error?.message || "Error al crear usuario" })
      }),
    )
  }

  updateUser(id: string, userData: UpdateUserDto): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, userData).pipe(
      catchError((err) => {
        console.error("Error updating user:", err)
        return of({ error: err.error?.message || "Error al actualizar usuario" })
      }),
    )
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`).pipe(
      catchError((err) => {
        console.error("Error deleting user:", err)
        return of({ error: err.error?.message || "Error al eliminar usuario" })
      }),
    )
  }

  getBarberos(): Observable<any> {
    return this.getAllUsers({ userType: "Barbero" })
  }

  getClientes(): Observable<any> {
    return this.getAllUsers({ userType: "Cliente" })
  }

  getAdmins(): Observable<any> {
    return this.getAllUsers({ userType: "Admin" })
  }

  getActiveUsers(): Observable<any> {
    return this.getAllUsers({ isActive: true })
  }

  activateUser(id: string): Observable<any> {
    return this.updateUser(id, { isActive: true })
  }

  deactivateUser(id: string): Observable<any> {
    return this.updateUser(id, { isActive: false })
  }

  changeUserType(id: string, newType: "Admin" | "Barbero" | "Cliente"): Observable<any> {
    return this.updateUser(id, { userType: newType })
  }

  getUserStats(): Observable<any> {
    return this.http.get(`${this.baseUrl}/stats`).pipe(
      catchError((err) => {
        console.error("Error fetching user stats:", err)
        return of({
          data: {
            totalUsers: 0,
            adminCount: 0,
            barberoCount: 0,
            clienteCount: 0,
            activeUsers: 0,
            newUsersThisMonth: 0,
          },
          error: "Error al cargar estadísticas",
        })
      }),
    )
  }

  searchUsers(searchTerm: string): Observable<any> {
    return this.getAllUsers({ search: searchTerm })
  }

  updateProfile(id: string, profileData: Partial<UpdateUserDto>): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/profile`, profileData).pipe(
      catchError((err) => {
        console.error("Error updating profile:", err)
        return of({ error: err.error?.message || "Error al actualizar perfil" })
      }),
    )
  }

  changePassword(id: string, passwordData: { currentPassword: string; newPassword: string }): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/change-password`, passwordData).pipe(
      catchError((err) => {
        console.error("Error changing password:", err)
        return of({ error: err.error?.message || "Error al cambiar contraseña" })
      }),
    )
  }
}
