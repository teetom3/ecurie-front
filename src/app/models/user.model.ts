export interface User {
  id: number;
  email: string;
  nomEcurie: string;
  budget: number;
}

export interface AuthResponse {
  token: string;
  userId: number;
  nomEcurie: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  nomEcurie: string;
}
