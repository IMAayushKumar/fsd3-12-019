import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resp = await fetch("https://dummyjson.com/products");
        if (!resp.ok) {
          throw new Error("Products could not be fetched");
        }
        const data = await resp.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <p className="status-message">Loading products...</p>;
  }

  if (error) {
    return <p className="status-message error-message">{error}</p>;
  }

  return (
    <main className="products-page">
      <h1>{products.length} Products</h1>
      <section className="product-grid">
        {products.map((item) => (
          <Product {...item} key={item.id} />
        ))}
      </section>
    </main>
  );
};
export default ProductList;
