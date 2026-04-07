import { useEffect, useState } from 'react';

const apiBaseUrl = '/api';

function App() {
  const [health, setHealth] = useState(null);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadData() {
      const [healthRes, productsRes] = await Promise.all([
        fetch(`${apiBaseUrl}/health`),
        fetch(`${apiBaseUrl}/products`)
      ]);

      setHealth(await healthRes.json());
      setProducts(await productsRes.json());
    }

    loadData().catch(() => {
      setMessage('Unable to connect to backend. Start the Spring Boot server and refresh.');
    });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${apiBaseUrl}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: Number(form.price)
        })
      });

      if (!response.ok) {
        let errorMessage = `Failed to create product (${response.status}).`;

        try {
          const errorBody = await response.json();

          if (errorBody.message) {
            errorMessage = errorBody.message;
          } else if (errorBody.error) {
            errorMessage = `${errorBody.error} (${response.status})`;
          }
        } catch {
          const errorText = await response.text();

          if (errorText) {
            errorMessage = errorText;
          }
        }

        setMessage(errorMessage);
        return;
      }

      const created = await response.json();
      setProducts((current) => [...current, created]);
      setForm({ name: '', description: '', price: '' });
      setMessage('Product created successfully.');
    } catch {
      setMessage('Unable to reach backend while creating product.');
    }
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">Full-Stack Deployment</p>
        <h1>Production Demo</h1>
        <div className="status-row">
          <span className="badge">{health?.status ? `API ${health.status}` : 'Checking API...'}</span>
          <span className="badge muted">{apiBaseUrl}</span>
        </div>
      </section>

      <section className="panel-grid">
        <article className="panel">
          <h2>Add Product</h2>
          <form onSubmit={handleSubmit} className="product-form">
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Product name"
              required
            />
            <input
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Description"
              required
            />
            <input
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={(event) => setForm({ ...form, price: event.target.value })}
              placeholder="Price"
              required
            />
            <button type="submit">Create Product</button>
          </form>
          {message ? <p className="message">{message}</p> : null}
        </article>

        <article className="panel">
          <h2>Available Products</h2>
          <div className="product-list">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong>Rs. {product.price}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

export default App;
