import { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context';
import FoodCard from '../components/FoodCard';
import OrderSummary from '../components/OrderSummary';

export default function Menu({ showSummary }) {
  const { items, setItems } = useApp();
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    setError(false);
    fetch('/data/feeds.json')
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setItems)
      .catch(() => setError(true));
  }, [setItems]);

  useEffect(load, [load]);

  if (error) return <main className="status">Could not load the menu. <button className="btn" onClick={load}>Retry</button></main>;
  if (!items.length) return <main className="status">Loading menu…</main>;
  return (
    <>
      <main className="grid">{items.map((i) => <FoodCard key={i.name} {...i} />)}</main>
      {showSummary && <OrderSummary />}
    </>
  );
}
