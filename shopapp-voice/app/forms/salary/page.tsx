import { EntryForm } from '@/components/EntryForm';

export default function SalaryFormPage() {
  return (
    <EntryForm
      title="Salary Entry"
      endpoint="/api/salary"
      expectedFormType="salary"
      fields={[
        { key: 'name', label: 'Employee Name', type: 'text' },
        { key: 'amount', label: 'Amount', type: 'number' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'month', label: 'Month', type: 'text' },
        { key: 'notes', label: 'Notes', type: 'textarea' }
      ]}
    />
  );
}
