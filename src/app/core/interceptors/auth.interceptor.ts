import  { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from "@angular/common/http"
import { inject } from "@angular/core"
import { catchError, throwError } from "rxjs"
import { AuthService } from "../services/auth.service"
import { Router } from "@angular/router"

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const authService = inject(AuthService)
  const router = inject(Router)

  if (isPublicEndpoint(req.url, req.method)) {
    return next(req).pipe(
      catchError((error: HttpErrorResponse) => {
        return throwError(() => error)
      }),
    )
  }

  const token = authService.getToken()

  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    })

    return next(clonedReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          authService.logout()
        }
        return throwError(() => error)
      }),
    )
  } else {
    router.navigate(["/login"])
    return throwError(() => new Error("No authentication token available"))
  }
}

function isPublicEndpoint(url: string, method: string): boolean {
  const publicEndpoints = [
    { pattern: "/api/auth/login", methods: ["POST"] },
    { pattern: "/api/auth/register", methods: ["POST"] },
    { pattern: "/api/servicios", methods: ["GET"] },
    { pattern: "/api/barberos", methods: ["GET"] },
    { pattern: "/api/horarios", methods: ["GET"] },
  ]

  return publicEndpoints.some((endpoint) => {
    const urlMatches = url.includes(endpoint.pattern)
    const methodMatches = endpoint.methods.includes(method.toUpperCase())
    return urlMatches && methodMatches
  })
}
