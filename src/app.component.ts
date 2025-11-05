
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChatComponent } from './components/chat/chat.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // This component is standalone because it uses the 'imports' array.
  // As per Angular v20+ standards, `standalone: true` is the default and not explicitly set.
  imports: [ChatComponent]
})
export class AppComponent {}
