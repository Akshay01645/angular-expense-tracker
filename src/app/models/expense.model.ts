export type ExpenseCategory = 'Food' | 'Travel' | 'Shopping' | 'Bills' | 'Entertainment' | 'Other';

export interface Expense {
  id: number;
  title: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
}
