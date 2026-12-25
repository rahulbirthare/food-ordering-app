import { useApp } from '../context';

export default function FoodCard({ name, price, image }) {
  const { cart, change } = useApp();
  const qty = cart[name] || 0;
  return (
    <article className="card">
      <img src={`/${image}`} alt={name} loading="lazy" />
      <div className="info">
        <h2>{name}</h2>
        <p>Price: {price}</p>
        {qty > 0 && <><p>Total: {qty}</p><p>Cost (INR): {qty * price}</p></>}
      </div>
      <div className="actions">
        <button className="btn sign" aria-label={`Add ${name}`} onClick={() => change(name, 1)}>+</button>
        <button className="btn sign red" aria-label={`Remove ${name}`} disabled={!qty} onClick={() => change(name, -1)}>−</button>
      </div>
    </article>
  );
}
