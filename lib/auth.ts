// li-web/lib/auth.ts

export function saveToken(token: string) {
  localStorage.setItem("li_token", token);
}

export function getToken(): string | null {
  return localStorage.getItem("li_token");
}

export function logout() {
  localStorage.removeItem("li_token");
  window.location.href = "/login";
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
