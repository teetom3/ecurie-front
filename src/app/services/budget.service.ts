import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {
  private budgetSubject = new BehaviorSubject<number | null>(null);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  budget$ = this.budgetSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();

  constructor(private apiService: ApiService) {}

  refresh(): void {
    this.loadingSubject.next(true);
    this.apiService.getBudget().subscribe({
      next: (value) => {
        this.budgetSubject.next(value);
        this.loadingSubject.next(false);
      },
      error: () => {
        this.budgetSubject.next(null);
        this.loadingSubject.next(false);
      }
    });
  }

  clear(): void {
    this.budgetSubject.next(null);
    this.loadingSubject.next(false);
  }
}
