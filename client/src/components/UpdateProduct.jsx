import { useEffect, useState } from 'react';
import './css/UpdateProduct.css';

const UpdateProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [company, setCompany] = useState('');
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  const getUserId = () => {
    const savedUser = localStorage.getItem('user');
    const user = savedUser ? JSON.parse(savedUser) : null;
    return user?.data?.id;
  };

  const fetchProducts = async () => {
    const userId = getUserId();

    if (!userId) {
      setError('Please login to manage products');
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

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setPrice('');
    setCategory('');
    setCompany('');
    setImage(null);
    setCurrentImage('');
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setCategory(product.category);
    setCompany(product.company);
    setCurrentImage(product.image || '');
    setImage(null);
    setError('');
    setSuccess('');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    const userId = getUserId();

    if (!userId) {
      setError('Please login to update products');
      setSubmitting(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('company', company);
      formData.append('userId', userId);

      if (image) {
        formData.append('image', image);
      }

      const response = await fetch(`/api/products/${editingId}`, {
        method: 'PUT',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update product');
      }

      setSuccess(data.message);
      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (product) => {
    setDeleteTarget({ id: product._id, name: product.name });
  };

  const closeDeleteModal = () => {
    if (!deleting) {
      setDeleteTarget(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    const { id } = deleteTarget;
    setDeleting(true);
    setError('');
    setSuccess('');

    const userId = getUserId();

    if (!userId) {
      setError('Please login to delete products');
      setDeleting(false);
      setDeleteTarget(null);
      return;
    }

    try {
      const response = await fetch(`/api/products/${id}?userId=${userId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete product');
      }

      setSuccess(data.message);

      if (editingId === id) {
        resetForm();
      }

      setDeleteTarget(null);
      fetchProducts();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <p className="update-status">Loading products...</p>;
  }

  return (
    <div className="update-page">
      <h2>Update Product</h2>

      {error && <p className="update-message update-error">{error}</p>}
      {success && <p className="update-message update-success">{success}</p>}

      {editingId && (
        <form className="update-form" onSubmit={handleUpdate}>
          <h3>Edit Product</h3>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product Name"
            required
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            min="0"
            required
          />
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category"
            required
          />
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
            required
          />

          {currentImage && (
            <img src={currentImage} alt="Current product" className="update-current-image" />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className="update-form-actions">
            <button type="submit" disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Product'}
            </button>
            <button type="button" className="update-cancel-btn" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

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
        <p className="update-status">No products found.</p>
      ) : filteredProducts.length === 0 ? (
        <p className="update-status">No products match your search.</p>
      ) : (
        <div className="update-list">
          {filteredProducts.map((product) => (
            <div key={product._id} className="update-card">
              {product.image && (
                <img src={product.image} alt={product.name} className="update-card-image" />
              )}
              <h3>{product.name}</h3>
              <p><span>Price:</span> ${product.price}</p>
              <p><span>Category:</span> {product.category}</p>
              <p><span>Company:</span> {product.company}</p>
              <div className="update-card-actions">
                <button type="button" onClick={() => handleEdit(product)}>
                  Edit
                </button>
                <button type="button" className="update-delete-btn" onClick={() => handleDeleteClick(product)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteTarget && (
        <div className="delete-modal-overlay" onClick={closeDeleteModal}>
          <div
            className="delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="delete-modal-title">Delete Product</h3>
            <p>
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action
              cannot be undone.
            </p>
            <div className="delete-modal-actions">
              <button type="button" className="delete-modal-cancel" onClick={closeDeleteModal} disabled={deleting}>
                Cancel
              </button>
              <button type="button" className="delete-modal-confirm" onClick={confirmDelete} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateProduct;
