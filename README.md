# WsMini + Express + Vue + Vite

A starter template for building web applications using:

- **Vue 3** – Frontend framework.
- **Vite** – Development server and build tool.
- **Express** – HTTP API.
- **WsMini** – WebSocket communication.

## 1. Use the template

On GitHub, click **Use this template**, then **Create a new repository**.

Clone your new repository:

```bash
git clone https://github.com/YOUR_ACCOUNT/YOUR_PROJECT.git
cd YOUR_PROJECT
```

## 2. Install dependencies

```bash
npm install
```

## 3. Environment configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` if necessary.

**Warning:** Variables prefixed with `VITE_` are exposed to the browser. Never store secrets, passwords or private API keys in them.

## 4. Run the project

Start both the frontend and backend:

```bash
npm run dev:all
```

Default addresses:

- Frontend (Vue): http://localhost:5173
- Backend (Express): http://localhost:3000
- WebSocket (WsMini): ws://localhost:3000/ws

## 5. Production build

Build the frontend:

```bash
npm run build
```

The generated static files are available in the `dist/` directory.

The Express backend must be started separately in production.

---

Happy coding!
