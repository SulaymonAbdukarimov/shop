export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

/** /auth/me qaytaradigan to'liq profil (faqat kerakli maydonlar) */
export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  username: string;
  image: string;
  age: number;
  address?: { address: string; city: string; country: string };
  company?: { name: string; title: string };
}
