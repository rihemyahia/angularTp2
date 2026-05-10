import { RouteReuseStrategy, ActivatedRouteSnapshot, DetachedRouteHandle } from '@angular/router';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CustomRouteReuseStrategy implements RouteReuseStrategy {
  private storedHandles = new Map<string, DetachedRouteHandle>();
  private handleTimers = new Map<string, NodeJS.Timeout>();
  private cacheTimeout = 5 * 60 * 1000; // 5 minutes

  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    // Cache routes like /projects/:id/tasks
    return /^projects\/\d+\/tasks/.test(this.getPath(route));
  }

  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle): void {
    const path = this.getPath(route);

    // Clear existing timer if any
    if (this.handleTimers.has(path)) {
      clearTimeout(this.handleTimers.get(path)!);
    }

    // Store the handle
    this.storedHandles.set(path, handle);

    // Set timer to destroy after timeout
    const timer = setTimeout(() => {
      this.storedHandles.delete(path);
      this.handleTimers.delete(path);
    }, this.cacheTimeout);

    this.handleTimers.set(path, timer);
  }

  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    const path = this.getPath(route);
    return this.storedHandles.has(path);
  }

  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    const path = this.getPath(route);
    const handle = this.storedHandles.get(path);

    if (handle) {
      // Clear the timer when retrieving
      if (this.handleTimers.has(path)) {
        clearTimeout(this.handleTimers.get(path)!);
        this.handleTimers.delete(path);
      }
    }

    return handle || null;
  }

  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return future.routeConfig === curr.routeConfig;
  }

  private getPath(route: ActivatedRouteSnapshot): string {
    let path = '';
    let node: ActivatedRouteSnapshot | null = route;

    while (node) {
      const routeURL = node.url.map(segment => segment.path).join('/');
      path = `${routeURL}/${path}`;
      node = node.parent;
    }

    return path;
  }
}
