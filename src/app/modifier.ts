import { Directive, ElementRef, HostBinding, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appModifier]'
})
export class Modifier {
  @HostBinding('style.backgroundColor') background = 'yellow';

  @HostListener('mouseover', ['$event']) setBackground(ts: any) {
    console.warn(ts)
    this.background = 'black';
  }

  constructor(private el: ElementRef, private renderer: Renderer2) {
    console.warn('renderer', renderer)
   }

}
