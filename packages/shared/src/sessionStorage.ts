import { SESSION_KEY } from "./constants";

export function readSession(): string | null {
  return localStorage.getItem(SESSION_KEY);
}

export function writeSession(username: string): void {
  localStorage.setItem(SESSION_KEY, username);
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
