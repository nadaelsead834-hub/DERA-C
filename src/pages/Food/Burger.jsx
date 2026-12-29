import { useState } from "react";
import { useCart } from "../../context/CartContext";

const BURGER_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#fef3c7"/>
      <circle cx="300" cy="200" r="115" fill="#f59e0b" opacity="0.3"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="38" fill="#92400e">Burger</text>
    </svg>`
  );

const BURGER_IMAGE_URL =
  "https://images.pexels.com/photos/7816894/pexels-photo-7816894.jpeg";

const BURGERS = [
  {
    id: "classic-beef-burger",
    title: "Classic Beef Burger",
    price: 7.99,
    image: BURGER_IMAGE_URL,
  },
  {
    id: "double-cheese-burger",
    title: "Double Cheese Burger",
    price: 9.49,
    image: BURGER_IMAGE_URL,
  },
  {
    id: "crispy-chicken-burger",
    title: "Crispy Chicken Burger",
    price: 8.29,
    image: BURGER_IMAGE_URL,
  },
  {
    id: "smoky-bbq-burger",
    title: "Smoky BBQ Burger",
    price: 9.99,
    image: BURGER_IMAGE_URL,
  },
];

export default function Burger() {
  const [selected, setSelected] = useState(null);
  const [failedIds, setFailedIds] = useState({});
  const { addToCart, setIsOpen } = useCart();

  const getSrc = (burger) =>
    failedIds[burger.id] || !burger.image ? BURGER_PLACEHOLDER : burger.image;

  const handleImageError = (id) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleBuyNow = (e, burger) => {
    e.stopPropagation();
    addToCart({
      id: burger.id,
      title: burger.title,
      price: burger.price,
      image: getSrc(burger),
    });
    setIsOpen(true);
  };

  return (
    <section className="bg-amber-500 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Burger</h2>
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
        {BURGERS.map((burger) => {
          const src = getSrc(burger);
          return (
            <div
              key={burger.id}
              onClick={() => setSelected(burger)}
              className="bg-white rounded-lg p-3 flex flex-col gap-2 cursor-pointer shadow-sm"
            >
              <div className="w-full h-44 overflow-hidden rounded-md bg-amber-50">
                <img
                  src={src}
                  alt={burger.title}
                  loading="lazy"
                  onError={() => handleImageError(burger.id)}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-slate-900">{burger.title}</h3>
              <p className="text-sm text-slate-600">${burger.price.toFixed(2)}</p>
              <button
                type="button"
                onClick={(e) => handleBuyNow(e, burger)}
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