## Group number 06

| Name | Shop | Feature | Branch | Folder |
| :--- | :--- | :---: | :--- | :--- |
| Nera Sofiya | Shawarma House | Allergen and Halal Info | shop-2410350, feature-allergen-halal | src/features/allergen-halal |
| Nur Aisyah Munirah | Aisyah's Kitchen | Ratings and Reviews | shop-2410656, feature-ratings | src/features/ratings |
| Nur Azyuni | Universal Coffee | Promotions | shop-2413546, feature-promotions | src/features/promotions |
| Irdina Aliyah | Sweet Treats | Favourites | shop-2415246, feature-favourites |src/feature/favourites |
| Akalili Dahlia | Dahl's Japanese Ramen | Opening hours and Sold Out | shop-2416464, feature-opening-hours-sold-out | src/feature/opening-soldout |

## Live URL
https://s1-team-06.web.app/

## Offline behaviour (v1.1)
 
| What | Handled by | Strategy / behaviour | Owner |
|---|---|---|---|
| App shell (HTML, JS, CSS, icons) | Precache | Precache | Setup lead (2410350) |
| Page URLs (/shop/:id, /orders) | navigateFallback | index.html | Setup lead |
| /__/auth/ (Google sign-in) | Denylist | Network only | Setup lead |
| Menu photos | menu-images | CacheFirst | Setup lead |
| Firestore data | Firestore cache | Cached reads, queued writes | Setup lead |
| Allergen & halal metadata | allergen-halal-meta | StaleWhileRevalidate | 2410350 |
| Halal & allergen filter screen | Firestore cache | Saved copy, changes queued | 2410350 |


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
