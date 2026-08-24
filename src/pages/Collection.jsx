import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  getCategories,
  getFrames,
  getProducts,
  getShapes,
  onlyActive,
  primaryImage,
} from "../api.js";

function Collection() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [shapes, setShapes] = useState([]);
  const [frames, setFrames] = useState([]);
  const [loadError, setLoadError] = useState("");

  const [categoryId, setCategoryId] = useState(
    searchParams.get("category") || ""
  );
  const [shapeId, setShapeId] = useState("");
  const [frameId, setFrameId] = useState("");
  const [ledOnly, setLedOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const [productsData, categoriesData, shapesData, framesData] =
          await Promise.all([
            getProducts(),
            getCategories(),
            getShapes(),
            getFrames(),
          ]);

        if (!isMounted) return;

        setProducts(onlyActive(productsData));
        setCategories(categoriesData.filter((c) => c.isActive));
        setShapes(shapesData.filter((s) => s.isActive));
        setFrames(framesData.filter((f) => f.isActive));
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

  // Keep the URL in sync with the category filter so links
  // from Home (?category=ID) work and are shareable.
  useEffect(() => {
    if (categoryId) {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (categoryId && String(product.categoryId) !== categoryId) {
        return false;
      }

      if (shapeId && String(product.shapeId) !== shapeId) {
        return false;
      }

      if (frameId && String(product.frameId) !== frameId) {
        return false;
      }

      if (ledOnly && !product.hasLed) {
        return false;
      }

      if (maxPrice && Number(product.price) > Number(maxPrice)) {
        return false;
      }

      return true;
    });
  }, [products, categoryId, shapeId, frameId, ledOnly, maxPrice]);

  const clearFilters = () => {
    setCategoryId("");
    setShapeId("");
    setFrameId("");
    setLedOnly(false);
    setMaxPrice("");
  };

  return (
    <section className="collection-page">
      <div className="section-heading">
        <p>THE COLLECTION</p>
        <h2>Browse Mirrors</h2>
      </div>

      {loadError && <p className="hero-text">{loadError}</p>}

      <div className="collection-layout">
        {/* FILTERS */}
        <aside className="filters">
          <div className="filter-group">
            <label>Category</label>
            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Shape</label>
            <select
              value={shapeId}
              onChange={(event) => setShapeId(event.target.value)}
            >
              <option value="">All shapes</option>
              {shapes.map((shape) => (
                <option key={shape.id} value={shape.id}>
                  {shape.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Frame</label>
            <select
              value={frameId}
              onChange={(event) => setFrameId(event.target.value)}
            >
              <option value="">All frames</option>
              {frames.map((frame) => (
                <option key={frame.id} value={frame.id}>
                  {frame.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Max Price</label>
            <input
              type="number"
              placeholder="Any"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            />
          </div>

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={ledOnly}
              onChange={(event) => setLedOnly(event.target.checked)}
            />
            <span>LED only</span>
          </label>

          <button className="outline-button" onClick={clearFilters}>
            Clear Filters
          </button>
        </aside>

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p className="hero-text">
              No mirrors match these filters yet.
            </p>
          ) : (
            filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="product-card"
              >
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

                  {product.hasLed && (
                    <span className="led-badge">LED</span>
                  )}
                </div>

                <div className="product-card-info">
                  <h3>{product.name}</h3>
                  <p>{product.category || "Mirror"}</p>
                  <p className="product-card-price">
                    ${product.price}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Collection;
