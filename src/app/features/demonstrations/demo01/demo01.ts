import { Component, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [
    FormsModule, // pour le two-way binding
  ],
  selector: 'app-demo01',
  styleUrl: './demo01.css',
  templateUrl: './demo01.html',
})
export class Demo01 implements OnInit, OnDestroy {
  firstname = 'Quentin';
  lastname!: string;
  age: number = 30;
  email = '';

  count: WritableSignal<number> = signal(0);

  readonly API_URL = '...';

  constructor() {
    this.lastname = 'Geerts';
  }

  ngOnInit(): void {
    // Déclenché à l'initialisation du composant
    // S'abonner aux observables, etc..
  }

  ngOnDestroy(): void {
    // Déclenché à la destruction du composant
    // Désabonner des observables, ...
  }

  handleInput(event: Event): void {
    this.age = +(event.target as HTMLInputElement).value;
  }
  
  reset() {
    this.count.set(0);
  }
}
