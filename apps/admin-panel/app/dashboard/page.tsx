import { MetricCard } from '../../components/MetricCard';
export default function Dashboard(){return <section><h1>Admin Dashboard</h1><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}><MetricCard label="Revenue" value="₹2.4L"/><MetricCard label="Orders" value={1280}/><MetricCard label="Active Users" value={912}/></div></section>;}
