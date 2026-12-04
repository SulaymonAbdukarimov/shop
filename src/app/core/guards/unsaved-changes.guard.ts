import { CanDeactivateFn } from '@angular/router';

/** Komponent shu interfeysni implement qilsa, chiqishdan oldin so'raladi */
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>
  component.hasUnsavedChanges() ? confirm('Formadagi ma’lumotlar saqlanmaydi. Chiqasizmi?') : true;
