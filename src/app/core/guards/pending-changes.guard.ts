import { CanDeactivateFn } from '@angular/router';

export interface CanComponentDeactivate {
  canDeactivate: () => boolean | Promise<boolean>;
}

export const pendingChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  if (component?.canDeactivate) {
    return component.canDeactivate();
  }

  return window.confirm(
    'Voulez-vous vraiment quitter ? Les modifications non sauvegardées seront perdues.'
  );
};
