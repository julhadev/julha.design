---
title: "lamen.recife.br"
summary: "A ramen review site generated from a CSV file and a small script, bringing an Instagram archive to the web."
year: "2026"
kind: "code"
tags: ["web", "javascript", "automation"]
status: "ongoing"
role: "Design and development (solo)"
team: []
tools: ["Figma", "HTML, CSS, JavaScript", "Bootstrap"]
duration: "December 2025 to present"
cover: "landscape"
order: 1
featured: true
translated: true
links: [{"label": "Instagram", "url": "https://instagram.com/lamen.recife"}]
agencyNote: true
---

In 2022 I started trying every ramen place in my hometown, Recife, and documenting each visit with photos and a review on Instagram. In late 2025 I started coding a website that replicates that content on the web.

## Architecture

The first thing I wrote was a script called `irasshaimase.js`. (*Irasshaimase* is the greeting restaurant staff say when a customer walks in.) When I run it, it asks for a restaurant name, a star rating and the coordinates. It then adds a line to `restaurants.csv` and creates a `restaurant-name.html` page.

The home page reads every row of the CSV and builds the cards dynamically, with slugs for the cover image and the URL. The only thing I edit by hand in each restaurant page is the review text.

ChatGPT helped me set up the code. I described the behavior I wanted, mostly because I did not want to build a card by hand on the home page every time I add a restaurant.

## Design

It is a personal project and I lead it on every front, so I started with the engineering. The interface is still simple and uses Bootstrap classes for everything. The next sprint is about design: making it more visually appealing and improving the experience based on visitors' feedback.

<div class="ph-row ph-row--2"><div class="ph ph--landscape" role="img" aria-label="Home page of lamen.recife.br (placeholder)"></div><div class="ph ph--landscape" role="img" aria-label="A restaurant page (placeholder)"></div></div>
