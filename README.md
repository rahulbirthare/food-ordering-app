# Food's Restaurant — React + Express

A React implementation of the Maitretech food-ordering coding challenge. The UI follows the supplied reference screens and uses the supplied food feed. Express provides registration and login APIs; user credentials are stored in `server/data/credentials.json`. No SQL/NoSQL database is required.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

Open two terminals from the project root.

Terminal 1 — backend:

```bash
cd server
npm install
npm start
```

Terminal 2 — frontend:

```bash
cd client
npm install
npm start
```

Open http://localhost:3000. During development, the React dev server proxies `/api` requests to Express on port 5000.

## Production build

```bash
cd client
npm install
npm run build
cd ../server
npm install
npm start
```

Then open http://localhost:5000. Express serves the React production build.

## Pages and flow

- `/register` — create an account (name, valid email, password of at least 6 characters).
- `/login` — authenticate against `credentials.json`.
- `/` — GoTo Menu / welcome screen.
- `/menu` — fetch food items from `client/public/data/feeds.json`; add or remove quantities.
- `/order-summary` — review and adjust the cart.
- `/checkout` — challenge's thank-you / checkout screen.

The login user details are kept in browser `localStorage`, as requested by the challenge. The cart is managed with React Context. Checkout clears the in-memory cart and navigates to the supplied thank-you screen; it does not create an order-history database or an extra order API because that persistence is not required by the reference challenge.

## API

- `POST /api/register` — validates input and saves a salted password hash in `server/data/credentials.json`.
- `POST /api/login` — validates credentials and returns the user's name and email.

## Notes

- Food images and `feeds.json` are the supplied challenge assets.
- The protected-route behaviour is client-side, matching the challenge brief. This is a demo implementation, not production authentication; a real deployment should use server-managed sessions or secure tokens and appropriate security controls.
- The credentials JSON file is created automatically when the first user registers. Keep it out of version control.
