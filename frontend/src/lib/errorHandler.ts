// Comprehensive Error Handling Utilities for NutriVeda

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: any;
}

export interface ErrorContext {
  component?: string;
  action?: string;
  userId?: string;
  timestamp?: string;
  userAgent?: string;
  url?: string;
}

export class NutriVedaError extends Error {
  public status?: number;
  public code?: string;
  public details?: any;
  public context?: ErrorContext;

  constructor(message: string, status?: number, code?: string, details?: any, context?: ErrorContext) {
    super(message);
    this.name = 'NutriVedaError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.context = context;
  }
}

// Error types for different scenarios
export const ErrorTypes = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
} as const;

// User-friendly error messages
export const ErrorMessages = {
  [ErrorTypes.NETWORK_ERROR]: 'Unable to connect to the server. Please check your internet connection and try again.',
  [ErrorTypes.AUTHENTICATION_ERROR]: 'Your session has expired. Please log in again.',
  [ErrorTypes.AUTHORIZATION_ERROR]: 'You don\'t have permission to perform this action.',
  [ErrorTypes.VALIDATION_ERROR]: 'Please check your input and try again.',
  [ErrorTypes.NOT_FOUND_ERROR]: 'The requested resource was not found.',
  [ErrorTypes.SERVER_ERROR]: 'Something went wrong on our end. Please try again later.',
  [ErrorTypes.TIMEOUT_ERROR]: 'The request took too long to complete. Please try again.',
  [ErrorTypes.UNKNOWN_ERROR]: 'An unexpected error occurred. Please try again.'
};

// Error classification based on status codes
export function classifyError(status: number): keyof typeof ErrorTypes {
  if (status === 401) return ErrorTypes.AUTHENTICATION_ERROR;
  if (status === 403) return ErrorTypes.AUTHORIZATION_ERROR;
  if (status === 404) return ErrorTypes.NOT_FOUND_ERROR;
  if (status === 408 || status === 504) return ErrorTypes.TIMEOUT_ERROR;
  if (status >= 400 && status < 500) return ErrorTypes.VALIDATION_ERROR;
  if (status >= 500) return ErrorTypes.SERVER_ERROR;
  return ErrorTypes.UNKNOWN_ERROR;
}

// Enhanced fetch wrapper with error handling
export async function apiRequest<T>(
  url: string,
  options: RequestInit = {},
  context?: ErrorContext
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

  try {
    const token = localStorage.getItem('authToken');
    const defaultHeaders = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };

    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers
      },
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorType = classifyError(response.status);
      let errorMessage = ErrorMessages[errorType];
      
      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
      } catch {
        // Use default message if response is not JSON
      }

      throw new NutriVedaError(
        errorMessage,
        response.status,
        errorType,
        { url, method: options.method || 'GET' },
        context
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof NutriVedaError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new NutriVedaError(
        ErrorMessages[ErrorTypes.TIMEOUT_ERROR],
        408,
        ErrorTypes.TIMEOUT_ERROR,
        { url, method: options.method || 'GET' },
        context
      );
    }

    if (!navigator.onLine) {
      throw new NutriVedaError(
        ErrorMessages[ErrorTypes.NETWORK_ERROR],
        0,
        ErrorTypes.NETWORK_ERROR,
        { url, method: options.method || 'GET' },
        context
      );
    }

    throw new NutriVedaError(
      ErrorMessages[ErrorTypes.UNKNOWN_ERROR],
      0,
      ErrorTypes.UNKNOWN_ERROR,
      { originalError: error, url, method: options.method || 'GET' },
      context
    );
  }
}

// Error logging utility
export function logError(error: Error | NutriVedaError, context?: ErrorContext) {
  const errorLog = {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    ...context,
    ...(error instanceof NutriVedaError && {
      status: error.status,
      code: error.code,
      details: error.details,
      context: error.context
    })
  };

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error logged:', errorLog);
  }

  // In production, send to error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Example: Send to Sentry, LogRocket, or custom logging service
    // errorTrackingService.log(errorLog);
  }
}

// Retry utility for failed operations
export async function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === maxRetries) {
        throw lastError;
      }

      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, attempt - 1)));
    }
  }

  throw lastError!;
}

// Form validation error handler
export function handleValidationErrors(errors: Record<string, string[]>) {
  const formattedErrors: Record<string, string> = {};
  
  Object.entries(errors).forEach(([field, messages]) => {
    formattedErrors[field] = messages[0]; // Take first error message
  });
  
  return formattedErrors;
}

// Network status checker
export function isOnline(): boolean {
  return navigator.onLine;
}

// Error recovery suggestions
export function getRecoverySuggestions(error: NutriVedaError): string[] {
  const suggestions: string[] = [];

  switch (error.code) {
    case ErrorTypes.NETWORK_ERROR:
      suggestions.push('Check your internet connection');
      suggestions.push('Try refreshing the page');
      suggestions.push('Contact support if the problem persists');
      break;
    
    case ErrorTypes.AUTHENTICATION_ERROR:
      suggestions.push('Log in again');
      suggestions.push('Clear your browser cache');
      break;
    
    case ErrorTypes.AUTHORIZATION_ERROR:
      suggestions.push('Contact your administrator for access');
      suggestions.push('Verify your account permissions');
      break;
    
    case ErrorTypes.VALIDATION_ERROR:
      suggestions.push('Check your input for errors');
      suggestions.push('Ensure all required fields are filled');
      break;
    
    case ErrorTypes.SERVER_ERROR:
      suggestions.push('Try again in a few minutes');
      suggestions.push('Contact support if the issue continues');
      break;
    
    default:
      suggestions.push('Try refreshing the page');
      suggestions.push('Contact support if needed');
  }

  return suggestions;
}

// Global error handler for unhandled promise rejections
export function setupGlobalErrorHandling() {
  window.addEventListener('unhandledrejection', (event) => {
    logError(new Error(event.reason), { component: 'Global', action: 'unhandledrejection' });
    event.preventDefault();
  });

  window.addEventListener('error', (event) => {
    logError(new Error(event.message), { 
      component: 'Global', 
      action: 'error',
      details: { filename: event.filename, lineno: event.lineno, colno: event.colno }
    });
  });
}
