import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import ProductCard from "../components/ProductCard";

const extraCategories = [
  "mens-watches",
  "womens-watches",
  "fragrances",
  "sunglasses",
  "womens-jewellery",
  "womens-bags",
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const mainRes = await fetch("https://dummyjson.com/products?limit=20");
        const mainData = await mainRes.json();
        const baseList = mainData.products ?? [];

        const catResponses = await Promise.all(
          extraCategories.map((cat) =>
            fetch(`https://dummyjson.com/products/category/${cat}?limit=6`)
              .then((r) => (r.ok ? r.json() : { products: [] }))
              .catch(() => ({ products: [] }))
          )
        );

        const extraList = catResponses.flatMap((d) => d.products ?? []);
        const merged = [...baseList.slice(0, 4), ...extraList, ...baseList.slice(4)];

        // إزالة التكرار بالـ id وتحديد العدد لحد 40 منتج
        const uniqueMap = new Map();
        for (const item of merged) {
          if (!uniqueMap.has(item.id)) {
            uniqueMap.set(item.id, item);
          }
          if (uniqueMap.size >= 40) break;
        }

        if (active) {
          setProducts(Array.from(uniqueMap.values()));
        }
      } catch {
        // تجاهل الخطأ المؤقت للشبكة
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="hero-banner">
      <div className="hero-title-wrap">
        <div className="hero-title-box">
          <span>Products</span>
          <Package size={18} />
        </div>
      </div>

      {loading ? (
        <p style={{ color: "#fff", textAlign: "center", padding: "16px 0" }}>
          Loading products...
        </p>
      ) : (
        <div className="products-row">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              imgUrl={product.thumbnail}
              title={product.title}
              price={product.price}
              onSelectProduct={setSelectedId}
            />
          ))}
        </div>
      )}

      {selectedId && (
        <p style={{ color: "#fff", textAlign: "center", marginTop: 14, fontSize: 13 }}>
          Selected product ID: {selectedId}
        </p>
      )}
    </section>
  );
}