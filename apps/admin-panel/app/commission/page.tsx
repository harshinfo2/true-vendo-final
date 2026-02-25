import { saveCommissionAction } from '../../lib/actions';

export default function CommissionPage() {
  async function updateCommission(formData: FormData) {
    'use server';
    const rate = Number(formData.get('rate') ?? 10);
    await saveCommissionAction(rate);
  }

  return (
    <form action={updateCommission} className="card">
      <h1>Commission Settings</h1>
      <input name="rate" type="number" min={1} max={50} defaultValue={10} />
      <button type="submit">Save</button>
    </form>
  );
}
