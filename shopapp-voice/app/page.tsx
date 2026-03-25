const links = [
  { href: '/forms/salary', label: 'Salary' },
  { href: '/forms/expense', label: 'Expense' },
  { href: '/forms/advance', label: 'Advance' },
  { href: '/forms/sales', label: 'Sales' },
  { href: '/forms/bank', label: 'Bank' }
];

export default function HomePage() {
  return (
    <div>
      <h1>ShopApp Voice Form System</h1>
      <p className="small">Languages: Arabic, English, Hindi, Malayalam (non-English speech is translated to English for parsing).</p>
      <div className="card">
        <h2>Choose Form</h2>
        <nav>
          {links.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
