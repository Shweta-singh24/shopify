import { Minus, Plus, Trash2 } from "lucide-react";
import useCart from "../../hooks/useCart";
import formatCurrency from "../../utils/formatCurrency";

const CartItem = ({ item }) => {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />

      <div className="cart-item-info">
        <h3>{item.title}</h3>
        <p className="muted">{item.category}</p>
        <p className="muted">Size: {item.selectedSize}</p>
        <p className="price">{formatCurrency(item.price)}</p>
      </div>

      <div className="cart-actions">
        <div className="qty-box">
          <button onClick={() => decreaseQty(item.id, item.selectedSize)}>
            <Minus size={16} />
          </button>
          <span>{item.quantity}</span>
          <button onClick={() => increaseQty(item.id, item.selectedSize)}>
            <Plus size={16} />
          </button>
        </div>

        <button
          className="remove-btn"
          onClick={() => removeFromCart(item.id, item.selectedSize)}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;