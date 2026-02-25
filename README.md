# True Vendo - Production-Ready Hyperlocal Delivery Platform

## Monorepo Folder Structure

```txt
true-vendo/
├── apps/
│   ├── admin-panel/               # Next.js 14 + TypeScript admin dashboard
│   ├── business-website/          # Next.js 14 SEO website
│   ├── customer-app/              # React Native customer app
│   ├── shop-app/                  # React Native shopkeeper app
│   └── rider-app/                 # React Native rider app
├── services/
│   └── api/                       # Node.js + Express + TypeScript backend
├── .env.example
├── docker-compose.yml
└── package.json
```

## Tech Stack
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, Joi, Socket.io
- Mobile: React Native CLI, Redux Toolkit, React Navigation, Axios
- Admin: Next.js 14 App Router, Server Actions, Recharts-ready cards
- Website: Next.js 14 with metadata for SEO

## Core Backend Capabilities
- JWT auth (register/login/logout)
- RBAC middleware (`customer`, `shop`, `rider`, `admin`)
- Mongo schemas for User, Shop, Product, Order, Rider
- Real-time order updates via Socket.io rooms (`join:order` and `order:update`)
- Security middleware: helmet, CORS, rate limit, request logger
- Validation with Joi + centralized error handler + standardized response
- Nearest rider assignment via geospatial query

## Setup
1. Copy env values
```bash
cp .env.example .env
```
2. Install workspace dependencies
```bash
npm install
```
3. Run Mongo + API
```bash
docker compose up -d mongo
npm run dev --workspace @true-vendo/api
```
4. Run Admin
```bash
npm run dev --workspace @true-vendo/admin-panel
```
5. Run Website
```bash
npm run dev --workspace @true-vendo/business-website
```
6. Run Mobile apps (separately)
```bash
npm run start --workspace @true-vendo/customer-app
npm run android --workspace @true-vendo/customer-app
```

## Deployment Steps
1. Build API image:
```bash
docker build -t true-vendo-api ./services/api
```
2. Build web apps:
```bash
npm run build --workspace @true-vendo/admin-panel
npm run build --workspace @true-vendo/business-website
```
3. Set production env values (`JWT_SECRET`, `MONGO_URI`, `CORS_ORIGIN`, Razorpay keys).
4. Use managed MongoDB (Atlas), HTTPS ingress, and process manager or container orchestration.
5. Scale by city using geospatial indexes and city partitioning strategy in API layer.

## Multi-city Scalability Notes
- Geo-indexed shop/rider lookups
- RBAC and isolated route modules
- Stateless API for horizontal scale
- Socket.io can be extended with Redis adapter for multi-node real-time sync
