import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-demonstrations',
  styleUrl: './demonstrations.css',
  templateUrl: './demonstrations.html',
})
export class Demonstrations {}
