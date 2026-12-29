import { useState } from "react";
import { useCart } from "../../context/CartContext";

const PIZZA_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#ffedd5"/>
      <circle cx="300" cy="200" r="115" fill="#ea580c" opacity="0.3"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="38" fill="#9a3412">Pizza</text>
    </svg>`
  );

const PIZZA_IMAGE_URL =
  "https://images.pexels.com/photos/35609608/pexels-photo-35609608.jpeg";

const PIZZAS = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    price: 10.99,
    image: PIZZA_IMAGE_URL,
  },
  {
    id: "pepperoni-pizza",
    title: "Pepperoni Pizza",
    price: 12.49,
    image: PIZZA_IMAGE_URL,
  },
  {
    id: "bbq-chicken-pizza",
    title: "BBQ Chicken Pizza",
    price: 13.29,
    image: PIZZA_IMAGE_URL,
  },
  {
    id: "four-cheese-pizza",
    title: "Four Cheese Pizza",
    price: 12.99,
    image: PIZZA_IMAGE_URL,
  },
];

export default function Pizza() {
  const [selected, setSelected] = useState(null);
  const [failedIds, setFailedIds] = useState({});
  const { addToCart, setIsOpen } = useCart();

  const getSrc = (pizza) =>
    failedIds[pizza.id] || !pizza.image ? PIZZA_PLACEHOLDER : pizza.image;

  const handleImageError = (id) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleBuyNow = (e, pizza) => {
    e.stopPropagation();
    addToCart({
      id: pizza.id,
      title: pizza.title,
      price: pizza.price,
      image: getSrc(pizza),
    });
    setIsOpen(true);
  };

  return (
    <section className="bg-amber-500 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Pizza</h2>
        {selected && (
          <div className="flex items-center gap-2 bg-white/95 text-slate-900 px-3 py-1 rounded-full text-sm">
            <img
              src={getSrc(selected)}
              alt={selected.title}
              onError={() => handleImageError(selected.id)}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span>{selected.title}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PIZZAS.map((pizza) => {
          const src = getSrc(pizza);
          return (
            <div
              key={pizza.id}
              onClick={() => setSelected(pizza)}
              className="bg-white rounded-lg p-3 flex flex-col gap-2 cursor-pointer shadow-sm"
            >
              <div className="w-full h-44 overflow-hidden rounded-md bg-orange-50">
                <img
                  src={src}
                  alt={pizza.title}
                  loading="lazy"
                  onError={() => handleImageError(pizza.id)}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-slate-900">{pizza.title}</h3>
              <p className="text-sm text-slate-600">${pizza.price.toFixed(2)}</p>
              <button
                type="button"
                onClick={(e) => handleBuyNow(e, pizza)}
                className="mt-auto bg-slate-800 text-white text-sm py-2 rounded-md hover:bg-slate-700"
              >
                Buy now
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}