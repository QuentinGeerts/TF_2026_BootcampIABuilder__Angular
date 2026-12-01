import { Directive, effect, ElementRef, HostListener, inject, input, Input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  // Nouvelle façon
  host: {
    // Mapping des événements
    "(mouseleave)": "onMouseLeave()",

    // Mapping des classes
    "[class.italic]": "italic()",

  }
})
export class Highlight {

  element: ElementRef = inject(ElementRef);
  italic = signal(false);

  // Ancienne façon pour récupérer une donnée
  @Input() appHighlight!: string;
  
  // Nouvelle façon pour récupérer une donnée
  defaultColor = input("yellow");

  // Ancienne version de l'injection de dépendance
  // element!: ElementRef;
  // constructor(element: ElementRef) {
  //   this.element = element;
  // }

  constructor() {
    console.log("this.element:", this.element);
    effect(() => {
      console.log("italic: ", this.italic());
    })
  }

  // Ancienne version
  @HostListener("mouseenter")
  onMouseEnter() {
    this.element.nativeElement.style.backgroundColor = this.appHighlight || this.defaultColor();
    this.italic.set(true);
  }
  
  onMouseLeave() {
    this.element.nativeElement.style.backgroundColor = "";
    this.italic.set(false);
  }

}
