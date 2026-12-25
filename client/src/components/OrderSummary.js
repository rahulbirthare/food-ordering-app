import { useNavigate } from 'react-router-dom';
import { useApp } from '../context';

export default function OrderSummary() {
  const { lines, total, change, setCart } = useApp();
  const navigate = useNavigate();

  const checkout = () => {
    setCart({});
    navigate('/checkout');
  };

  return (
    <div className="overlay">
      <div className="modal" role="dialog" aria-modal="true" aria-label="Order Summary">
        <h2>Order Summary</h2>
        {lines.map((l) => (
          <div className="line" key={l.name}>
            <span>{l.name} :</span><span>{l.qty}</span>
            <div>
              <button className="btn sign" aria-label={`Add ${l.name}`} onClick={() => change(l.name, 1)}>+</button>
              <button className="btn sign red" aria-label={`Remove ${l.name}`} onClick={() => change(l.name, -1)}>−</button>
            </div>
          </div>
        ))}
      <p>Total (INR) : {total}</p>
       
        <div className="footer">
          <button className="btn" disabled={!lines.length} onClick={checkout}>SAVE AND CHECKOUT</button>
          <button className="link blue" onClick={() => navigate('/menu')}>CANCEL</button>
        </div>
      </div>
    </div>
  );
}
