import Product from "./Product";
import { use, Suspense } from "react";
import { ErrorBoundary } from "react";

const ProductList19 = () => {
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
    <ErrorBoundary fallback={<h3>Something went wrong </h3>}>
      <Suspense fallback={<h2>Loading Products.....</h2>}>
        <ProductList19 />
      </Suspense>
    </ErrorBoundary>
  );
};
export default ProductList19;
