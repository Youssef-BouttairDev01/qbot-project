# 🤖 QBOT — Fullstack Robotics E-commerce Platform

QBOT is a modern fullstack e-commerce platform dedicated to **modular robotics kits**.  
It combines **online shopping**, **educational content**, and a powerful **admin dashboard** into a single scalable solution.

---

## 🚀 Overview

QBOT addresses a key gap in the robotics education market:
- No unified platform to **buy**, **learn**, and **manage** robotics products
- Lack of **educational integration** in e-commerce
- Limited **administration tools** for managing products and users

👉 This project delivers a complete solution with:
- 🛒 E-commerce system
- 📚 Technical articles/blog
- 👤 User dashboard
- ⚙️ Admin panel
- 💳 Online payments via Stripe

---

## 🧱 Tech Stack

### Backend
- **Laravel 10**
- **MySQL**
- **Laravel Sanctum** (authentication)
- **Stripe API** (payments)
- **Mailtrap** (email testing)

### Frontend
- **React 18**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router**
- **React Query (TanStack)**
- **Axios**
- **Stripe.js**

### Tools
- Git & GitHub
- Postman (API testing)
- Stripe CLI (webhooks)

---

## 📁 Project Structure

---

## ✨ Features

### 👀 Public (Visitor)
- Browse products
- Read technical articles
- Register & login

### 👤 Authenticated User
- Add products to cart
- Place orders
- Secure payments (Stripe)
- View order history
- Manage profile

### 🛠️ Admin Panel
- Manage products (CRUD + images + specs)
- Manage users (roles, deletion)
- Manage articles (blog system)
- Manage orders (status updates)

---

## 💳 Payment Flow (Stripe)

1. User submits checkout form  
2. Backend creates **PaymentIntent**  
3. Frontend confirms payment via Stripe.js  
4. Stripe webhook updates order status  
5. Confirmation email is sent  

---

## 🧠 Architecture

### Backend (Laravel)
- MVC pattern
- RESTful API
- Secure routes with Sanctum
- Modular structure (Controllers, Services, Models)

### Frontend (React)
- Component-based architecture
- Hooks (useState, useEffect)
- Data fetching with React Query
- Clean UI with Tailwind CSS

---

## 🔐 Security

- Token-based authentication (Sanctum)
- Protected admin routes
- Input validation
- Secure payment handling via Stripe

---

## ⚡ Performance

- API-driven architecture
- Client-side caching (React Query)
- Optimized UI rendering with React

---

## 📱 UI Highlights

- Responsive design (mobile-first)
- Product grid with filters & search
- Product detail with gallery & specs
- Cart drawer (side panel)
- Admin dashboard with tabs

---

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/Youssef-BouttairDev01/qbot-project.git
cd qbot


cd backend

composer install
cp .env.example .env
php artisan key:generate

# Configure database in .env
php artisan migrate

php artisan serve



cd frontend

npm install
npm run dev
