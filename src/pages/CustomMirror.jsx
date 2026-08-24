import { useEffect, useState } from "react";
import {
  calculatePrice,
  getDeliveryZones,
  getShapes,
  submitCustomOrderRequest,
} from "../api.js";

const initialForm = {
  widthCm: "",
  heightCm: "",
  shapeId: "",
  includeLed: false,
  includeFrame: false,
  deliveryZoneId: "",
};

const initialContact = {
  name: "",
  phone: "",
  email: "",
  notes: "",
};

function buildInquiryMailto(form, shapeName, result) {
  const subject = encodeURIComponent("Custom Mirror Request");

  const body = encodeURIComponent(
    `Hello MIRRORA,\n\nI would like to request a custom mirror:\n\n` +
      `Dimensions: ${form.widthCm}cm x ${form.heightCm}cm\n` +
      `Shape: ${shapeName || "Not specified"}\n` +
      `LED: ${form.includeLed ? "Yes" : "No"}\n` +
      `Frame: ${form.includeFrame ? "Yes" : "No"}\n` +
      (result ? `Estimated Total: $${result.total.toFixed(2)}\n` : "") +
      `\nPlease let me know the next steps.\n`
  );

  return `mailto:orders@mirrora.com?subject=${subject}&body=${body}`;
}

function CustomMirror() {
  const [shapes, setShapes] = useState([]);
  const [deliveryZones, setDeliveryZones] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [contact, setContact] = useState(initialContact);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const [shapesData, zonesData] = await Promise.all([
          getShapes(),
          getDeliveryZones(),
        ]);

        if (!isMounted) return;

        setShapes(shapesData.filter((s) => s.isActive));
        setDeliveryZones(zonesData.filter((z) => z.isActive));
      } catch (err) {
        console.error(err);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setResult(null);
    setSubmitMessage("");
  };

  const updateContact = (field, value) => {
    setContact((previous) => ({ ...previous, [field]: value }));
    setSubmitMessage("");
  };

  const handleCalculate = async () => {
    setError("");

    const width = Number(form.widthCm);
    const height = Number(form.heightCm);

    if (!width || width <= 0 || !height || height <= 0) {
      setError("Please enter a valid width and height.");
      return;
    }

    setIsCalculating(true);

    try {
      const payload = {
        WidthCm: width,
        HeightCm: height,
        IncludeLed: form.includeLed,
        IncludeFrame: form.includeFrame,
        DeliveryZoneId: form.deliveryZoneId
          ? Number(form.deliveryZoneId)
          : null,
      };

      const data = await calculatePrice(payload);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(
        err.message || "Could not calculate pricing right now."
      );
    } finally {
      setIsCalculating(false);
    }
  };

  const selectedShapeName =
    shapes.find((shape) => String(shape.id) === form.shapeId)?.name ||
    "";

  const selectedZoneName =
    deliveryZones.find(
      (zone) => String(zone.id) === form.deliveryZoneId
    )?.name || "";

  const handleSubmitRequest = async () => {
    setSubmitError("");
    setSubmitMessage("");

    if (!result) {
      setSubmitError("Please calculate a price first.");
      return;
    }

    if (!contact.name.trim() || !contact.phone.trim()) {
      setSubmitError("Please enter your name and phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitCustomOrderRequest({
        CustomerName: contact.name.trim(),
        Phone: contact.phone.trim(),
        Email: contact.email.trim() || null,
        Notes: contact.notes.trim() || null,
        WidthCm: Number(form.widthCm),
        HeightCm: Number(form.heightCm),
        ShapeName: selectedShapeName || null,
        IncludeLed: form.includeLed,
        IncludeFrame: form.includeFrame,
        DeliveryZoneName: selectedZoneName || null,
        EstimatedTotal: result.total,
      });

      setSubmitMessage(
        "Your request has been sent to MIRRORA. We'll contact you shortly."
      );
    } catch (err) {
      console.error(err);
      setSubmitError(
        err.message || "Could not send your request right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="custom-page">
      <div className="section-heading">
        <p>MADE FOR YOU</p>
        <h2>Design a Custom Mirror</h2>
      </div>

      <div className="custom-layout">
        {/* FORM */}
        <div className="custom-form">
          <label className="filter-group">
            <span>Width (cm)</span>
            <input
              type="number"
              placeholder="e.g. 120"
              value={form.widthCm}
              onChange={(event) =>
                updateField("widthCm", event.target.value)
              }
            />
          </label>

          <label className="filter-group">
            <span>Height (cm)</span>
            <input
              type="number"
              placeholder="e.g. 80"
              value={form.heightCm}
              onChange={(event) =>
                updateField("heightCm", event.target.value)
              }
            />
          </label>

          <label className="filter-group">
            <span>Shape</span>
            <select
              value={form.shapeId}
              onChange={(event) =>
                updateField("shapeId", event.target.value)
              }
            >
              <option value="">Choose a shape</option>
              {shapes.map((shape) => (
                <option key={shape.id} value={shape.id}>
                  {shape.name}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-group">
            <span>Delivery Zone</span>
            <select
              value={form.deliveryZoneId}
              onChange={(event) =>
                updateField("deliveryZoneId", event.target.value)
              }
            >
              <option value="">No delivery</option>
              {deliveryZones.map((zone) => (
                <option key={zone.id} value={zone.id}>
                  {zone.name} (${zone.deliveryCost})
                </option>
              ))}
            </select>
          </label>

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={form.includeLed}
              onChange={(event) =>
                updateField("includeLed", event.target.checked)
              }
            />
            <span>Add LED lighting</span>
          </label>

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={form.includeFrame}
              onChange={(event) =>
                updateField("includeFrame", event.target.checked)
              }
            />
            <span>Add a frame</span>
          </label>

          {error && <p className="hero-text">{error}</p>}

          <button
            className="button primary"
            style={{ marginTop: "20px" }}
            onClick={handleCalculate}
            disabled={isCalculating}
          >
            {isCalculating ? "Calculating..." : "Calculate Price"}
          </button>
        </div>

        {/* RESULT + CONTACT + SUBMIT */}
        <div className="custom-result">
          {!result ? (
            <p className="hero-text">
              Enter your dimensions and calculate to see an
              estimated price breakdown.
            </p>
          ) : (
            <>
              <h3>Estimated Price</h3>

              <div className="product-spec-list">
                <div className="product-spec">
                  <span>Area</span>
                  <span>
                    {result.areaSquareMeters.toFixed(2)} m&sup2;
                  </span>
                </div>
                <div className="product-spec">
                  <span>Mirror</span>
                  <span>${result.mirrorPrice.toFixed(2)}</span>
                </div>
                <div className="product-spec">
                  <span>Labor</span>
                  <span>${result.laborCost.toFixed(2)}</span>
                </div>
                {form.includeLed && (
                  <div className="product-spec">
                    <span>LED</span>
                    <span>${result.ledCost.toFixed(2)}</span>
                  </div>
                )}
                {form.includeFrame && (
                  <div className="product-spec">
                    <span>Frame</span>
                    <span>${result.frameCost.toFixed(2)}</span>
                  </div>
                )}
                <div className="product-spec">
                  <span>Delivery</span>
                  <span>${result.deliveryCost.toFixed(2)}</span>
                </div>
              </div>

              <p className="product-detail-price">
                Total: ${result.total.toFixed(2)}
              </p>

              {/* CONTACT DETAILS */}
              <div className="custom-contact">
                <p className="small-title" style={{ marginTop: "10px" }}>
                  YOUR CONTACT DETAILS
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

                {submitError && (
                  <p className="hero-text">{submitError}</p>
                )}

                {submitMessage && (
                  <p
                    className="hero-text"
                    style={{ color: "#cfc5b8" }}
                  >
                    {submitMessage}
                  </p>
                )}

                <div className="hero-buttons">
                  <button
                    className="button primary"
                    onClick={handleSubmitRequest}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Request"}
                  </button>

                  <a
                    href={buildInquiryMailto(
                      form,
                      selectedShapeName,
                      result
                    )}
                    className="button secondary"
                  >
                    Email Us Directly
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default CustomMirror;

