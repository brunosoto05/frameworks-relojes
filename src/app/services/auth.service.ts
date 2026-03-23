import { Injectable, signal } from '@angular/core';

export interface User {
  username: string;
  email: string;
}

export interface StoredUser {
  username: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Signal reactivo para el usuario actual
  currentUser = signal<User | null>(null);

  constructor() {
    // Restaurar sesión desde localStorage
    const saved = localStorage.getItem('tv_session');
    if (saved) {
      this.currentUser.set(JSON.parse(saved));
    }
  }

  register(username: string, email: string, password: string): { success: boolean; message: string } {
    const users = this.getStoredUsers();

    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Este correo ya está registrado.' };
    }
    if (users.find(u => u.username === username)) {
      return { success: false, message: 'Este nombre de usuario ya existe.' };
    }

    const newUser: StoredUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem('tv_users', JSON.stringify(users));

    const sessionUser: User = { username, email };
    this.currentUser.set(sessionUser);
    localStorage.setItem('tv_session', JSON.stringify(sessionUser));

    return { success: true, message: '¡Registro exitoso!' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users = this.getStoredUsers();
    const found = users.find(u => u.email === email && u.password === password);

    if (!found) {
      return { success: false, message: 'Credenciales incorrectas.' };
    }

    const sessionUser: User = { username: found.username, email: found.email };
    this.currentUser.set(sessionUser);
    localStorage.setItem('tv_session', JSON.stringify(sessionUser));

    return { success: true, message: '¡Bienvenido!' };
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('tv_session');
  }

  isAuthenticated(): boolean {
    return this.currentUser() !== null;
  }

  private getStoredUsers(): StoredUser[] {
    const raw = localStorage.getItem('tv_users');
    return raw ? JSON.parse(raw) : [];
  }
}
