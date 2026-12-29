import { useState } from "react";
import { useCart } from "../../context/CartContext";

const SALAD_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="#dcfce7"/>
      <circle cx="300" cy="200" r="115" fill="#16a34a" opacity="0.3"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="38" fill="#166534">Salad</text>
    </svg>`
  );

const SALAD_IMAGE_URL =
  "https://images.pexels.com/photos/36934955/pexels-photo-36934955.jpeg";

const SALADS = [
  {
    id: "caesar-salad",
    title: "Caesar Salad",
    price: 7.49,
    image: SALAD_IMAGE_URL,
  },
  {
    id: "greek-salad",
    title: "Greek Salad",
    price: 7.99,
    image: SALAD_IMAGE_URL,
  },
  {
    id: "cobb-salad",
    title: "Cobb Salad",
    price: 8.99,
    image: SALAD_IMAGE_URL,
  },
  {
    id: "quinoa-avocado-salad",
    title: "Quinoa Avocado Salad",
    price: 8.49,
    image: SALAD_IMAGE_URL,
  },
];

export default function Salad() {
  const [selected, setSelected] = useState(null);
  const [failedIds, setFailedIds] = useState({});
  const { addToCart, setIsOpen } = useCart();

  const getSrc = (salad) =>
    failedIds[salad.id] || !salad.image ? SALAD_PLACEHOLDER : salad.image;

  const handleImageError = (id) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleBuyNow = (e, salad) => {
    e.stopPropagation();
    addToCart({
      id: salad.id,
      title: salad.title,
      price: salad.price,
      image: getSrc(salad),
    });
    setIsOpen(true);
  };

  return (
    <section className="bg-amber-500 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Salad</h2>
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
        {SALADS.map((salad) => {
          const src = getSrc(salad);
          return (
            <div
              key={salad.id}
              onClick={() => setSelected(salad)}
              className="bg-white rounded-lg p-3 flex flex-col gap-2 cursor-pointer shadow-sm"
            >
              <div className="w-full h-44 overflow-hidden rounded-md bg-green-50">
                <img
                  src={src}
                  alt={salad.title}
                  loading="lazy"
                  onError={() => handleImageError(salad.id)}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-slate-900">{salad.title}</h3>
              <p className="text-sm text-slate-600">${salad.price.toFixed(2)}</p>
              <button
                type="button"
                onClick={(e) => handleBuyNow(e, salad)}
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