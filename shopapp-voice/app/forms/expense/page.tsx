import { EntryForm } from '@/components/EntryForm';

export default function ExpenseFormPage() {
  return (
    <EntryForm
      title="Expense Entry"
      endpoint="/api/expense"
      expectedFormType="expense"
      fields={[
        { key: 'category', label: 'Category', type: 'text' },
        { key: 'amount', label: 'Amount', type: 'number' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'description', label: 'Description', type: 'textarea' }
      ]}
    />
  );
}
