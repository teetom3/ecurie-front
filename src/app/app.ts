import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';
import { BudgetService } from './services/budget.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {
  budget: number | null = null;
  loadingBudget = false;
  private authSubscription?: Subscription;
  private budgetSubscription?: Subscription;
  private loadingSubscription?: Subscription;

  constructor(
    public authService: AuthService,
    private budgetService: BudgetService
  ) {}

  ngOnInit(): void {
    this.authSubscription = this.authService.isLoggedIn$.subscribe((isLoggedIn) => {
      if (isLoggedIn) {
        this.budgetService.refresh();
      } else {
        this.budgetService.clear();
      }
    });

    this.budgetSubscription = this.budgetService.budget$.subscribe((value) => {
      this.budget = value;
    });

    this.loadingSubscription = this.budgetService.loading$.subscribe((value) => {
      this.loadingBudget = value;
    });
  }

  ngOnDestroy(): void {
    this.authSubscription?.unsubscribe();
    this.budgetSubscription?.unsubscribe();
    this.loadingSubscription?.unsubscribe();
  }

  logout(): void {
    this.authService.logout();
  }

  isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  getNomEcurie(): string | null {
    return this.authService.getNomEcurie();
  }
}
