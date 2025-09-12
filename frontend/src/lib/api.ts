import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error);

        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }

        // Handle network errors
        if (error.code === 'NETWORK_ERROR' || error.code === 'ERR_NETWORK') {
          console.error('Network error - backend may be down');
          throw new Error('Unable to connect to server. Please check your connection and try again.');
        }

        // Handle timeout errors
        if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout. Please try again.');
        }

        // Handle other errors
        const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
        throw new Error(message);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  async register(email: string, password: string, name: string) {
    const response = await this.client.post('/auth/register', { email, password, name });
    return response.data;
  }

  // Patient endpoints
  async getPatients(params?: {
    page?: number;
    limit?: number;
    search?: string;
    dosha_type?: string;
  }) {
    const response = await this.client.get('/patients', { params });
    return response.data;
  }

  async getPatientById(id: string) {
    const response = await this.client.get(`/patients/${id}`);
    return response.data;
  }

  async createPatient(patientData: any) {
    const response = await this.client.post('/patients', patientData);
    return response.data;
  }

  async updatePatient(id: string, patientData: any) {
    const response = await this.client.put(`/patients/${id}`, patientData);
    return response.data;
  }

  async deletePatient(id: string) {
    const response = await this.client.delete(`/patients/${id}`);
    return response.data;
  }

  async getPatientStats() {
    const response = await this.client.get('/patients/stats');
    return response.data;
  }

  // Food endpoints
  async searchFoods(params?: {
    search?: string;
    category?: string;
    rasa?: string[];
    virya?: string;
    dosha_compatibility?: string;
    page?: number;
    limit?: number;
  }) {
    const response = await this.client.get('/foods', { params });
    return response.data;
  }

  async getFoodById(id: string) {
    const response = await this.client.get(`/foods/${id}`);
    return response.data;
  }

  async getFoodCategories() {
    const response = await this.client.get('/foods/categories');
    return response.data;
  }

  async getDoshaCompatibleFoods(doshaType: string, limit?: number) {
    const response = await this.client.get(`/foods/dosha-compatible/${doshaType}`, {
      params: { limit }
    });
    return response.data;
  }

  async calculateNutrition(foodId: string, quantity: number, unit: string) {
    const response = await this.client.post('/foods/nutrition-calculator', {
      foodId,
      quantity,
      unit
    });
    return response.data;
  }

  // Recipe endpoints
  async getRecipes(params?: {
    page?: number;
    limit?: number;
    search?: string;
    meal_type?: string;
  }) {
    const response = await this.client.get('/recipes', { params });
    return response.data;
  }

  async getRecipeById(id: string) {
    const response = await this.client.get(`/recipes/${id}`);
    return response.data;
  }

  async createRecipe(recipeData: any) {
    const response = await this.client.post('/recipes', recipeData);
    return response.data;
  }

  async updateRecipe(id: string, recipeData: any) {
    const response = await this.client.put(`/recipes/${id}`, recipeData);
    return response.data;
  }

  async deleteRecipe(id: string) {
    const response = await this.client.delete(`/recipes/${id}`);
    return response.data;
  }

  // Diet Chart endpoints
  async getDietCharts(params?: {
    page?: number;
    limit?: number;
    patient_id?: string;
    is_active?: boolean;
  }) {
    const response = await this.client.get('/diet-charts', { params });
    return response.data;
  }

  async getDietChartById(id: string) {
    const response = await this.client.get(`/diet-charts/${id}`);
    return response.data;
  }

  async createDietChart(dietChartData: any) {
    const response = await this.client.post('/diet-charts', dietChartData);
    return response.data;
  }

  async updateDietChart(id: string, dietChartData: any) {
    const response = await this.client.put(`/diet-charts/${id}`, dietChartData);
    return response.data;
  }

  async deleteDietChart(id: string) {
    const response = await this.client.delete(`/diet-charts/${id}`);
    return response.data;
  }

  async generateDietChart(patientData: any) {
    const response = await this.client.post('/diet-charts/generate', patientData);
    return response.data;
  }

  // Report endpoints
  async getReports(params?: {
    page?: number;
    limit?: number;
    patient_id?: string;
    report_type?: string;
  }) {
    const response = await this.client.get('/reports', { params });
    return response.data;
  }

  async getPatientReports(patientId: string) {
    const response = await this.client.get(`/reports/patient/${patientId}`);
    return response.data;
  }

  async generateReport(patientId: string, reportType: string) {
    const response = await this.client.post(`/reports/generate/${patientId}`, { reportType });
    return response.data;
  }

  async exportReport(reportId: string) {
    const response = await this.client.get(`/reports/export/${reportId}`, {
      responseType: 'blob'
    });
    return response.data;
  }
}

export const apiClient = new ApiClient();
export default apiClient;
