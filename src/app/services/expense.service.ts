import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Expense } from '../models/expense.model';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private readonly expenses$ = new BehaviorSubject<Expense[]>([
    { id: 1, title: 'Groceries', category: 'Food', amount: 2450, date: '2026-12-20' },
    { id: 2, title: 'Metro card recharge', category: 'Travel', amount: 600, date: '2026-12-19' },
    { id: 3, title: 'Electricity bill', category: 'Bills', amount: 1320, date: '2026-12-18' },
    { id: 4, title: 'Movie tickets', category: 'Entertainment', amount: 800, date: '2026-12-17' },
    { id: 5, title: 'New shoes', category: 'Shopping', amount: 2999, date: '2026-12-15' }
  ]);

  getExpenses(): Observable<Expense[]> { return this.expenses$.asObservable(); }

  addExpense(expense: Omit<Expense, 'id'>): void {
    const current = this.expenses$.value;
    const id = current.length ? Math.max(...current.map(e => e.id)) + 1 : 1;
    this.expenses$.next([{ id, ...expense }, ...current]);
  }

  deleteExpense(id: number): void {
    this.expenses$.next(this.expenses$.value.filter(e => e.id !== id));
  }
}
