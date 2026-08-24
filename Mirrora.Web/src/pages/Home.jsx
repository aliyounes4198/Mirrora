import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero.png";
import {
  getCategories,
  getProducts,
  onlyActive,
  primaryImage,
} from "../api.js";

// LED and Events are not "styles" — they are handled as a
// feature filter and a separate experience, respectively.
// Full-Length and Bathroom are excluded from this grid per
// the current Explore-by-Style design direction.
const STYLE_EXCLUDE_NAMES = [
  "led mirrors",
  "events",
  "full-length mirrors",
  "bathroom mirrors",
];

function Home() {
  const [categories, setCategories] = useState([]);
  const [featuredProduct, setFeaturedProduct] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const [categoriesData, productsData] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);

        if (!isMounted) return;

        setCategories(
          categoriesData.filter(
            (category) =>
              category.isActive &&
              !STYLE_EXCLUDE_NAMES.includes(
                category.name.trim().toLowerCase()
              )
          )
        );

        const active = onlyActive(productsData);
        const featured = active.find((product) => product.isFeatured);
        const withImage = active.find(
          (product) => primaryImage(product) !== null
        );

        setFeaturedProduct(featured || withImage || active[0] || null);
      } catch (error) {
        console.error(error);
        if (isMounted) {
          setLoadError("Could not load the collection right now.");
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="small-title">PREMIUM MIRROR HOUSE</p>

          <h2>
            Reflect <span>Elegance</span>
          </h2>

          <p className="hero-text">
            Handcrafted mirrors for homes, hotels, and events —
            frameless, framed, illuminated, or built entirely to
            your own dimensions.
          </p>

          <div className="hero-buttons">
            <Link to="/collection" className="button primary">
              Browse Collection
            </Link>
            <Link to="/custom" className="button secondary">
              Design Custom
            </Link>
          </div>
        </div>
      </section>

      {/* TWO PATHS: CUSTOM VS READY-MADE */}
      <section className="paths">
        <div className="path-card custom-path">
          <div>
            <p>MADE FOR YOU</p>
            <h2>Custom Mirrors</h2>
            <p>
              Choose your dimensions, shape, frame, and finish.
              We build it to your exact specification.
            </p>
            <Link to="/custom" className="outline-button">
              Start Designing
            </Link>
          </div>
        </div>

        <div className="path-card ready-path">
          <div>
            <p>READY TO OWN</p>
            <h2>The Collection</h2>
            <p>
              Explore our existing range of frameless, framed,
              and decorative mirrors, ready to buy or rent.
            </p>
            <Link to="/collection" className="outline-button">
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* EXPLORE BY STYLE */}
      <section className="categories">
        <div className="section-heading">
          <p>THE COLLECTION</p>
          <h2>Explore by Style</h2>
        </div>

        {loadError && <p className="hero-text">{loadError}</p>}

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/collection?category=${category.id}`}
              className="category-card"
            >
              <div
                className="category-placeholder"
                style={
                  category.imageUrl
                    ? {
                        backgroundImage: `linear-gradient(transparent, rgba(0,0,0,0.85)), url(${category.imageUrl})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              >
                <span>{category.name}</span>
              </div>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCT */}
      {featuredProduct && (
        <section className="featured">
          <div className="featured-image">
            <img
              src={primaryImage(featuredProduct) || heroImage}
              alt={featuredProduct.name}
            />
          </div>

          <div className="featured-info">
            <p>FEATURED PIECE</p>
            <h2>{featuredProduct.name}</h2>
            <h3>${featuredProduct.price}</h3>
            <p>
              {featuredProduct.description ||
                "A statement mirror from our current collection."}
            </p>
            <Link
              to={`/product/${featuredProduct.id}`}
              className="button primary"
              style={{ marginTop: "30px", display: "inline-block" }}
            >
              View Details
            </Link>
          </div>
        </section>
      )}

      {/* EVENTS TEASER */}
      <section className="events">
        <div className="events-content">
          <p className="small-title">FOR YOUR OCCASION</p>
          <h2>
            Mirrors for <span>Events</span>
          </h2>
          <p>
            From weddings to showrooms, rent statement mirrors for
            your next event.
          </p>

          <div className="event-buttons">
            <Link to="/events" className="button primary">
              Explore Events
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
