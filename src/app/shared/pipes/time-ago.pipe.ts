import { Pipe, PipeTransform } from '@angular/core';

/** ISO sanani "3 kun oldin" ko'rinishiga keltiradi */
@Pipe({ name: 'timeAgo' })
export class TimeAgoPipe implements PipeTransform {
  transform(value: string | Date): string {
    const seconds = Math.floor((Date.now() - new Date(value).getTime()) / 1000);
    const units: [number, string][] = [
      [31536000, 'yil'],
      [2592000, 'oy'],
      [86400, 'kun'],
      [3600, 'soat'],
      [60, 'daqiqa'],
    ];
    for (const [sec, label] of units) {
      const n = Math.floor(seconds / sec);
      if (n >= 1) return `${n} ${label} oldin`;
    }
    return 'hozirgina';
  }
}
