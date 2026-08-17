# Voxify AI 🎙️

Voxify AI is a full-stack platform for building and previewing AI-powered voice assistants, with integrated user authentication, subscription billing, and a Gemini-powered assistant engine.

🔗 **Live Demo:** [voxifyai.onrender.com](https://voxifyai.onrender.com/)

---

## ✨ Features

- **AI Assistant Builder** — create and configure custom AI assistants
- **Live Assistant Preview** — test assistant behavior before deploying
- **Authentication** — secure login/signup with protected routes
- **Billing & Subscriptions** — integrated payments via Razorpay
- **Gemini AI Integration** — powered by Google's Gemini model
- **MongoDB Persistence** — user and billing data storage

---

## 🛠️ Tech Stack

**Frontend (client)**
- React (Vite)
- React Router (`ProtectedRoute.jsx`)
- CSS

**Backend (server)**
- Node.js / Express
- MongoDB (via `ConnectDB.js`)
- JWT-based authentication (`token.js`, `isAuth.js`)
- Google Gemini API (`gemini.js`)
- Razorpay Payment Gateway (`razorpay.js`)

---

## 📁 Project Structure

### Client

```
client/
├── public/
│   ├── assistant.css
│   ├── assistant.js
│   ├── logo.png
│   └── mic.svg
├── src/
│   ├── Components/
│   │   ├── AssistantPreview.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── assets/
│   │   └── logo.png
│   ├── pages/
│   │   ├── Billing.jsx
│   │   ├── Builder.jsx
│   │   ├── Home.jsx
│   │   └── Login.jsx
│   ├── utils/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

### Server

```
server/
├── Config/
│   ├── ConnectDB.js
│   ├── gemini.js
│   ├── razorpay.js
│   └── token.js
├── Controllers/
│   ├── assistant.controller.js
│   ├── auth.controller.js
│   ├── billing.controller.js
│   └── user.controller.js
├── Middlewares/
│   └── isAuth.js
├── Models/
│   ├── billing.model.js
│   └── user.model.js
├── Routes/
│   ├── assistant.route.js
│   ├── auth.route.js
│   ├── billing.route.js
│   └── user.route.js
├── index.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or Atlas)
- Google Gemini API key
- Razorpay account (Key ID & Secret)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/voxify-ai.git
cd voxify-ai
```

### 2. Setup the Server

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Run the server:

```bash
npm start
```

### 3. Setup the Client

```bash
cd ../client
npm install
```

Create a `.env` file inside `client/` (if required for API base URL):

```env
VITE_API_BASE_URL=http://localhost:5000
```

Run the client:

```bash
npm run dev
```

---

## 📌 API Overview

| Module      | Description                                  |
|-------------|-----------------------------------------------|
| `auth`      | User signup, login, and session handling      |
| `user`      | User profile management                       |
| `assistant` | Create, update, and preview AI assistants     |
| `billing`   | Manage subscriptions and Razorpay payments    |

---

## 🧩 Key Pages (Client)

| Page          | Purpose                                    |
|---------------|---------------------------------------------|
| `Login.jsx`   | User authentication                        |
| `Home.jsx`    | Landing/dashboard page                     |
| `Builder.jsx` | Build and configure AI assistants          |
| `Billing.jsx` | Manage subscription and payment details    |

---

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request for any bug fixes, features, or improvements.

## 📌 Author

Kavya Agarwal || Aspiring Software Engineer 
---
Key Skills : ML || DA || GenAI || Backend
---
GL Bajaj Institute of Technology and Management (B. Tech CSE-AIML)
---
Built with ❤️ using React, Node.js, MongoDB, and Google Gemini AI.

