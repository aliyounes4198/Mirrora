export const API_URL = "http://localhost:5079/api";

async function handleResponse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `Request failed (${response.status})`);
  }

  return response.json();
}

export async function getProducts() {
  const response = await fetch(`${API_URL}/Products`);
  return handleResponse(response);
}

export async function getProduct(id) {
  const response = await fetch(`${API_URL}/Products/${id}`);
  return handleResponse(response);
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/Categories`);
  return handleResponse(response);
}

export async function getShapes() {
  const response = await fetch(`${API_URL}/Shapes`);
  return handleResponse(response);
}

export async function getFrames() {
  const response = await fetch(`${API_URL}/Frames`);
  return handleResponse(response);
}

export async function getDeliveryZones() {
  const response = await fetch(`${API_URL}/DeliveryZones`);
  return handleResponse(response);
}

export async function calculatePrice(payload) {
  const response = await fetch(`${API_URL}/Pricing/calculate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function submitCustomOrderRequest(payload) {
  const response = await fetch(`${API_URL}/CustomOrderRequests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function getCustomOrderRequests() {
  const response = await fetch(`${API_URL}/CustomOrderRequests`);
  return handleResponse(response);
}

export async function updateCustomOrderRequestStatus(id, status) {
  const response = await fetch(
    `${API_URL}/CustomOrderRequests/${id}/status`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Status: status }),
    }
  );
  return handleResponse(response);
}

export async function setFeaturedProduct(id) {
  const response = await fetch(`${API_URL}/Products/${id}/featured`, {
    method: "PATCH",
  });
  return handleResponse(response);
}

export async function updateCategoryImage(id, imageUrl) {
  const response = await fetch(`${API_URL}/Categories/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ImageUrl: imageUrl }),
  });
  return handleResponse(response);
}

export async function submitOrder(payload) {
  const response = await fetch(`${API_URL}/Orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function getOrders() {
  const response = await fetch(`${API_URL}/Orders`);
  return handleResponse(response);
}

export async function updateOrderStatus(id, status) {
  const response = await fetch(`${API_URL}/Orders/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ Status: status }),
  });
  return handleResponse(response);
}

export async function submitContactMessage(payload) {
  const response = await fetch(`${API_URL}/ContactMessages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function getContactMessages() {
  const response = await fetch(`${API_URL}/ContactMessages`);
  return handleResponse(response);
}

export async function updateContactMessageStatus(id, status) {
  const response = await fetch(
    `${API_URL}/ContactMessages/${id}/status`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Status: status }),
    }
  );
  return handleResponse(response);
}

// Business contact details shown across the site.
// Update these with the real MIRRORA business details.
export const BUSINESS_CONTACT = {
  phone: "+961 81 355 966",
  whatsapp: "+961 81 355 966",
  email: "ali.younes.4198@gmail.com",
  address: "Beirut, Lebanon",
};

export function whatsappLink(message) {
  const digits = BUSINESS_CONTACT.whatsapp.replace(/[^\d]/g, "");
  const text = encodeURIComponent(message || "Hello MIRRORA");
  return `https://wa.me/${digits}?text=${text}`;
}

// Products that are active and should be visible to customers.
export function onlyActive(products) {
  return products.filter((product) => product.isActive);
}

// The main image for a product: the one marked IsPrimary,
// falling back to the first image, falling back to null.
export function primaryImage(product) {
  if (!product?.images || product.images.length === 0) {
    return null;
  }

  const primary = product.images.find((image) => image.isPrimary);
  return primary ? primary.imageUrl : product.images[0].imageUrl;
}
