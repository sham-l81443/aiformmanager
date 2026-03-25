import { EntryForm } from '@/components/EntryForm';

export default function SalesFormPage() {
  return (
    <EntryForm
      title="Sales Entry"
      endpoint="/api/sales"
      expectedFormType="sales"
      fields={[
        { key: 'customerName', label: 'Customer Name', type: 'text' },
        { key: 'amount', label: 'Amount', type: 'number' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'notes', label: 'Notes', type: 'textarea' }
      ]}
    />
  );
}
