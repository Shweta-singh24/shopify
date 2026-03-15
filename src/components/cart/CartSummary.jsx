import formatCurrency from "../../utils/formatCurrency";
import useCart from "../../hooks/useCart";

const CartSummary = () => {
  const { subtotal } = useCart();
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Shipping</span>
        <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
      </div>
      <div className="summary-row total-row">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>
      <button className="btn btn-primary w-full">Proceed to Checkout</button>
    </div>
  );
};

export default CartSummary;