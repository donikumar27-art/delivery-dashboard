# Delivery Partner Dashboard

A responsive React dashboard for delivery partners to track current orders, daily earnings and performance metrics.

## Features
- Summary cards: today's earnings, active orders, delivered, rating
- Order list with search and status filter (All / Pending / Picked Up / Delivered)
- Update order status; earnings update automatically on delivery
- Weekly earnings bar chart
- Performance metrics: on-time rate, acceptance rate, rating, avg delivery time
- Online/Offline toggle, automatic dark mode
- Fully responsive (desktop, tablet, mobile)

## Tech Stack
HTML, CSS, JavaScript, React (Vite)

## Run locally
```bash
npm install
npm run dev
```
 EMAIL = "partner101@gmail.com"
 PASSWORD = "123456"

## Project Structure
- `src/App.jsx` - dashboard: orders, earnings, performance metrics
- `src/Login.jsx` - login page with validation
- `src/data.js` - sample order data
- `src/App.css` - responsive styles (breakpoints at 900px and 480px)
- `index.html` - Vite entry file where React mounts

## Live Demo
https://delivery-dashboard-six.vercel.app
