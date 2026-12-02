# product-repo

Sample application for the tutorial How to keep your documentation in sync with your product.

The application is a small in-memory delivery API. It has delivery routes, user routes, and a shared store. It uses plain JavaScript and has no runtime dependencies.

## Layout

- `src/routes/deliveries.js` creates, retrieves, lists, replays, and marks deliveries.
- `src/routes/users.js` creates, retrieves, and lists users.
- `src/store.js` keeps deliveries and users in memory.
- `scripts/` is empty and ready for the tutorial impact script.
- `.github/workflows/` is empty and ready for the tutorial workflow.
