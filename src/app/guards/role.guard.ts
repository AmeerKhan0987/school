import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { MockDataService } from '../services/mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private mockDataService: MockDataService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const user = this.mockDataService.getCurrentUser();
    const requiredRole = route.data['role'];
    
    if (user && user.role === requiredRole) {
      return true;
    }
    
    // Redirect to appropriate dashboard based on role
    if (user) {
      this.router.navigate([`/${user.role}`]);
    } else {
      this.router.navigate(['/login']);
    }
    return false;
  }
}