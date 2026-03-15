import useCart from "../hooks/useCart";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <h1>Your Cart</h1>
          <p>Review items before moving to checkout.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <h3>Your cart is empty</h3>
            <p>Add some products to continue shopping.</p>
          </div>
        ) : (
          <div className="cart-grid">
            <div>
              {cartItems.map((item) => (
                <CartItem
                  key={`${item.id}-${item.selectedSize}`}
                  item={item}
                />
              ))}
            </div>
            <CartSummary />
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;