import { EntryForm } from '@/components/EntryForm';

export default function AdvanceFormPage() {
  return (
    <EntryForm
      title="Advance Entry"
      endpoint="/api/advance"
      expectedFormType="advance"
      fields={[
        { key: 'name', label: 'Person Name', type: 'text' },
        { key: 'amount', label: 'Amount', type: 'number' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'notes', label: 'Notes', type: 'textarea' }
      ]}
    />
  );
}
