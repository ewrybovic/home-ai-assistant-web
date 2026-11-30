import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

interface AskAgentRequest {
  question: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  askAgent(question: string): Promise<string> {
    // Use environment URL, with fallback for development
    const baseURL = environment.CHAT_API_URL || 'http://localhost:8080/api/v1/agent';
    
    const url = `${baseURL}/`;
    
    return fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.text();
      })
      .catch((error) => {
        console.error('Error calling API:', error);
        
        // Check for network error (backend not running)
        const isNetworkError = error.name === 'TypeError' && 
          (error.message.includes('fetch') || error.message.includes('Failed to fetch'));
        
        const errorMessage = isNetworkError 
          ? `Backend server not found at http://localhost:8080. Please start the Go API server first.`
          : `API Error processing your request: ${error.message}`;
        
        return Promise.resolve(errorMessage);
      });
  }
}