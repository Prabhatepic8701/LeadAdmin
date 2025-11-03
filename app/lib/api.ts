const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export interface LoginResponse {
  data: {
    token: string;
  };
}

export interface FormSubmission {
  _id?: string;
  id?: string;
  name: string;
  contactNumber: string;
  email: string;
  
  description: string;
  customerEmail?: string;
  source?: string;
  body?: string;
  // Enriched fields for detailed modal
  isLead?: boolean;
  intent?: string;
  confidence?: number;
  summary?: string;
  keywords?: string[];
  subject?: string;
  emailPlace?: string;
  submittedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

// Get auth token from localStorage
const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
};

// API request wrapper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({
      message: `HTTP error! status: ${response.status}`,
    }));
    throw new Error(errorData.message || 'An error occurred');
  }

  return response.json();
}

// Admin Login
export async function adminLogin(
  username: string,
  password: string
): Promise<LoginResponse> {
  const response = await apiRequest<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

  // Store token in localStorage
  if (response.data?.token && typeof window !== 'undefined') {
    localStorage.setItem('auth_token', response.data.token);
  }

  return response;
}

// Get All Submissions (Admin)
export async function getAllSubmissions(): Promise<ApiResponse<FormSubmission[]>> {
  return apiRequest<ApiResponse<FormSubmission[]>>(
    '/api/form/admin/submissions'
  );
}

// Submit Form (public endpoint)
export async function submitForm(
  data: Omit<FormSubmission, '_id' | 'id' | 'createdAt' | 'updatedAt'>
): Promise<ApiResponse<FormSubmission>> {
  return apiRequest<ApiResponse<FormSubmission>>('/api/form/submit', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Health Check
export async function healthCheck(): Promise<{ status: string }> {
  return apiRequest<{ status: string }>('/health');
}

// Root Endpoint
export async function getRootInfo(): Promise<any> {
  return apiRequest<any>('/');
}

