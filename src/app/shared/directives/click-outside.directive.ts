import { Directive, ElementRef, inject, output } from '@angular/core';

/** Element tashqarisiga bosilganda event chiqaradi (dropdown yopish uchun) */
@Directive({
  selector: '[appClickOutside]',
  host: { '(document:click)': 'onDocumentClick($event)' },
})
export class ClickOutsideDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  readonly appClickOutside = output<void>();

  onDocumentClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target as Node)) {
      this.appClickOutside.emit();
    }
  }
}
