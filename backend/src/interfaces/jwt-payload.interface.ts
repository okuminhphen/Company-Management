export interface JwtPayload {
  sub: number; // ID user
  email: string; // email user
  iat?: number; // issued at
  exp?: number; // expired at
}
