import { useEffect, useState } from 'react';
import './css/Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  useEffect(() => {
    const fetchProducts = async () => {
      const savedUser = localStorage.getItem('user');
      const user = savedUser ? JSON.parse(savedUser) : null;
      const userId = user?.data?.id;

      if (!userId) {
        setError('Please login to view products');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/products?userId=${userId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch products');
        }

        setProducts(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p className="products-status">Loading products...</p>;
  }

  if (error) {
    return <p className="products-status products-error">{error}</p>;
  }

  return (
    <div className="products-page">
      <h2>Products</h2>

      {products.length > 0 && (
        <input
          type="text"
          className="product-search"
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      {products.length === 0 ? (
        <p className="products-status">No products found.</p>
      ) : filteredProducts.length === 0 ? (
        <p className="products-status">No products match your search.</p>
      ) : (
        <div className="products-list">
          {filteredProducts.map((product) => (
            <div key={product._id} className="product-card">
              {product.image && (
                <img src={product.image} alt={product.name} className="product-image" />
              )}
              <h3>{product.name}</h3>
              <p><span>Price:</span> ${product.price}</p>
              <p><span>Category:</span> {product.category}</p>
              <p><span>Company:</span> {product.company}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
