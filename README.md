# Responsive Product Pricing Cards

A modern SaaS pricing section with three plans, a Monthly/Yearly billing toggle, ribbon badges and smooth hover effects. Built with plain HTML, CSS and JavaScript, with no frameworks or build step.

## Features
- Three plans: Starter, Pro (Popular) and Team (Best Value)
- Monthly/Yearly toggle that updates every price and label (yearly is about 20% cheaper)
- Prices stored in `data-monthly` / `data-yearly` attributes, so the script has no repeated numbers
- CSS Grid layout; stacks to one column below 800px with the Popular plan first
- Hover lift using `transition` and `transform`, disabled with `prefers-reduced-motion`
- Accessible: real `<button>` elements with `aria-pressed`, visible focus, text contrast of at least 4.5:1

## Tech stack
HTML5, CSS3 (Grid, transitions, custom properties), vanilla JavaScript

## Run locally
1. Clone the repo: `git clone <your-repo-url>`
2. Open the folder in VS Code
3. Right-click `index.html` and choose **Open with Live Server**

## Project structure
    index.html
    css/style.css
    js/script.js

## Note
All prices are made-up sample values for demonstration only.
