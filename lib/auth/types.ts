export interface SessionClaims {
  userId: string;
  expiresAt: string;
}
export interface Viewer {
  id: string;
  slug: string;
  displayName: string;
  role: 'shopper' | 'admin';
}
