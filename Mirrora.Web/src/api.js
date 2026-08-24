export const API_URL = "http://localhost:5079/api";

async function handleResponse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `Request failed (${response.status})`);
  }

  return response.json();
}

// ==========================================
// PRODUCTS
// ==========================================

export async function getProducts() {
  const response = await fetch(`${API_URL}/Products`);
  return handleResponse(response);
}

export async function getProduct(id) {
  const response = await fetch(`${API_URL}/Products/${id}`);
  return handleResponse(response);
}

// ==========================================
// CATEGORIES
// ==========================================

export async function getCategories() {
  const response = await fetch(`${API_URL}/Categories`);
  return handleResponse(response);
}

// ==========================================
// SHAPES
// ==========================================

export async function getShapes() {
  const response = await fetch(`${API_URL}/Shapes`);
  return handleResponse(response);
}

// ==========================================
// FRAMES
// ==========================================

export async function getFrames() {
  const response = await fetch(`${API_URL}/Frames`);
  return handleResponse(response);
}

// ==========================================
// DELIVERY ZONES
// ==========================================

export async function getDeliveryZones() {
  const response = await fetch(`${API_URL}/DeliveryZones`);
  return handleResponse(response);
}

// ==========================================
// PRICING
// ==========================================

export async function calculatePrice(payload) {
  const response = await fetch(`${API_URL}/Pricing/calculate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
}

// ==========================================
// CUSTOM MIRROR REQUESTS
// ==========================================

export async function submitCustomOrderRequest(payload) {
  const response = await fetch(`${API_URL}/CustomOrders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
}

export async function getCustomOrderRequests() {
  const response = await fetch(`${API_URL}/CustomOrders`);
  return handleResponse(response);
}

export async function updateCustomOrderRequestStatus(id, status) {
  const response = await fetch(`${API_URL}/CustomOrders/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status,
    }),
  });

  return handleResponse(response);
}

// ==========================================
// FEATURED PRODUCT
// ==========================================

export async function setFeaturedProduct(id) {
  const response = await fetch(`${API_URL}/Products/${id}/featured`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return handleResponse(response);
}

// ==========================================
// CATEGORY IMAGE
// ==========================================

export async function updateCategoryImage(id, imageUrl) {
  const response = await fetch(`${API_URL}/Categories/${id}/image`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      imageUrl,
    }),
  });

  return handleResponse(response);
}

// ==========================================
// HELPERS
// ==========================================

// Products that are active and should be visible to customers.
export function onlyActive(products) {
  return products.filter((product) => product.isActive);
}

// The main image for a product:
// 1. Primary image
// 2. First image
// 3. null if there are no images
export function primaryImage(product) {
  if (!product?.images || product.images.length === 0) {
    return null;
  }

  const primary = product.images.find((image) => image.isPrimary);

  return primary
    ? primary.imageUrl
    : product.images[0].imageUrl;
}