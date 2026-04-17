import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ================= LOGIN =================
  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  }

  // ================= REGISTER =================
  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }

  // ================= GUARDAR TOKEN =================
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // ================= OBTENER TOKEN =================
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ================= GUARDAR USER =================
  saveUser(user: any): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // ================= OBTENER USER =================
  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // ================= OBTENER ROL =================
  getRol(): string | null {
    const user = this.getUser();
    return user?.role || null;
  }

  // ================= CHECK LOGIN =================
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // ================= LOGOUT =================
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // ================= HEADERS PARA PETICIONES =================
  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();

    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : ''
    });
  }
}