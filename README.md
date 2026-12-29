https://voyager-travel-planner-teal.vercel.app/
# ✈️ AI-Powered Travel Planner (MERN Stack)

An intelligent, full-stack travel planner web application built with the MERN stack (MongoDB, Express, React, Node.js) and powered by AI (Groq Llama 3.1 / Google Gemini). The app creates complete, customized daily itineraries with hotel suggestions, restaurant picks, estimated budgets, packing lists, and cultural tips.

---

## 🌟 Features

- **🤖 AI-Generated Itineraries:** Generates structured daily travel plans based on destination, travel dates, budget tier, travel style, number of companions, and interests.
- **🏨 Smart Recommendations:** Provides hand-picked hotel and dining recommendations with budget ranges and ratings.
- **🔐 User Authentication:** Secure register, login, and session persistence using JSON Web Tokens (JWT) and bcrypt password hashing.
- **👤 User Profile & Trip History:** View and manage your saved itineraries and travel stats in a personalized profile dashboard.
- **📤 Shareable Itineraries:** Share trips with unique URLs.
- **⚡ Blazing Fast Generation:** Powered by Groq AI (`llama-3.1-8b-instant`) with automatic JSON validation.

---

## 🛠️ Tech Stack

- **Frontend:**
  - React (Vite)
  - Lucide React (Icons)
  - React Router DOM
  - Modern Responsive CSS
- **Backend:**
  - Node.js & Express.js
  - MongoDB & Mongoose
  - JSON Web Tokens (JWT) & bcryptjs
  - Groq SDK (`groq-sdk`) & Google Generative AI SDK (`@google/generative-ai`)
  - CORS, Dotenv

---

## 📁 Project Structure

```text
ai-travel-planner/
├── client/                 # React Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, etc.)
│   │   ├── context/        # Auth and global state
│   │   ├── pages/          # Pages (Home, Planner, Profile, TripDetails, etc.)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express.js backend
│   ├── config/             # Database connection (db.js)
│   ├── controllers/        # Route controllers (authController, tripController)
│   ├── middleware/         # Auth verification middleware
│   ├── models/             # Mongoose schemas (User, Trip)
│   ├── routes/             # API routes
│   ├── services/           # AI services (groqService.js, geminiService.js)
│   ├── .env.example        # Environment variable template
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or a local MongoDB instance
- A free API key from [Groq Console](https://console.groq.com/keys) (or [Google AI Studio](https://aistudio.google.com/))

---

### Installation & Setup

#### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-travel-planner.git
cd ai-travel-planner
```

#### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` folder by copying `.env.example`:
```bash
cp .env.example .env
```
Fill in your configuration:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key_here
GROQ_API_KEY=your_groq_api_key_here
GEMINI_API_KEY=your_optional_gemini_api_key_here
```

Start the backend server:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

---

#### 3. Frontend Setup
In a new terminal window:
```bash
cd client
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.

---

## 🔒 Security Note
Never commit your `.env` file or sensitive credentials. The `.gitignore` is configured to ignore all `.env` files and `node_modules`.

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
