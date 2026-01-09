import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { MockDataService } from '../services/mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private mockDataService: MockDataService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const user = this.mockDataService.getCurrentUser();
    if (user) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}