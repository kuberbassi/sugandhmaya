import { Link } from 'react-router-dom';
import { useShop } from '../hooks/useShop';
import PageStatus from '../components/PageStatus';
import { formatPrice } from '../utils/format';

const Checkout = () => {
    const { cart, cartTotal } = useShop();
    if (!cart.length) return <main className="checkout-page"><PageStatus title="Your cart is empty" message="Explore the collection to add items." action={<Link className="btn" to="/shop">Explore the collection</Link>} /></main>;
    return <main className="checkout-page"><div className="checkout-layout-grid">
        <section className="checkout-form-section"><div className="form-container">
            <Link to="/" className="checkout-heading"><img src={`${import.meta.env.BASE_URL}media/brand/logo-mark.webp`} alt="" /><h1>Collection preview</h1></Link>
            <p>Sugandhmaya is a project showcase. Products are not currently for sale and no orders can be placed.</p>
            <Link className="btn" to="/shop">Continue exploring</Link>
        </div></section>
        <section className="checkout-summary-section"><div className="summary-container">
            <h2>Your selection</h2>
            <div className="summary-items">{cart.map(item => <div key={item.cartItemId} className="summary-item"><div><strong>{item.productName}</strong><span>{item.size} × {item.quantity}</span></div><b>{formatPrice(item.price * item.quantity)}</b></div>)}</div>
            <div className="summary-divider" /><div className="summary-total"><span>Example total</span><strong>{formatPrice(cartTotal)}</strong></div>
        </div></section>
    </div></main>;
};
export default Checkout;
