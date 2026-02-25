export const MetricCard = ({ label, value }: { label: string; value: string | number }) => (
  <div className="card"><h3>{label}</h3><p>{value}</p></div>
);
