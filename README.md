# Easy Cooking — Backend REST API

A Node.js & Express backend service powering the **Easy Cooking** meal planner and recipe discovery platform. Features stateless JWT authentication, cloud media management via Cloudinary, MongoDB persistence, and centralized error handling.

🔗 **Live API:** https://easy-cooking-backend.onrender.com
🎨 **Frontend App:** https://lazy-cooking.netlify.app/  
📄 **Frontend Repo:** https://github.com/pusliaMary/Easy-cooking-frontend.git

---

### 🌟 Key Features & Security
* **Stateless JWT Auth (`jose`):** Issues signed HS256 `accessToken`s stored strictly in **HttpOnly Cookies**, eliminating XSS risks and protecting admin CRUD routes via custom middleware.
* **Recipe Management (CRUD):** RESTful endpoints for creating, filtering, updating, and deleting recipes.
* **Cloud Media Pipeline:** Handles image uploads and cloud optimization through **Cloudinary**.
* **Global Error Handling:** Custom error middleware that formats exceptions and hides sensitive stack traces in production.

---

### 🛠 Tech Stack
* **Runtime & Framework:** Node.js, Express.js
* **Database:** MongoDB
* **Media Storage:** Cloudinary
* **Security:** JWT (`jose`), HttpOnly Cookies, CORS
* **Package Manager:** pnpm

---

### 📂 Project Structure
* `file/` — Cloudinary image upload & processing handlers
* `login/` — Admin authentication & token issuing flow
* `middlewares/` — JWT verification & global error handling
* `recipes/` — Recipe CRUD & filtering controllers/routes
* `server.js` — Application entry point & server configuration

---

### 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/pusliaMary/Easy-cooking-backend.git
   cd Easy-cooking-backend
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory based on `.env.example` and fill in your MongoDB, JWT, and Cloudinary credentials.

4. **Start the server:**
   ```bash
   pnpm start
   ```
