# Responsive Product Pricing Cards

Three-plan SaaS pricing section with a Monthly/Yearly toggle, Popular / Best Value ribbons and hover effects. Plain HTML, CSS and JavaScript, with no build step.

## Run in VS Code
1. Unzip and open the folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension.
3. Right-click `index.html` > **Open with Live Server** (or just double-click `index.html`).

## Publish
Push the folder to GitHub and enable GitHub Pages (Settings > Pages > main branch / root), or drag the folder onto Netlify Drop.

## Checklist
- Three plans, highlighted Popular (Pro), Best Value (Team)
- Toggle updates every price and label (`data-monthly` / `data-yearly`)
- Hover lift with `translateY(-6px)`; disabled under `prefers-reduced-motion`
- Single column below 800px, Popular first; tested at 360, 768, 1280px
- `<button>` toggle with `aria-pressed`, visible focus, contrast of at least 4.5:1
- Yearly = about 20% below 12 x monthly (e.g. 499 x 12 = 5988, yearly 4790)

## Structure
```
pricing-cards/
  index.html
  css/style.css
  js/script.js
  README.md
```
