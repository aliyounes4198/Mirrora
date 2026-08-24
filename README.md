# MIRRORA

## AI-Powered Mirror Store & E-Commerce Platform

MIRRORA is a modern web platform for a mirror business, designed to showcase mirror products, handle customer orders and rental requests, provide custom mirror services, and allow administrators to manage products, orders, and customer inquiries.

The platform includes a React frontend, an ASP.NET Core Web API backend, and a SQL Server database.

---

## ✨ Features

### 🪞 Product Catalog

* Browse available mirrors
* Product categories and collections
* Product images and descriptions
* Product details including size, shape, frame, price, and stock
* Buy and Rent options

### 🛒 Orders

Customers can submit Buy or Rent requests directly from a product page.

Each order stores:

* Customer name
* Phone number
* Email
* Notes
* Product
* Order type: Buy / Rent
* Order status

Order statuses:

```text
New → Contacted → Confirmed → Closed
```

### 🎨 Custom Mirrors

Customers can request customized mirrors based on their requirements.

The platform supports custom mirror requests and pricing calculations based on mirror dimensions and selected options.

### 📩 Contact System

A dedicated Contact page allows customers to:

* View MIRRORA contact information
* Contact the business through WhatsApp
* Send general inquiries

Contact messages have their own status flow:

```text
New → Read → Closed
```

### 🔐 Admin Dashboard

Administrators can manage:

* Products
* Product information
* Orders
* Buy/Rent requests
* Contact messages
* Order statuses
* Customer inquiries

---

## 🛠️ Technologies

### Frontend

* React
* Vite
* JavaScript
* CSS
* Axios
* React Router

### Backend

* ASP.NET Core Web API
* C#
* Entity Framework Core
* SQL Server
* REST API

### Development Tools

* Visual Studio / VS Code
* Git
* GitHub
* npm

---

## 📁 Project Structure

```text
Mirrora/
│
├── Mirrora.API/
│   ├── Controllers/
│   ├── Models/
│   ├── Data/
│   ├── Services/
│   ├── Migrations/
│   ├── Program.cs
│   └── Mirrora.API.csproj
│
├── Mirrora.Web/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/aliyounes4198/Mirrora.git
cd Mirrora
```

---

## ⚙️ Backend Setup

Go to the backend:

```bash
cd Mirrora.API
```

Restore dependencies:

```bash
dotnet restore
```

Build the project:

```bash
dotnet build
```

Apply the database migrations:

```bash
dotnet ef database update
```

Run the API:

```bash
dotnet run
```

The API will start on the configured local ASP.NET Core URL.

---

## 💻 Frontend Setup

Open another terminal and go to:

```bash
cd Mirrora.Web
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local URL, usually:

```text
http://localhost:5173
```

---

## 🗄️ Database

MIRRORA uses **SQL Server** with **Entity Framework Core**.

The database contains information for:

* Categories
* Products
* Product Images
* Product Variants
* Shapes
* Frames
* Pricing Settings
* Delivery Zones
* Orders
* Contact Messages
* Custom Order Requests

---

## 📞 Customer Communication

MIRRORA provides several ways for customers to contact the business:

* Phone
* Email
* WhatsApp
* Contact form

Business contact information is centralized in the frontend configuration so it can be updated easily.

---

## 🔄 Order Workflow

```text
Customer
   ↓
Select Product
   ↓
Buy / Rent
   ↓
Fill Contact Form
   ↓
Order Saved in Database
   ↓
Admin Reviews Order
   ↓
New
   ↓
Contacted
   ↓
Confirmed
   ↓
Closed
```

---

## 📩 Contact Message Workflow

```text
Customer
   ↓
Contact Page
   ↓
Submit Inquiry
   ↓
Contact Message Saved
   ↓
Admin Reviews Message
   ↓
New
   ↓
Read
   ↓
Closed
```

---

## 🔒 Security

The application is designed with backend API validation and administrator authentication.

Environment-specific configuration and sensitive files should not be committed to GitHub.

---

## 📌 Project Status

MIRRORA is currently under active development.

### Implemented

* [x] React frontend
* [x] ASP.NET Core backend
* [x] SQL Server database
* [x] Product catalog
* [x] Product details
* [x] Buy/Rent orders
* [x] Contact page
* [x] Contact messages
* [x] Admin management
* [x] WhatsApp integration
* [x] GitHub repository

### Future Improvements

* [ ] Online payment integration
* [ ] Customer accounts
* [ ] Order tracking
* [ ] Advanced product filtering
* [ ] Product reviews and ratings
* [ ] Email notifications
* [ ] Improved analytics dashboard
* [ ] Production deployment

---

## 👨‍💻 Author

**Ali Younes**

MIRRORA — Mirror Store & Custom Mirror Solutions

---

## 📄 License

This project is developed for MIRRORA.
