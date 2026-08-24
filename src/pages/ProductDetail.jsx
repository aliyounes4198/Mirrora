import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getProduct,
  submitOrder,
  whatsappLink,
  BUSINESS_CONTACT,
} from "../api.js";

const initialContact = {
  name: "",
  phone: "",
  email: "",
  notes: "",
};

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [loadError, setLoadError] = useState("");

  const [orderType, setOrderType] = useState(null); // "Buy" | "Rent" | null
  const [contact, setContact] = useState(initialContact);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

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

  const updateContact = (field, value) => {
    setContact((previous) => ({ ...previous, [field]: value }));
    setSubmitMessage("");
    setSubmitError("");
  };

  const startOrder = (type) => {
    setOrderType(type);
    setSubmitMessage("");
    setSubmitError("");
  };

  const handleSubmitOrder = async () => {
    setSubmitError("");

    if (!contact.name.trim() || !contact.phone.trim()) {
      setSubmitError("Please enter your name and phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitOrder({
        ProductId: product.id,
        OrderType: orderType,
        CustomerName: contact.name.trim(),
        Phone: contact.phone.trim(),
        Email: contact.email.trim() || null,
        Notes: contact.notes.trim() || null,
      });

      setSubmitMessage(
        `Your ${orderType.toLowerCase()} request has been sent to MIRRORA. We'll contact you shortly.`
      );
      setContact(initialContact);
      setOrderType(null);
    } catch (error) {
      console.error(error);
      setSubmitError(
        error.message || "Could not send your request right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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

          {!orderType ? (
            <div className="hero-buttons">
              {product.isForSale && (
                <button
                  className="button primary"
                  onClick={() => startOrder("Buy")}
                >
                  Buy This Mirror
                </button>
              )}

              {product.isForRent && (
                <button
                  className="button secondary"
                  onClick={() => startOrder("Rent")}
                >
                  Rent This Mirror
                </button>
              )}

              <a
                href={whatsappLink(
                  `Hi, I'm interested in ${product.name}.`
                )}
                className="button secondary"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          ) : (
            <div className="custom-contact">
              <p className="small-title">
                {orderType.toUpperCase()} — YOUR DETAILS
              </p>

              <label className="filter-group">
                <span>Full Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  value={contact.name}
                  onChange={(event) =>
                    updateContact("name", event.target.value)
                  }
                />
              </label>

              <label className="filter-group">
                <span>Phone Number</span>
                <input
                  type="tel"
                  placeholder="e.g. 03 123 456"
                  value={contact.phone}
                  onChange={(event) =>
                    updateContact("phone", event.target.value)
                  }
                />
              </label>

              <label className="filter-group">
                <span>Email (optional)</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={contact.email}
                  onChange={(event) =>
                    updateContact("email", event.target.value)
                  }
                />
              </label>

              <label className="filter-group">
                <span>Notes (optional)</span>
                <input
                  type="text"
                  placeholder="Anything else we should know"
                  value={contact.notes}
                  onChange={(event) =>
                    updateContact("notes", event.target.value)
                  }
                />
              </label>

              {submitError && <p className="hero-text">{submitError}</p>}
              {submitMessage && (
                <p className="hero-text" style={{ color: "#cfc5b8" }}>
                  {submitMessage}
                </p>
              )}

              <div className="hero-buttons">
                <button
                  className="button primary"
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Sending..."
                    : `Confirm ${orderType} Request`}
                </button>

                <button
                  className="outline-button"
                  onClick={() => setOrderType(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {submitMessage && !orderType && (
            <p className="hero-text" style={{ color: "#cfc5b8" }}>
              {submitMessage}
            </p>
          )}

          {!product.isForSale && !product.isForRent && (
            <p className="hero-text" style={{ marginTop: "20px" }}>
              This mirror is not currently available for purchase
              or rent. Contact us at {BUSINESS_CONTACT.email} to
              ask about it.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
