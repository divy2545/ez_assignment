# EZ Labs Front‑End Intern Assignment (React + Vite + Tailwind)

A single‑page responsive web app that recreates the Home page (desktop + mobile) and integrates a working contact form with the provided API endpoint.

## 🧰 Tech Stack
- React (Vite)
- Tailwind CSS

## 🚀 Quick Start

```bash
# 1) Install deps
npm install

# 2) Run locally
npm run dev

# 3) Build for production
npm run build
npm run preview
```

## 📱 Features
- Responsive layout (mobile / tablet / desktop)
- Clean, modular components
- Contact form with front‑end validation and API integration
- Loading, success (“Form Submitted”), error states
- Reset button

## 🔌 API (as per assignment)
- Endpoint: `https://vernanbackend.ezlab.in/api/contact-us/`
- Method: `POST`
- Example body:
```json
{
  "name": "Test user",
  "email": "testuser@gmail.com",
  "phone": "908765498",
  "message": "This is a message"
}
```

On success (HTTP 200), the UI shows **“Form Submitted”**.

## 🧪 Postman
A Postman collection is included at: `postman/ezlabs-contact.postman_collection.json`.
- Import it into Postman
- Use the **Contact Us** request
- Click **Send** to test the API

## 🧱 Project Structure
```
.
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── ContactForm.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── index.html
└── README.md
```

## 🌐 Deploy (Vercel)
1. Push this repo to GitHub (e.g., `ezlabs-assignment-divyansh`).
2. Import the repo into Vercel.
3. Framework: **Vite** (no changes required).
4. Deploy.

## 📝 Notes
- You can tweak colors/spacing or add subtle animations.
- Replace `public/assets/hero-illustration.svg` with your own illustration or screenshots from the Figma.
- If CORS blocks local POST, deploy the app and try again from a deployed domain.

---

Built by Divyansh Yadav (GitHub: `divy2545`).
```