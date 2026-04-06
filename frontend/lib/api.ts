import { API_BASE_URL } from "@/lib/site"

export type AuthUser = {
  id: string
  email: string
  phone_number?: string | null
  role: string
  created_at: string
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | Record<string, unknown> | null
}

async function parseJson(response: Response) {
  const text = await response.text()
  return text ? JSON.parse(text) : null
}

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers)
  let body = options.body as BodyInit | undefined

  if (body && typeof body === "object" && !(body instanceof FormData) && !(body instanceof URLSearchParams)) {
    headers.set("Content-Type", "application/json")
    body = JSON.stringify(body)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body,
    credentials: "include",
  })

  const payload = await parseJson(response)
  if (!response.ok) {
    const message =
      typeof payload?.detail === "string"
        ? payload.detail
        : `Request failed with status ${response.status}`
    throw new ApiError(message, response.status)
  }

  return payload as T
}

export async function getCurrentUser() {
  return apiRequest<AuthUser>("/auth/me")
}

export async function login(email: string, password: string) {
  return apiRequest<{ user: AuthUser; token_type: string }>("/auth/login", {
    method: "POST",
    body: { email, password },
  })
}

export async function register(email: string, password: string, phone_number?: string) {
  return apiRequest<{ user: AuthUser; token_type: string }>("/auth/register", {
    method: "POST",
    body: { email, password, phone_number: phone_number || null },
  })
}

export async function logout() {
  await apiRequest<null>("/auth/logout", {
    method: "POST",
  })
}
