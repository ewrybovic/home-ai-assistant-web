import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api/api.service';

// PrimeNG Modules
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { ProgressSpinnerModule } from 'primeng/progressspinner';


interface Message {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    InputTextModule,
    ButtonModule,
    AvatarModule,
    ScrollPanelModule,
    ProgressSpinnerModule
  ],
  templateUrl: './chat.html',
  styleUrls: ['./chat.scss']
})
export class Chat {
  userInput = signal('');
  isLoading = signal(false);
  
  messages = signal<Message[]>([
    { sender: 'assistant', text: 'Hello! How can I assist you today?', timestamp: new Date() }
  ]);
  
  constructor(private apiService: ApiService) {}

  sendMessage() {
    const text = this.userInput().trim();
    if (!text || this.isLoading()) return;

    // Add user message
    this.messages.update(msgs => [
      ...msgs, 
      { sender: 'user', text, timestamp: new Date() }
    ]);
    this.userInput.set('');
    this.isLoading.set(true);

    // Call the API service to get the response
    this.apiService.askAgent(text)
      .then(response => {
        this.messages.update(msgs => [
          ...msgs, 
          { sender: 'assistant', text: response, timestamp: new Date() }
        ]);
        this.isLoading.set(false);
      })
      .catch(error => {
        this.isLoading.set(false);
        const errorMsg = error instanceof Error ? error.message : 'An unknown error occurred';
        console.error('API Error:', errorMsg);
        // Add timestamp to the error message for consistency
        this.messages.update(msgs => [
          ...msgs, 
          { sender: 'assistant', text: `Error: ${errorMsg}`, timestamp: new Date() }
        ]);
      });
  }
}
