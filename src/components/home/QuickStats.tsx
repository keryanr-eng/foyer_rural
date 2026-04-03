import './QuickStats.css';

const stats = [
  { value: '50+', label: "années d'existence" },
  { value: '650', label: 'adhérents' },
  { value: '24', label: 'activités' },
  { value: '5', label: 'lieux' },
];

export default function QuickStats() {
  return (
    <div className="quick-stats">
      {stats.map((stat) => (
        <div key={stat.label} className="quick-stats__card">
          <span className="quick-stats__value">{stat.value}</span>
          <span className="quick-stats__label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
