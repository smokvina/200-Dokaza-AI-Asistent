
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  ViewChild,
  afterNextRender
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Message } from '../../models/chat.model';
import { GeminiService } from '../../services/gemini.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class ChatComponent {
  @ViewChild('messageContainer') private messageContainer!: ElementRef;

  private geminiService = inject(GeminiService);

  userInput = new FormControl<string>('', { nonNullable: true });
  isLoading = signal(false);
  messages = signal<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: "Dobar dan! Ja sam AI asistent i mogu vam pružiti isključivo informacije iz dokumenta '200 Dokaza da Zemlja nije rotirajuća kugla'. Želite li da Vam kažem Dokaz broj 1: Horizont je uvijek savršeno ravan u punom krugu, bez obzira na nadmorsku visinu promatrača?",
    },
  ]);

  constructor() {
    afterNextRender(() => {
      this.scrollToBottom();
    });
  }

  async sendMessage(): Promise<void> {
    const userMessageContent = this.userInput.value.trim();
    if (!userMessageContent || this.isLoading()) {
      return;
    }

    // Add user message
    const userMessage: Message = {
      id: this.messages().length + 1,
      role: 'user',
      content: userMessageContent,
    };
    this.messages.update(msgs => [...msgs, userMessage]);
    this.userInput.reset();
    this.scrollToBottom();

    // Prepare for and handle assistant's response
    this.isLoading.set(true);
    const assistantMessageId = this.messages().length + 1;
    this.messages.update(msgs => [
      ...msgs,
      { id: assistantMessageId, role: 'assistant', content: '', isStreaming: true },
    ]);
    this.scrollToBottom();

    try {
      const stream = await this.geminiService.sendMessageStream(userMessageContent);
      let currentContent = '';

      for await (const chunk of stream) {
        currentContent += chunk.text;
        this.messages.update(msgs =>
          msgs.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, content: currentContent }
              : msg
          )
        );
        this.scrollToBottom();
      }

      // Finalize the message
      this.messages.update(msgs =>
        msgs.map(msg =>
          msg.id === assistantMessageId
            ? { ...msg, isStreaming: false }
            : msg
        )
      );

    } catch (error) {
      console.error('Error during streaming:', error);
      const errorMessage = 'Došlo je do pogreške. Molimo pokušajte ponovo.';
      this.messages.update(msgs =>
        msgs.map(msg =>
          msg.id === assistantMessageId
            ? { ...msg, content: errorMessage, isStreaming: false }
            : msg
        )
      );
    } finally {
      this.isLoading.set(false);
      this.scrollToBottom();
    }
  }

  private scrollToBottom(): void {
    try {
       if (this.messageContainer?.nativeElement) {
         this.messageContainer.nativeElement.scrollTop = this.messageContainer.nativeElement.scrollHeight;
       }
    } catch (err) {
      console.error('Could not scroll to bottom:', err);
    }
  }
}
