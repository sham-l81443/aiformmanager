import { EntryForm } from '@/components/EntryForm';

export default function BankFormPage() {
  return (
    <EntryForm
      title="Bank Entry"
      endpoint="/api/bank"
      expectedFormType="bank"
      fields={[
        {
          key: 'type',
          label: 'Transaction Type',
          type: 'select',
          options: [
            { label: 'Credit', value: 'credit' },
            { label: 'Debit', value: 'debit' }
          ]
        },
        { key: 'amount', label: 'Amount', type: 'number' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'description', label: 'Description', type: 'textarea' }
      ]}
    />
  );
}
