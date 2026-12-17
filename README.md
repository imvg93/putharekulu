# Naidu Putharekulu · Online Ordering Demo

A demo web app for taking putharekulu orders online. It is built with React and Tailwind, mobile first (designed at 390px).
**There is no backend and no real payments.** Everything is saved in the browser (localStorage), so you can
place an order in the shop and then manage it in the owner dashboard.

## Run it

```bash
npm install
npm run dev          # prints a Local and a Network URL
```

To show it on a phone, connect the phone to the **same Wi‑Fi** and open the **Network** URL
(for example `http://192.168.1.20:5173`). For a production build, run `npm run build && npm run preview`.

- Shop: `/#/`
- Owner dashboard: `/#/admin` (a plain `/admin` URL also redirects there)

## Swapping in real data

Every price, product, review, coupon, shop detail and sample order is in **`src/config/shop.js`**.
Items marked `SAMPLE` are placeholders. The WhatsApp number (720 722 4597) comes from the logo.
UI text in English and Telugu is in `src/i18n.js`.

Product art is drawn in code (`src/components/SweetArt.jsx`) until real photos are uploaded.
Upload photos from **Owner dashboard → Products → Edit → Upload photo**.

## Demo controls

- Tap the red **DEMO** label to open the owner dashboard or to **reset all demo data**.
- **Demo fill** buttons on checkout and the bulk enquiry form fill in sample details quickly.
- If the shop and `/admin` are open in two tabs of the same browser, they update live.
  (Separate devices do not share data, because there is no server.)

## Suggested live demo script

1. Home → scroll through the hero, categories, offers, how it's made, reviews and Instagram. Tap **తె** to show Telugu.
2. Menu → search "dry", filter by category → open Royal Dry Fruit → pick 20 pieces → **Order now**.
3. Checkout → **Demo fill** → apply WELCOME10 → UPI → Pay → confirmation with live tracking.
4. Tap DEMO → Owner dashboard → the new order is at the top → **Preparing → Packed → Shipped**.
5. Go back to Orders in the shop and the tracking has updated. Then show Products (mark one sold out), Coupons and Enquiries.
