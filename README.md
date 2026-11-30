# Craftory Cards — GitHub Pages

This is a static HTML/CSS/JavaScript website. It is ready to publish with GitHub Pages.

## Files
- `index.html` — website page
- `style.css` — design and responsive layout
- `script.js` — search, category filters, favorites, zoom, Instagram order flow, and add-card feature
- `assets/` — the 9 original portfolio images

## Publish on GitHub Pages
1. Create a GitHub repository (for example, `craftory-cards`).
2. Upload **all files and the `assets` folder** from this folder to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub to publish the site. Your URL will look like `https://YOUR-USERNAME.github.io/craftory-cards/`.

## Important about Add More Cards
GitHub Pages hosts static files and has no database. Cards added using the owner form are saved in that browser's local storage, so they remain on the same browser/device but are **not automatically published for every visitor**. To make new cards visible to everyone, add their image to `assets/` and update the `INITIAL_CARDS` list in `script.js`, then upload/commit the changes to GitHub.

Instagram ordering opens `@craftorycards`; the customer can copy/paste the order details into the Instagram conversation.
