# Marly Sameh Thabet Gendy — Full-Stack 3D Portfolio

An interactive, full-stack developer portfolio combining a **React + Three.js** 3D hero scene with a **Node.js + Express REST API** backend. Built with a sleek dark obsidian glassmorphism aesthetic accented across shades of electric blue and neon red.

---

## Tech Stack

### Frontend (`client/`)
* **React 19 + Vite:** Component-based UI with fast HMR development bundling
* **Three.js + React Three Fiber (`@react-three/fiber` & `@react-three/drei`):** Interactive WebGL 3D dual-core geometry and wireframe orbital rings
* **Tailwind CSS v4:** Utility-first styling, glassmorphic cards, and responsive grid layouts

### Backend (`server/`)
* **Node.js + Express:** RESTful API serving profile data, filterable project lists, and contact form submissions
* **CORS:** Cross-origin resource sharing between the Vite frontend (`:5173`) and Express API (`:5000`)

---

## Project Structure

```text
Marly-3d-portfolio/
├── client/                  # React + Vite + Three.js frontend
│   ├── public/              # Static assets served at root
│   ├── src/
│   │   ├── App.jsx          # Main 3D scene, API data fetching, and UI sections
│   │   ├── index.css        # Tailwind CSS v4 import and global dark theme styles
│   │   └── main.jsx         # React DOM entry point
│   ├── index.html           # Root HTML shell
│   ├── vite.config.js       # Vite + React + Tailwind configuration
│   └── package.json         # Frontend dependencies and scripts
│
├── server/                  # Node.js + Express REST API
│   ├── index.js             # API routes (/api/portfolio, /api/projects, /api/contact)
│   └── package.json         # Backend dependencies and ES module config
│
└── README.md                # Project documentation
