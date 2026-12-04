import { Directive, ElementRef, inject, input } from '@angular/core';

/** Rasm yuklanmasa, zaxira rasmni qo'yadi: <img [src]="url" appImgFallback /> */
@Directive({
  selector: 'img[appImgFallback]',
  host: {
    '(error)': 'onError()',
    loading: 'lazy',
  },
})
export class ImgFallbackDirective {
  private readonly el = inject<ElementRef<HTMLImageElement>>(ElementRef);
  readonly appImgFallback = input<string>('');

  private readonly defaultSrc =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#e2e8f0"/><text x="50%" y="50%" fill="#94a3b8" font-family="sans-serif" font-size="16" text-anchor="middle" dy=".3em">No image</text></svg>',
    );

  onError(): void {
    const img = this.el.nativeElement;
    const fallback = this.appImgFallback() || this.defaultSrc;
    if (img.src !== fallback) img.src = fallback;
  }
}
