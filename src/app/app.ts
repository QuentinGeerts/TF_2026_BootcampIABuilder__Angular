import { Component, signal } from '@angular/core';
import { Demo01 } from './features/demonstrations/demo01/demo01';

@Component({
  imports: [Demo01],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('TF_2026_BootcampIABuilder__Angular');
}
