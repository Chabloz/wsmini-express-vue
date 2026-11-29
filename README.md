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

You can also start each service independently:

```bash
npm run dev          # Frontend only
npm run dev:server   # Backend only
```

## 5. Production build

Build the frontend:

```bash
npm run build
```

The generated static files are available in the `dist/` directory.

You can preview the production build locally:

```bash
npm run preview
```

## 6. Deployment

The application consists of two parts that must be deployed separately.

### Frontend

Build the Vue application:

```bash
npm run build
```

Serve the contents of `dist/` using a web server such as Nginx.

### Backend

Start the Express server:

```bash
npm start
```

The Express server handles both HTTP API requests and WebSocket connections through WsMini.

### Reverse proxy

Configure your reverse proxy (Nginx, for example) to route requests:

| Path | Destination |
|---|---|
| `/` | Vue static files (`dist/`) |
| `/api/` | Express HTTP API |
| `/ws` | Express WebSocket server (WsMini) |

Make sure your reverse proxy supports WebSocket connections through HTTP Upgrade headers.

Use HTTPS for the frontend and WSS for WebSocket connections.

### Environment variables

Configure production environment variables directly on your server.

Never commit production secrets, passwords or private API keys to Git.

---

Happy coding!
