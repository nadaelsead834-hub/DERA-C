import { useState } from "react";
import { useCart } from "../../context/CartContext";

const VERIFIED_DRINK_IMAGES = {
  latte:
    "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  juice:
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
  lemonade:
    "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=800&q=80",
  cola:
    "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80",
};

const DRINKS = [
  // الصف 1
  { id: "iced-latte", title: "Iced Latte", price: 4.99, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "orange-juice", title: "Orange Juice", price: 3.99, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "lemonade", title: "Lemonade", price: 3.49, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "cola", title: "Cola", price: 2.49, image: VERIFIED_DRINK_IMAGES.cola },

  // الصف 2
  { id: "belgian-hot-chocolate", title: "Belgian Hot Chocolate", price: 5.49, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "salted-caramel-mocha", title: "Salted Caramel Mocha", price: 5.79, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "spanish-latte", title: "Spanish Latte", price: 5.29, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "double-espresso", title: "Double Espresso", price: 3.49, image: VERIFIED_DRINK_IMAGES.latte },

  // الصف 3
  { id: "ceremonial-iced-matcha", title: "Ceremonial Iced Matcha", price: 5.99, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "matcha-latte", title: "Matcha Latte", price: 5.49, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "moroccan-mint-tea", title: "Moroccan Mint Tea", price: 3.99, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "peach-hibiscus-tea", title: "Peach Hibiscus Tea", price: 4.49, image: VERIFIED_DRINK_IMAGES.juice },

  // الصف 4
  { id: "dark-chocolate-milkshake", title: "Dark Chocolate Milkshake", price: 6.29, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "madagascar-vanilla-shake", title: "Madagascar Vanilla Shake", price: 5.99, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "pistachio-frappe", title: "Pistachio Frappe", price: 6.49, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "oreo-cream-shake", title: "Oreo Cream Shake", price: 6.19, image: VERIFIED_DRINK_IMAGES.latte },

  // الصف 5
  { id: "classic-lime-mojito", title: "Classic Lime Mojito", price: 4.79, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "strawberry-mojito", title: "Strawberry Mojito", price: 4.99, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "passionfruit-sparkler", title: "Passionfruit Sparkler", price: 5.29, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "blue-lagoon-cooler", title: "Blue Lagoon Cooler", price: 5.19, image: VERIFIED_DRINK_IMAGES.lemonade },

  // الصف 6
  { id: "mango-passion-smoothie", title: "Mango Passion Smoothie", price: 5.69, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "mixed-berry-smoothie", title: "Mixed Berry Smoothie", price: 5.79, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "avocado-honey-shake", title: "Avocado Honey Shake", price: 6.29, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "pineapple-coconut-cooler", title: "Pineapple Coconut Cooler", price: 5.39, image: VERIFIED_DRINK_IMAGES.lemonade },

  // الصف 7
  { id: "fresh-pomegranate-juice", title: "Fresh Pomegranate Juice", price: 4.89, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "green-apple-detox", title: "Green Apple Detox", price: 4.59, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "watermelon-mint-juice", title: "Watermelon Mint Juice", price: 4.29, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "carrot-ginger-boost", title: "Carrot Ginger Boost", price: 4.49, image: VERIFIED_DRINK_IMAGES.juice },

  // الصف 8
  { id: "cold-brew-reserve", title: "Cold Brew Reserve", price: 4.99, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "hazelnut-iced-americano", title: "Hazelnut Iced Americano", price: 4.69, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "tiramisu-iced-latte", title: "Tiramisu Iced Latte", price: 5.89, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "affogato-espresso", title: "Affogato Espresso", price: 6.39, image: VERIFIED_DRINK_IMAGES.latte },

  // الصف 9
  { id: "spiced-chai-latte", title: "Spiced Chai Latte", price: 4.99, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "white-mocha-hot", title: "White Mocha Hot", price: 5.39, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "cinnamon-apple-cider", title: "Cinnamon Apple Cider", price: 4.79, image: VERIFIED_DRINK_IMAGES.juice },
  { id: "honey-ginger-latte", title: "Honey Ginger Latte", price: 5.09, image: VERIFIED_DRINK_IMAGES.latte },

  // الصف 10
  { id: "rosewater-iced-latte", title: "Rosewater Iced Latte", price: 5.59, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "saffron-cardamom-latte", title: "Saffron Cardamom Latte", price: 6.49, image: VERIFIED_DRINK_IMAGES.latte },
  { id: "sparkling-yuzu-tonic", title: "Sparkling Yuzu Tonic", price: 5.29, image: VERIFIED_DRINK_IMAGES.lemonade },
  { id: "royal-dates-milkshake", title: "Royal Dates Milkshake", price: 5.99, image: VERIFIED_DRINK_IMAGES.cola },
];

export default function Drinks() {
  const [selectedTitle, setSelectedTitle] = useState("");
  const { addToCart, setIsOpen } = useCart();

  const handleBuyNow = (e, drink) => {
    e.stopPropagation();
    addToCart({
      id: drink.id,
      title: drink.title,
      price: drink.price,
      image: drink.image,
    });
    setIsOpen(true);
  };

  return (
    <section className="bg-amber-500 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Drinks</h2>
        {selectedTitle && (
          <span className="text-sm bg-white/90 text-slate-900 px-3 py-1 rounded-full">
            {selectedTitle}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DRINKS.map((drink) => (
          <div
            key={drink.id}
            onClick={() => setSelectedTitle(drink.title)}
            className="bg-white rounded-lg p-3 flex flex-col gap-2 cursor-pointer shadow-sm"
          >
            <div className="w-full h-44 overflow-hidden rounded-md bg-white">
              <img
                src={drink.image}
                alt={drink.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = VERIFIED_DRINK_IMAGES.latte;
                }}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-semibold text-slate-900">{drink.title}</h3>
            <p className="text-sm text-slate-600">${drink.price.toFixed(2)}</p>
            <button
              type="button"
              onClick={(e) => handleBuyNow(e, drink)}
              className="mt-auto bg-slate-800 text-white text-sm py-2 rounded-md hover:bg-slate-700"
            >
              Buy now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}