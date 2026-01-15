import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Animal } from '../models/animal.model';
import { AuthResponse, LoginRequest, SignupRequest } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }

  // ==================== AUTH ====================
  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/auth/login`, data);
  }

  signup(data: SignupRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/auth/signup`, data);
  }

  // ==================== ANIMAUX ====================
  getMesAnimaux(): Observable<Animal[]> {
    return this.http.get<Animal[]>(`${this.baseUrl}/animal/mes-animaux`, {
      headers: this.getHeaders(),
    });
  }

  getMarche(nombre: number = 5): Observable<Animal[]> {
    return this.http.get<Animal[]>(`${this.baseUrl}/animal/marche?nombre=${nombre}`);
  }

  getBudget(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/user/budget`, { headers: this.getHeaders() });
  }

  acheterAnimal(nom: string, race: string, prix: number): Observable<Animal> {
    return this.http.post<Animal>(
      `${this.baseUrl}/animal/acheter`,
      { nom, race, prix },
      { headers: this.getHeaders() }
    );
  }

  // ==================== ACTIONS DE BASE ====================
  nourrir(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/nourrir`, animal, {
      headers: this.getHeaders(),
    });
  }

  dormir(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/dormir`, animal, {
      headers: this.getHeaders(),
    });
  }

  jouer(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/jouer`, animal, {
      headers: this.getHeaders(),
    });
  }

  soigner(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/soigner`, animal, {
      headers: this.getHeaders(),
    });
  }

  // ==================== ENTRAINEMENTS ====================
  entrainerVitesse(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/entrainer-vitesse`, animal, {
      headers: this.getHeaders(),
    });
  }

  balade(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/balade`, animal, {
      headers: this.getHeaders(),
    });
  }

  travailAPlat(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/travail-a-plat`, animal, {
      headers: this.getHeaders(),
    });
  }

  entrainerSaut(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/entrainer-saut`, animal, {
      headers: this.getHeaders(),
    });
  }

  longe(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(`${this.baseUrl}/animal/${animal.id}/longe`, animal, {
      headers: this.getHeaders(),
    });
  }

  entrainementComplet(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(
      `${this.baseUrl}/animal/${animal.id}/entrainement-complet`,
      animal,
      { headers: this.getHeaders() }
    );
  }

  getValeur(animalId: number): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/animal/${animalId}/valeur`, {
      headers: this.getHeaders(),
    });
  }
}
