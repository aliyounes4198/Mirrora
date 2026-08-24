import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, onlyActive, primaryImage } from "../api.js";

function EventsPage() {
  const [products, setProducts] = useState([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const data = await getProducts();

        if (!isMounted) return;

        // Events can reuse the same mirrors as the normal collection.
        // We surface anything available for rent, plus anything
        // explicitly categorized as "Events".
        const eligible = onlyActive(data).filter(
          (product) =>
            product.isForRent ||
            (product.category || "").trim().toLowerCase() === "events"
        );

        setProducts(eligible);
      } catch (error) {
        console.error(error);
        if (isMounted) {
          setLoadError("Could not load event mirrors right now.");
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="events-page">
      <div className="events-page-hero">
        <p className="small-title">FOR YOUR OCCASION</p>
        <h2>
          Mirrors for <span>Events</span>
        </h2>
        <p className="hero-text">
          Statement mirrors for weddings, showrooms, and private
          events. Explore a piece to see rental and purchase
          options.
        </p>
      </div>

      {loadError && <p className="hero-text">{loadError}</p>}

      <div className="product-grid">
        {products.length === 0 ? (
          <p className="hero-text">
            No event mirrors are available right now.
          </p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-card-image">
                {primaryImage(product) ? (
                  <img
                    src={primaryImage(product)}
                    alt={product.name}
                  />
                ) : (
                  <div className="product-card-placeholder">
                    <span>{product.name}</span>
                  </div>
                )}
              </div>

              <div className="product-card-info">
                <h3>{product.name}</h3>
                <p>{product.category || "Mirror"}</p>

                <Link
                  to={`/product/${product.id}`}
                  className="outline-button"
                  style={{ marginTop: "15px", display: "inline-block" }}
                >
                  Explore
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default EventsPage;
