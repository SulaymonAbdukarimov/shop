import { Pipe, PipeTransform } from '@angular/core';

/** {{ text | truncate: 60 }} → "Uzun matn ning bir qismi…" */
@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 50, suffix = '…'): string {
    if (!value) return '';
    return value.length > limit ? value.slice(0, limit).trimEnd() + suffix : value;
  }
}
