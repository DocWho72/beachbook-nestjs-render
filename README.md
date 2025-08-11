# BeachBook — NestJS Render-ready

- PostgreSQL via `DATABASE_URL` (Render Free DB)
- Auto-seed on first boot (zones, rates, 3x12 umbrellas)
- SVG map with click-to-book
- Stripe optional (Checkout + webhook)
- Blueprint `render.yaml` to create Web Service + DB on Render (Free plan)

## Local dev (optional)
```
npm install
cp .env.example .env
npm run build
node dist/main.js
# http://localhost:3000
```

## Render deploy
- Push this folder to GitHub
- Render: "New +" → "Blueprint" → select repo → "Apply"
- Open the generated URL and test
