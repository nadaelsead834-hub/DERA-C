import { useCart } from "../context/CartContext";

export default function ProductCard({ id, imgUrl, title, price, onSelectProduct }) {
  const { addToCart } = useCart();

  const handleBuy = () => {
    addToCart({ id, imgUrl, title, price });
    if (onSelectProduct) onSelectProduct(id);
  };

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <img src={imgUrl} alt={title} loading="lazy" />
      </div>
      <div>
        <p className="product-title">{title}</p>
        <p className="product-price">{price}</p>
        <button type="button" className="buy-btn" onClick={handleBuy}>
          Buy now
        </button>
      </div>
    </article>
  );
}