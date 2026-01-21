export interface AuthenticationDto {
  accessToken: string;
  refreshToken: string;
  mfaRequired?: boolean;
}

export interface ExchangeTokenRequest {
  code: string;
  codeVerifier: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}
