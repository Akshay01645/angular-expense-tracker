import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Expense, ExpenseCategory } from './models/expense.model';
import { ExpenseService } from './services/expense.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  expenses: Expense[] = [];
  search = '';
  categoryFilter: ExpenseCategory | 'All' = 'All';
  readonly categories: ExpenseCategory[] = ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Other'];
  readonly monthlyBudget = 30000;

  form = { title: '', category: 'Food' as ExpenseCategory, amount: null as number | null, date: new Date().toISOString().slice(0, 10) };

  constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.expenseService.getExpenses().subscribe(data => this.expenses = data);
  }

  get filtered(): Expense[] {
    const term = this.search.trim().toLowerCase();
    return this.expenses.filter(e =>
      (this.categoryFilter === 'All' || e.category === this.categoryFilter) &&
      (!term || e.title.toLowerCase().includes(term))
    );
  }

  get totalSpent(): number { return this.expenses.reduce((sum, e) => sum + e.amount, 0); }
  get remaining(): number { return this.monthlyBudget - this.totalSpent; }

  categoryTotal(category: ExpenseCategory): number {
    return this.expenses.filter(e => e.category === category).reduce((sum, e) => sum + e.amount, 0);
  }

  categoryPercent(category: ExpenseCategory): number {
    return this.totalSpent ? Math.round((this.categoryTotal(category) / this.totalSpent) * 100) : 0;
  }

  addExpense(): void {
    if (!this.form.title.trim() || !this.form.amount || this.form.amount <= 0 || !this.form.date) return;
    this.expenseService.addExpense({ title: this.form.title.trim(), category: this.form.category, amount: this.form.amount, date: this.form.date });
    this.form.title = '';
    this.form.amount = null;
  }

  deleteExpense(id: number): void { this.expenseService.deleteExpense(id); }
}
