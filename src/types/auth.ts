export interface TokenPayload {
  userId: string;
  restaurantId: string;
  iat: number;
  exp: number;
}

export interface RegisterUserDto {
  email: string;
  password: string;
  restaurantName: string;
  city: string;
}

export interface LoginUserDto {
  email: string;
  password: string;
}