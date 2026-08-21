import { useEffect, useState } from "react";
import {
  getCustomOrderRequests,
  updateCustomOrderRequestStatus,
  setFeaturedProduct,
  updateCategoryImage,
} from "./api.js";

const API_URL = "http://localhost:5079/api";

const emptyProductForm = {
  name: "",
  description: "",
  categoryId: "",
  shapeId: "",
  frameId: "",
  price: "",
  stock: "",
  widthCm: "",
  heightCm: "",
  hasLed: false,
  isForSale: true,
  isForRent: false,
};

function Admin() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");

  const [imageUrl, setImageUrl] = useState("");
  const [isPrimary, setIsPrimary] = useState(false);

  const [message, setMessage] = useState("");

  const [images, setImages] = useState([]);
  const [editingImage, setEditingImage] = useState(null);
  const [editImageUrl, setEditImageUrl] = useState("");
  const [editIsPrimary, setEditIsPrimary] = useState(false);

  // Product management
  const [categories, setCategories] = useState([]);
  const [shapes, setShapes] = useState([]);
  const [frames, setFrames] = useState([]);

  const [productForm, setProductForm] = useState(emptyProductForm);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productMessage, setProductMessage] = useState("");

  // Custom orders
  const [customRequests, setCustomRequests] = useState([]);
  const [requestsMessage, setRequestsMessage] = useState("");

  // Category images
  const [categoryImageId, setCategoryImageId] = useState("");
  const [categoryImageUrl, setCategoryImageUrl] = useState("");
  const [categoryImageMessage, setCategoryImageMessage] = useState("");

  // --------------------------------------------------
  // LOAD PRODUCTS
  // --------------------------------------------------

  const loadProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/Products`);

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error(error);
      setMessage("Could not load products.");
    }
  };

  // --------------------------------------------------
  // LOAD CATEGORIES / SHAPES / FRAMES
  // --------------------------------------------------

  const loadFormOptions = async () => {
    try {
      const [categoriesRes, shapesRes, framesRes] =
        await Promise.all([
          fetch(`${API_URL}/Categories`),
          fetch(`${API_URL}/Shapes`),
          fetch(`${API_URL}/Frames`),
        ]);

      const categoriesData = categoriesRes.ok
        ? await categoriesRes.json()
        : [];

      const shapesData = shapesRes.ok
        ? await shapesRes.json()
        : [];

      const framesData = framesRes.ok
        ? await framesRes.json()
        : [];

      console.log("CATEGORIES FROM API:", categoriesData);
      console.log("SHAPES FROM API:", shapesData);
      console.log("FRAMES FROM API:", framesData);

      setCategories(categoriesData);
      setShapes(shapesData.filter((s) => s.isActive));
      setFrames(framesData.filter((f) => f.isActive));
    } catch (error) {
      console.error("FORM OPTIONS ERROR:", error);

      setProductMessage(
        "Could not load categories/shapes/frames."
      );
    }
  };

  // --------------------------------------------------
  // LOAD PRODUCT IMAGES
  // --------------------------------------------------

  const loadImages = async (productId) => {
    if (!productId) {
      setImages([]);
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/Products/${productId}`
      );

      if (!response.ok) {
        throw new Error("Failed to load product");
      }

      const product = await response.json();

      setImages(product.images || []);
    } catch (error) {
      console.error(error);

      setImages([]);
      setMessage("Could not load product images.");
    }
  };

  // --------------------------------------------------
  // LOAD CUSTOM REQUESTS
  // --------------------------------------------------

  const loadCustomRequests = async () => {
    try {
      const data = await getCustomOrderRequests();

      setCustomRequests(data);
    } catch (error) {
      console.error(error);

      setRequestsMessage(
        "Could not load custom order requests."
      );
    }
  };

  // --------------------------------------------------
  // INITIAL LOAD
  // --------------------------------------------------

  useEffect(() => {
    loadProducts();
    loadFormOptions();
    loadCustomRequests();
  }, []);

  // --------------------------------------------------
  // PRODUCT SELECT
  // --------------------------------------------------

  const handleProductChange = (event) => {
    const productId = event.target.value;

    setSelectedProduct(productId);
    setMessage("");

    loadImages(productId);
  };

  // --------------------------------------------------
  // PRODUCT FORM CHANGE
  // --------------------------------------------------

  const handleProductFormChange = (field, value) => {
    setProductForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // --------------------------------------------------
  // RESET PRODUCT FORM
  // --------------------------------------------------

  const resetProductForm = () => {
    setProductForm(emptyProductForm);
    setEditingProductId(null);
  };

  // --------------------------------------------------
  // EDIT PRODUCT
  // --------------------------------------------------

  const startEditProduct = (product) => {
    setEditingProductId(product.id);

    setProductMessage("");

    setProductForm({
      name: product.name || "",
      description: product.description || "",
      categoryId: product.categoryId || "",
      shapeId: product.shapeId || "",
      frameId: product.frameId || "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      widthCm: product.widthCm ?? "",
      heightCm: product.heightCm ?? "",
      hasLed: !!product.hasLed,
      isForSale: !!product.isForSale,
      isForRent: !!product.isForRent,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // --------------------------------------------------
  // PRODUCT PAYLOAD
  // --------------------------------------------------

  const buildProductPayload = () => ({
    Name: productForm.name.trim(),

    Description:
      productForm.description.trim() || null,

    CategoryId: Number(productForm.categoryId),

    ShapeId: productForm.shapeId
      ? Number(productForm.shapeId)
      : null,

    FrameId: productForm.frameId
      ? Number(productForm.frameId)
      : null,

    Price: Number(productForm.price),

    Stock: Number(productForm.stock),

    WidthCm: productForm.widthCm
      ? Number(productForm.widthCm)
      : null,

    HeightCm: productForm.heightCm
      ? Number(productForm.heightCm)
      : null,

    HasLed: productForm.hasLed,

    IsForSale: productForm.isForSale,

    IsForRent: productForm.isForRent,
  });

  // --------------------------------------------------
  // SAVE PRODUCT
  // --------------------------------------------------

  const saveProduct = async () => {
    if (!productForm.name.trim()) {
      setProductMessage("Please enter a product name.");
      return;
    }

    if (!productForm.categoryId) {
      setProductMessage("Please choose a category.");
      return;
    }

    if (
      productForm.price === "" ||
      Number(productForm.price) < 0
    ) {
      setProductMessage("Please enter a valid price.");
      return;
    }

    if (
      productForm.stock === "" ||
      Number(productForm.stock) < 0
    ) {
      setProductMessage("Please enter a valid stock amount.");
      return;
    }

    const isEditing = editingProductId !== null;

    try {
      const response = await fetch(
        isEditing
          ? `${API_URL}/Products/${editingProductId}`
          : `${API_URL}/Products`,
        {
          method: isEditing ? "PUT" : "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(
            buildProductPayload()
          ),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
          errorText || "Failed to save product"
        );
      }

      setProductMessage(
        isEditing
          ? "Product updated successfully."
          : "Product created successfully."
      );

      resetProductForm();

      await loadProducts();
    } catch (error) {
      console.error(error);

      setProductMessage(
        error.message || "Could not save product."
      );
    }
  };

  // --------------------------------------------------
  // TOGGLE PRODUCT ACTIVE
  // --------------------------------------------------

  const toggleProductActive = async (product) => {
    const nextIsActive = !product.isActive;

    const confirmMessage = nextIsActive
      ? "Reactivate this product?"
      : "Deactivate this product? It will be hidden from customers.";

    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/Products/${product.id}/active`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            IsActive: nextIsActive,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to update product status"
        );
      }

      setProductMessage(
        nextIsActive
          ? "Product reactivated."
          : "Product deactivated."
      );

      await loadProducts();
    } catch (error) {
      console.error(error);

      setProductMessage(
        "Could not update product status."
      );
    }
  };

  // --------------------------------------------------
  // FEATURED PRODUCT
  // --------------------------------------------------

  const markAsFeatured = async (product) => {
    try {
      await setFeaturedProduct(product.id);

      setProductMessage(
        `"${product.name}" is now the featured piece.`
      );

      await loadProducts();
    } catch (error) {
      console.error(error);

      setProductMessage(
        "Could not set this product as featured."
      );
    }
  };

  // --------------------------------------------------
  // CUSTOM REQUEST STATUS
  // --------------------------------------------------

  const changeRequestStatus = async (
    request,
    status
  ) => {
    try {
      await updateCustomOrderRequestStatus(
        request.id,
        status
      );

      setRequestsMessage(
        `Marked as ${status}.`
      );

      await loadCustomRequests();
    } catch (error) {
      console.error(error);

      setRequestsMessage(
        "Could not update this request."
      );
    }
  };

  // --------------------------------------------------
  // SAVE CATEGORY IMAGE
  // --------------------------------------------------

  const saveCategoryImage = async () => {
    if (!categoryImageId) {
      setCategoryImageMessage(
        "Please choose a category."
      );
      return;
    }

    if (!categoryImageUrl.trim()) {
      setCategoryImageMessage(
        "Please enter an image URL."
      );
      return;
    }

    try {
      await updateCategoryImage(
        categoryImageId,
        categoryImageUrl.trim()
      );

      setCategoryImageMessage(
        "Category image saved."
      );

      setCategoryImageUrl("");
      setCategoryImageId("");

      await loadFormOptions();
    } catch (error) {
      console.error(error);

      setCategoryImageMessage(
        "Could not save the category image."
      );
    }
  };

  // --------------------------------------------------
  // ADD PRODUCT IMAGE
  // --------------------------------------------------

  const addImage = async () => {
    if (!selectedProduct) {
      setMessage("Please select a product.");
      return;
    }

    if (!imageUrl.trim()) {
      setMessage("Please enter an image URL.");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/Products/${selectedProduct}/images`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            ImageUrl: imageUrl.trim(),
            IsPrimary: isPrimary,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add image");
      }

      setMessage(
        "Image added successfully."
      );

      setImageUrl("");
      setIsPrimary(false);

      await loadImages(selectedProduct);
    } catch (error) {
      console.error(error);

      setMessage(
        "Could not add image."
      );
    }
  };

  // --------------------------------------------------
  // DELETE PRODUCT IMAGE
  // --------------------------------------------------

  const deleteImage = async (imageId) => {
    if (!window.confirm("Delete this image?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/Products/images/${imageId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to delete image"
        );
      }

      setMessage(
        "Image deleted successfully."
      );

      await loadImages(selectedProduct);
    } catch (error) {
      console.error(error);

      setMessage(
        "Could not delete image."
      );
    }
  };

  // --------------------------------------------------
  // EDIT PRODUCT IMAGE
  // --------------------------------------------------

  const editImage = async () => {
    if (!editingImage) {
      return;
    }

    if (!editImageUrl.trim()) {
      setMessage(
        "Please enter an image URL."
      );
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/Products/images/${editingImage.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            ImageUrl: editImageUrl.trim(),
            IsPrimary: editIsPrimary,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to edit image"
        );
      }

      setMessage(
        "Image updated successfully."
      );

      setEditingImage(null);
      setEditImageUrl("");
      setEditIsPrimary(false);

      await loadImages(selectedProduct);
    } catch (error) {
      console.error(error);

      setMessage(
        "Could not update image."
      );
    }
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div style={styles.page}>

      {/* HEADER */}

      <div style={styles.header}>
        <div>
          <h1 style={styles.logo}>
            MIRRORA
          </h1>

          <p style={styles.subtitle}>
            ADMIN PANEL
          </p>
        </div>
      </div>

      {/* PRODUCT MANAGEMENT */}

      <section style={styles.section}>
        <h2>
          {editingProductId
            ? "Edit Product"
            : "Create Product"}
        </h2>

        <label style={styles.label}>
          Name
        </label>

        <input
          type="text"
          placeholder="Mirror name"
          value={productForm.name}
          onChange={(event) =>
            handleProductFormChange(
              "name",
              event.target.value
            )
          }
          style={styles.input}
        />

        <label style={styles.label}>
          Description
        </label>

        <input
          type="text"
          placeholder="Short description"
          value={productForm.description}
          onChange={(event) =>
            handleProductFormChange(
              "description",
              event.target.value
            )
          }
          style={styles.input}
        />

        {/* CATEGORY DROPDOWN */}

        <label style={styles.label}>
          Category
        </label>

        <select
          value={productForm.categoryId}
          onChange={(event) =>
            handleProductFormChange(
              "categoryId",
              event.target.value
            )
          }
          style={styles.input}
        >
          <option value="">
            Choose a category
          </option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>

        <label style={styles.label}>
          Shape
        </label>

        <select
          value={productForm.shapeId}
          onChange={(event) =>
            handleProductFormChange(
              "shapeId",
              event.target.value
            )
          }
          style={styles.input}
        >
          <option value="">
            No shape selected
          </option>

          {shapes.map((shape) => (
            <option
              key={shape.id}
              value={shape.id}
            >
              {shape.name}
            </option>
          ))}
        </select>

        <label style={styles.label}>
          Frame
        </label>

        <select
          value={productForm.frameId}
          onChange={(event) =>
            handleProductFormChange(
              "frameId",
              event.target.value
            )
          }
          style={styles.input}
        >
          <option value="">
            No frame selected
          </option>

          {frames.map((frame) => (
            <option
              key={frame.id}
              value={frame.id}
            >
              {frame.name}
            </option>
          ))}
        </select>

        <label style={styles.label}>
          Price
        </label>

        <input
          type="number"
          placeholder="0.00"
          value={productForm.price}
          onChange={(event) =>
            handleProductFormChange(
              "price",
              event.target.value
            )
          }
          style={styles.input}
        />

        <label style={styles.label}>
          Stock
        </label>

        <input
          type="number"
          placeholder="0"
          value={productForm.stock}
          onChange={(event) =>
            handleProductFormChange(
              "stock",
              event.target.value
            )
          }
          style={styles.input}
        />

        <label style={styles.label}>
          Width (cm)
        </label>

        <input
          type="number"
          placeholder="e.g. 120"
          value={productForm.widthCm}
          onChange={(event) =>
            handleProductFormChange(
              "widthCm",
              event.target.value
            )
          }
          style={styles.input}
        />

        <label style={styles.label}>
          Height (cm)
        </label>

        <input
          type="number"
          placeholder="e.g. 80"
          value={productForm.heightCm}
          onChange={(event) =>
            handleProductFormChange(
              "heightCm",
              event.target.value
            )
          }
          style={styles.input}
        />

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            checked={productForm.hasLed}
            onChange={(event) =>
              handleProductFormChange(
                "hasLed",
                event.target.checked
              )
            }
          />

          <span>Has LED</span>
        </label>

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            checked={productForm.isForSale}
            onChange={(event) =>
              handleProductFormChange(
                "isForSale",
                event.target.checked
              )
            }
          />

          <span>
            Available for sale
          </span>
        </label>

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            checked={productForm.isForRent}
            onChange={(event) =>
              handleProductFormChange(
                "isForRent",
                event.target.checked
              )
            }
          />

          <span>
            Available for rent
          </span>
        </label>

        {productMessage && (
          <div style={styles.message}>
            {productMessage}
          </div>
        )}

        <div style={styles.actions}>
          <button
            onClick={saveProduct}
            style={styles.button}
          >
            {editingProductId
              ? "Save Changes"
              : "Create Product"}
          </button>

          {editingProductId && (
            <button
              onClick={resetProductForm}
              style={styles.cancelButton}
            >
              Cancel
            </button>
          )}
        </div>
      </section>

      {/* PRODUCT LIST */}

      <section style={styles.section}>
        <h2>All Products</h2>

        {products.length === 0 ? (
          <p style={styles.empty}>
            No products yet.
          </p>
        ) : (
          <div style={styles.productList}>
            {products.map((product) => (
              <div
                key={product.id}
                style={styles.productRow}
              >
                <div>
                  <strong>
                    {product.name}
                  </strong>

                  <div
                    style={styles.productMeta}
                  >
                    {product.category ||
                      "No category"}{" "}
                    · ${product.price} · Stock:{" "}
                    {product.stock}

                    {!product.isActive &&
                      " · INACTIVE"}

                    {product.isFeatured &&
                      " · FEATURED"}
                  </div>
                </div>

                <div style={styles.actions}>
                  <button
                    onClick={() =>
                      startEditProduct(product)
                    }
                    style={styles.editButton}
                  >
                    Edit
                  </button>

                  {!product.isFeatured && (
                    <button
                      onClick={() =>
                        markAsFeatured(product)
                      }
                      style={styles.editButton}
                    >
                      Set Featured
                    </button>
                  )}

                  <button
                    onClick={() =>
                      toggleProductActive(product)
                    }
                    style={styles.deleteButton}
                  >
                    {product.isActive
                      ? "Deactivate"
                      : "Reactivate"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CATEGORY IMAGES */}

      <section style={styles.section}>
        <h2>Category Images</h2>

        <p style={styles.hint}>
          These photos appear on the Home
          page's "Explore by Style" section.
          Paste an image URL for any category.
        </p>

        <label style={styles.label}>
          Category
        </label>

        <select
          value={categoryImageId}
          onChange={(event) =>
            setCategoryImageId(
              event.target.value
            )
          }
          style={styles.input}
        >
          <option value="">
            Choose a category
          </option>

          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>

        <label style={styles.label}>
          Image URL
        </label>

        <input
          type="text"
          placeholder="https://..."
          value={categoryImageUrl}
          onChange={(event) =>
            setCategoryImageUrl(
              event.target.value
            )
          }
          style={styles.input}
        />

        {categoryImageMessage && (
          <div style={styles.message}>
            {categoryImageMessage}
          </div>
        )}

        <div style={styles.actions}>
          <button
            onClick={saveCategoryImage}
            style={styles.button}
          >
            Save Category Image
          </button>
        </div>
      </section>

      {/* CUSTOM REQUESTS */}

      <section style={styles.section}>
        <h2>
          Custom Mirror Requests
        </h2>

        {requestsMessage && (
          <div style={styles.message}>
            {requestsMessage}
          </div>
        )}

        {customRequests.length === 0 ? (
          <p style={styles.empty}>
            No custom order requests yet.
          </p>
        ) : (
          <div style={styles.productList}>
            {customRequests.map((request) => (
              <div
                key={request.id}
                style={styles.productRow}
              >
                <div>
                  <strong>
                    {request.customerName} ·{" "}
                    {request.phone}
                  </strong>

                  <div
                    style={styles.productMeta}
                  >
                    {request.widthCm}cm x{" "}
                    {request.heightCm}cm

                    {request.shapeName &&
                      ` · ${request.shapeName}`}

                    {request.includeLed &&
                      " · LED"}

                    {request.includeFrame &&
                      " · Frame"}

                    {request.deliveryZoneName &&
                      ` · ${request.deliveryZoneName}`}

                    {" · Est. $"}

                    {request.estimatedTotal}

                    {" · "}

                    {new Date(
                      request.createdAt
                    ).toLocaleString()}

                    {" · "}

                    {request.status}
                  </div>

                  {request.email && (
                    <div
                      style={
                        styles.productMeta
                      }
                    >
                      {request.email}
                    </div>
                  )}

                  {request.notes && (
                    <div
                      style={
                        styles.productMeta
                      }
                    >
                      Notes: {request.notes}
                    </div>
                  )}
                </div>

                <div style={styles.actions}>
                  {request.status !==
                    "Contacted" && (
                    <button
                      onClick={() =>
                        changeRequestStatus(
                          request,
                          "Contacted"
                        )
                      }
                      style={
                        styles.editButton
                      }
                    >
                      Mark Contacted
                    </button>
                  )}

                  {request.status !==
                    "Closed" && (
                    <button
                      onClick={() =>
                        changeRequestStatus(
                          request,
                          "Closed"
                        )
                      }
                      style={
                        styles.deleteButton
                      }
                    >
                      Close
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* PRODUCT IMAGES */}

      <section style={styles.section}>
        <h2>Product Images</h2>

        <label style={styles.label}>
          Select Product
        </label>

        <select
          value={selectedProduct}
          onChange={handleProductChange}
          style={styles.input}
        >
          <option value="">
            Choose a product
          </option>

          {products.map((product) => (
            <option
              key={product.id}
              value={product.id}
            >
              {product.name}
            </option>
          ))}
        </select>
      </section>

      {/* ADD IMAGE */}

      {selectedProduct && (
        <section style={styles.section}>
          <h2>Add Image</h2>

          <label style={styles.label}>
            Image URL
          </label>

          <input
            type="text"
            placeholder="https://example.com/image.jpg"
            value={imageUrl}
            onChange={(event) =>
              setImageUrl(event.target.value)
            }
            style={styles.input}
          />

          <label style={styles.checkbox}>
            <input
              type="checkbox"
              checked={isPrimary}
              onChange={(event) =>
                setIsPrimary(
                  event.target.checked
                )
              }
            />

            <span>
              Set as primary image
            </span>
          </label>

          <button
            onClick={addImage}
            style={styles.button}
          >
            Add Image
          </button>
        </section>
      )}

      {/* MESSAGE */}

      {message && (
        <div style={styles.message}>
          {message}
        </div>
      )}

      {/* CURRENT IMAGES */}

      {selectedProduct && (
        <section style={styles.section}>
          <h2>Current Images</h2>

          {images.length === 0 ? (
            <p style={styles.empty}>
              No images added yet.
            </p>
          ) : (
            <div style={styles.imageGrid}>
              {images.map((image) => (
                <div
                  key={image.id}
                  style={styles.imageCard}
                >
                  <img
                    src={image.imageUrl}
                    alt="Product"
                    style={styles.image}
                  />

                  <div
                    style={styles.imageInfo}
                  >
                    {image.isPrimary && (
                      <span
                        style={styles.primary}
                      >
                        PRIMARY
                      </span>
                    )}

                    <div
                      style={styles.actions}
                    >
                      <button
                        onClick={() => {
                          setEditingImage(
                            image
                          );

                          setEditImageUrl(
                            image.imageUrl
                          );

                          setEditIsPrimary(
                            image.isPrimary
                          );
                        }}
                        style={
                          styles.editButton
                        }
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteImage(
                            image.id
                          )
                        }
                        style={
                          styles.deleteButton
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* EDIT IMAGE */}

      {editingImage && (
        <section style={styles.section}>
          <h2>Edit Image</h2>

          <label style={styles.label}>
            Image URL
          </label>

          <input
            type="text"
            value={editImageUrl}
            onChange={(event) =>
              setEditImageUrl(
                event.target.value
              )
            }
            style={styles.input}
          />

          <label style={styles.checkbox}>
            <input
              type="checkbox"
              checked={editIsPrimary}
              onChange={(event) =>
                setEditIsPrimary(
                  event.target.checked
                )
              }
            />

            <span>
              Set as primary image
            </span>
          </label>

          <div style={styles.actions}>
            <button
              onClick={editImage}
              style={styles.button}
            >
              Save Changes
            </button>

            <button
              onClick={() => {
                setEditingImage(null);
                setEditImageUrl("");
                setEditIsPrimary(false);
              }}
              style={styles.cancelButton}
            >
              Cancel
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b0b0b",
    color: "#f5f2ed",
    padding: "50px 7%",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    borderBottom: "1px solid #333",
    paddingBottom: "30px",
    marginBottom: "50px",
  },

  logo: {
    fontFamily: "Georgia, serif",
    letterSpacing: "8px",
    fontWeight: "400",
    margin: 0,
  },

  subtitle: {
    fontSize: "10px",
    letterSpacing: "4px",
    color: "#888",
    marginTop: "5px",
  },

  section: {
    maxWidth: "1100px",
    marginBottom: "50px",
  },

  label: {
    display: "block",
    marginBottom: "10px",
    color: "#aaa",
    fontSize: "13px",
  },

  input: {
    width: "100%",
    maxWidth: "650px",
    padding: "14px",
    background: "#171717",
    border: "1px solid #444",
    color: "white",
    marginBottom: "20px",
    outline: "none",
  },

  checkbox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
    color: "#bbb",
  },

  button: {
    padding: "13px 25px",
    background: "#f3eee7",
    color: "#111",
    border: "none",
    cursor: "pointer",
  },

  cancelButton: {
    background: "transparent",
    border: "1px solid #555",
    color: "#ccc",
    padding: "13px 25px",
    cursor: "pointer",
  },

  actions: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },

  editButton: {
    background: "#f3eee7",
    border: "none",
    color: "#111",
    padding: "8px 14px",
    cursor: "pointer",
  },

  deleteButton: {
    background: "transparent",
    border: "1px solid #555",
    color: "#ccc",
    padding: "8px 14px",
    cursor: "pointer",
  },

  message: {
    padding: "15px",
    border: "1px solid #444",
    marginBottom: "40px",
    maxWidth: "650px",
  },

  empty: {
    color: "#777",
  },

  hint: {
    color: "#999",
    fontSize: "13px",
    marginBottom: "14px",
  },

  productList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "900px",
  },

  productRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#151515",
    border: "1px solid #292929",
    padding: "16px 20px",
  },

  productMeta: {
    fontSize: "12px",
    color: "#999",
    marginTop: "4px",
  },

  imageGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "25px",
    marginTop: "25px",
  },

  imageCard: {
    background: "#151515",
    border: "1px solid #292929",
  },

  image: {
    width: "100%",
    height: "280px",
    objectFit: "cover",
    display: "block",
  },

  imageInfo: {
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  primary: {
    fontSize: "9px",
    letterSpacing: "2px",
    color: "#cfc5b8",
  },
};

export default Admin;