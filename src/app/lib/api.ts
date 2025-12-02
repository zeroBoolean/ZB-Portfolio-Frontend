// frontend/src/lib/api.ts

// const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const API_BASE_URL = "http://localhost:5000/api";

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    message: string;
    code?: string;
    details?: unknown;
  };
}
interface LoginResponse {
  token: string;
  admin: Record<string, unknown>; // or a proper Admin type if you have one
}
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    try {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;

      const isFormData = options?.body instanceof FormData;

      // Build headers dynamically
      const headers: Record<string, string> = {
        Accept: "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        ...(options?.headers as any), // allow external override
      };

      // Only set JSON Content-Type when NOT sending FormData
      if (!isFormData) {
        headers["Content-Type"] = "application/json";
      }

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
        body: isFormData ? options?.body : options?.body, // unchanged
      });

      const jsonData = await response.json().catch(() => ({}));

      if (!response.ok) {
        return {
          success: false,
          error: jsonData.error || {
            message: jsonData.message || "Request failed",
          },
        };
      }

      return {
        success: true,
        data: jsonData.data ?? jsonData,
      };
    } catch (error: any) {
      return {
        success: false,
        error: {
          message: error.message || "Network error occurred",
          code: "NETWORK_ERROR",
        },
      };
    }
  }

  // LOGIN
  async login(data: { email: string; password: string }) {
    const res = await this.request<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });

    // Wrap backend response (token + admin)
    if (res.success && res.data?.token) {
      // Save token automatically
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("admin", JSON.stringify(res.data.admin));
    }

    return res;
  }

  // GENERIC GET LIST HELPERS
  async getBlogs() {
    return this.request<unknown[]>("/blogs");
  }

  async getServices() {
    return this.request<unknown[]>("/services");
  }

  async getTeam() {
    return this.request<unknown[]>("/team");
  }

  async getClients() {
    return this.request<unknown[]>("/clients");
  }

  async getMessages() {
    return this.request<unknown[]>("/contact");
  }

  async getProjects() {
    return this.request<unknown[]>("/projects");
  }

  async getProjectBySlug<T = unknown>(slug: string) {
    return this.request<T>(`/projects/${slug}`);
  }

  async createProject(formData: FormData) {
    return this.request<unknown>("/projects", {
      method: "POST",
      body: formData,
    });
  }

  async updateProject(slug: string, formData: FormData) {
    return this.request<unknown>(`/projects/${slug}`, {
      method: "PUT",
      body: formData,
    });
  }

  async deleteProject(slug: string) {
    return this.request<unknown>(`/projects/${slug}`, {
      method: "DELETE",
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
