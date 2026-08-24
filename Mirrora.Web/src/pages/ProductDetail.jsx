import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api.js";

function buildInquiryMailto(product, kind) {
  const subject = encodeURIComponent(
    `${kind} inquiry — ${product.name}`
  );

  const body = encodeURIComponent(
    `Hello MIRRORA,\n\nI would like to ${kind.toLowerCase()} the following mirror:\n\n` +
      `Name: ${product.name}\n` +
      `Price: $${product.price}\n` +
      (product.widthCm && product.heightCm
        ? `Dimensions: ${product.widthCm}cm x ${product.heightCm}cm\n`
        : "") +
      `\nPlease let me know the next steps.\n`
  );

  // Replace with the real MIRRORA business email once available.
  return `mailto:orders@mirrora.com?subject=${subject}&body=${body}`;
}

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const data = await getProduct(id);

        if (!isMounted) return;

        setProduct(data);

        const primary =
          data.images?.find((image) => image.isPrimary) ||
          data.images?.[0] ||
          null;

        setActiveImage(primary ? primary.imageUrl : null);
      } catch (error) {
        console.error(error);
        if (isMounted) {
          setLoadError("This mirror could not be found.");
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loadError) {
    return (
      <section className="product-detail">
        <p className="hero-text">{loadError}</p>
        <Link to="/collection" className="outline-button">
          Back to Collection
        </Link>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="product-detail">
        <p className="hero-text">Loading...</p>
      </section>
    );
  }

  return (
    <section className="product-detail">
      <div className="product-detail-layout">
        {/* GALLERY */}
        <div className="product-gallery">
          <div className="product-gallery-main">
            {activeImage ? (
              <img src={activeImage} alt={product.name} />
            ) : (
              <div className="product-card-placeholder">
                <span>{product.name}</span>
              </div>
            )}
          </div>

          {product.images && product.images.length > 1 && (
            <div className="product-gallery-thumbs">
              {product.images.map((image) => (
                <button
                  key={image.id}
                  className={
                    "product-gallery-thumb" +
                    (image.imageUrl === activeImage ? " active" : "")
                  }
                  onClick={() => setActiveImage(image.imageUrl)}
                >
                  <img src={image.imageUrl} alt={product.name} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="product-detail-info">
          <p className="small-title">
            {product.category || "Mirror"}
          </p>

          <h2>{product.name}</h2>

          <p className="product-detail-price">${product.price}</p>

          {product.description && (
            <p className="hero-text">{product.description}</p>
          )}

          <div className="product-spec-list">
            {product.shape && (
              <div className="product-spec">
                <span>Shape</span>
                <span>{product.shape}</span>
              </div>
            )}

            {product.frame && (
              <div className="product-spec">
                <span>Frame</span>
                <span>{product.frame}</span>
              </div>
            )}

            {(product.widthCm || product.heightCm) && (
              <div className="product-spec">
                <span>Dimensions</span>
                <span>
                  {product.widthCm || "?"}cm x{" "}
                  {product.heightCm || "?"}cm
                </span>
              </div>
            )}

            <div className="product-spec">
              <span>LED</span>
              <span>{product.hasLed ? "Yes" : "No"}</span>
            </div>

            <div className="product-spec">
              <span>Availability</span>
              <span>
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "Made to order"}
              </span>
            </div>
          </div>

          <div className="hero-buttons">
            {product.isForSale && (
              <a
                href={buildInquiryMailto(product, "Buy")}
                className="button primary"
              >
                Buy This Mirror
              </a>
            )}

            {product.isForRent && (
              <a
                href={buildInquiryMailto(product, "Rent")}
                className="button secondary"
              >
                Rent This Mirror
              </a>
            )}
          </div>

          {!product.isForSale && !product.isForRent && (
            <p className="hero-text" style={{ marginTop: "20px" }}>
              This mirror is not currently available for purchase
              or rent. Contact us to ask about it.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
