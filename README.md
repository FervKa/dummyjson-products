# 🛍️ DummyJSON Products — Angular SPA

A single-page application built with **Angular 20** that consumes the **DummyJSON API** to **list, search, filter, create, and delete** products.  
Includes **product detail pages**, **image galleries**, **reviews**, **pagination**, **toast notifications**, and **console logs** for `POST` and `DELETE` requests (as required).

---

## ✨ Features

### 🧾 Products List (`/products`)
- Responsive grid with **pagination (top and bottom)**.  
- **Search with debounce** and **category filtering** (can be combined).  
- Cards display thumbnail, title, brand, price, category, and rating.

### 📦 Product Detail (`/products/:id`)
- Product **details** with a clean gallery layout.  
- Displays **reviews** directly from the product object.  
- Includes **Back** and **Delete** buttons (toast + `console.log` the response).

### 🆕 New Product (`/products/new`)
- **Reactive form** with validation for adding new products.  
- On success: shows **toast**, logs `POST response`, and redirects to `/products`.

### ⚙️ Non-functional
- Built with **Angular Material** (toolbar, paginator, cards, chips, snackbars).  
- **Responsive**, **accessible**, and uses **OnPush** change detection.  
- **Loading / error / empty** states.  
- Clean architecture: Standalone components + RxJS (`switchMap`, `combineLatest`, `shareReplay`, etc.).  
- Fully written in **TypeScript (strict mode)**.

---

## 🧩 Tech Stack

- Angular 20 (Standalone Components + Routing)  
- Angular Material  
- RxJS  
- SCSS  

---

## 🔌 API

Base URL → `https://dummyjson.com`

Endpoints used:
- `GET /products`
- `GET /products/search?q=...`
- `GET /products/categories`
- `GET /products/category/:category`
- `GET /products/:id`
- `POST /products/add` *(simulated; logs response)*
- `DELETE /products/:id` *(simulated; logs response)*

> Note: Reviews are taken from the `product.reviews` object instead of `/products/:id/reviews`, since that endpoint may not respond properly.

---

## ▶️ Running Locally

**Requirements:** Node.js **18+** (recommended 20+) and **npm**  
*(Optional)* Install Angular CLI globally:
```bash
npm install -g @angular/cli@20
```

### 1️⃣ Install dependencies
```bash
npm install
```

### 2️⃣ Run the dev server
```bash
ng serve -o
```
Then visit → [http://localhost:4200/](http://localhost:4200/)  
Auto-reload is enabled when you modify source files.

### 3️⃣ Build for production
```bash
ng build
```
Build artifacts are stored in the `dist/` directory.

---

## 🧭 Main Routes

| Route | Description |
|--------|-------------|
| `/products` | Product list with search, filter, pagination |
| `/products/new` | Product creation form |
| `/products/:id` | Product details with gallery & reviews |

---

## 🗂️ Folder Structure

```
src/
  app/
    core/
      services/
        products.service.ts     # HTTP API integration
        toast.service.ts        # Toasts for success/error
    features/
      products/
        pages/
          products-list/        # List view + filters + pagination
          product-detail/       # Detail view + gallery + delete
          product-new/          # Form + creation logic
    app.routes.ts               # Standalone route config
    app.html / app.scss         # Base layout
```

---

## ✅ Test Requirements Coverage

| Requirement | Status |
|--------------|:------:|
| List products with pagination | ✅ |
| Search + filter by category (combined) | ✅ |
| Show product details + reviews | ✅ |
| Add product (POST + toast + console.log) | ✅ |
| Delete product (DELETE + toast + console.log) | ✅ |
| Loading / error / empty states | ✅ |
| Responsive, clean UI, OnPush, RxJS | ✅ |

---

## 🧪 Console Logs

| Action | Log |
|---------|-----|
| Create product | `console.log("POST response:", res)` |
| Delete product | `console.log("DELETE response:", res)` |

---

## 🖼️ Screenshots

Below are some example views of the **DummyJSON Products** application.

<p align="center">
  <img src="docs/screenshots/list.png" width="31%" alt="Product list view">
  <img src="docs/screenshots/detail.png" width="31%" alt="Product detail view">
  <img src="docs/screenshots/new.png" width="31%" alt="New product form">
</p>

> 🧩 Tip: Place your images inside the folder  
> `docs/screenshots/` (relative to your project root).  
> GitHub will automatically render them when you push the repository.

---

## 🛠️ Notes

- If you see version warnings, ensure Node.js ≥ 18 and Angular CLI 20.  
- DummyJSON’s `POST` and `DELETE` endpoints are **mocked** but return valid JSON responses.  
- If you’re not using SSR or testing, you can safely delete:
  - All `*.spec.ts`
  - All `*.server.ts` (and remove SSR config from `angular.json`)

---

## 📄 License

This project was created for technical evaluation purposes.  
You’re free to use and modify it as needed.

