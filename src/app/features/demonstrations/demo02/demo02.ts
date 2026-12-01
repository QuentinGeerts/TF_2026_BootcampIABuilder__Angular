import { Component } from '@angular/core';
import { Highlight } from '../../../shared/directives/highlight';

@Component({
  imports: [Highlight],
  selector: 'app-demo02',
  styleUrl: './demo02.css',
  templateUrl: './demo02.html',
})
export class Demo02 {

  color: string = "chartreuse";
}
