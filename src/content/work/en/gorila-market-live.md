---
title: "Gorila Market Live"
summary: "A live stock viewer for a mobile investment app, designed from wireframe to hand-off."
year: "2020"
kind: "design"
tags: ["app", "ux research", "fintech"]
status: "finished"
role: "Product Designer"
team: ["React development", "Back-end development", "Product owner"]
tools: ["Sketch", "Abstract", "Zeplin", "React"]
duration: "February to April 2020"
cover: "poster"
order: 3
featured: true
translated: true
links: []
agencyNote: false
---

Gorila is an investment management app for a market-savvy Brazilian audience. It started when a group of fund managers decided to turn the tools they had built internally for their clients' portfolios into a web app. This case study covers the Stocks Viewer feature: a live view of stock prices for people who check the market during trading hours.

## Problem

Investors hold assets in many places. Gorila centralizes their portfolios and shows a general overview, a breakdown by asset class and expanded views of price changes over time. The app was free, with premium individual memberships and B2B accounts for managers of many accounts.

The platform was a React web app for desktop and, later, a React Native mobile app with fewer features. Most of my work until then had been adapting desktop views to mobile. Live Market Data was the first feature commissioned exclusively for mobile, and the first one I led without a desktop feature to reference. I drew it from wireframe to final hand-off.

## Research

I talked to finance professionals, in person and on WhatsApp (about 20 people), and collected the five kinds of apps they used to check stock prices during trading hours: TradeMap (the main competitor), Investing.com, Bloomberg, Yahoo Finance, the iOS Stocks app, and the apps of investment firms such as XP, Órama and Vitreo.

## Use cases and principles

Two flows came out of the research:

- **Cabin:** the user picks a handful of favorite stocks, no more than a dozen, and focuses on them.
- **Grandstand:** the user watches many stocks in a zoomed-out view, like watching all the horses race while betting on none.

Talks with long-time and new users of stock apps gave three design principles:

- **Familiarity:** navigating information should feel like the third-party tools people already use.
- **Neatness:** numbers and charts must not clutter the screen. Clarity comes first.
- **Personalization:** users decide which stocks they see.

## Wireframes and prototype

Before digital screens, a person manually updated stock tickets on a wall of columns and rows listing every asset on an exchange, and investors crowded around it. Those letterboards became tables on the first digital monitors, and later a single scrollable column of tickets on our phones.

<div class="ph-row "><div class="ph ph--poster" role="img" aria-label="Main view (placeholder)"></div><div class="ph ph--poster" role="img" aria-label="Stock details (placeholder)"></div><div class="ph ph--poster" role="img" aria-label="Prototype (placeholder)"></div></div>

### Main view

Every app I researched presented stocks this way, sometimes two per line on large screens. One-line, full-width cells were easier to read on mobile.

- A bar on the left of each cell shows the color of its asset class. The feature also covered currencies, crypto, funds and US stocks.
- The ticker code (four letters and a number, like ITSA4, MGLU3 or PETR3) is the bold title of the cell. The price sits opposite it on the same line, with the percentage change below and the market-standard green and red arrows.
- A search button and input filter by code or company name.
- Long-pressing a ticker removes it from the main view.
- A LIVE button was a premium feature. Free users got the last hour of trades, updated hourly.

### Stock details

Tapping a ticker opens an individual view with its price history and other details.

### Prototype

I built interactive Sketch prototypes to validate the flow and collect feedback from potential users.

## Feedback and iteration

Watching users go through the prototype in Sketch Mirror led to several changes:

- A plus sign replaced the magnifying glass for adding stocks.
- Stocks the user had purchased were added by default.
- Sliding a cell to the right favorites or unfavorites it and shows details, instead of a long-press.

## Hand-off

The final design was a clean one-line stock viewer in Gorila's Material Design-based style. It became the fifth item in the bottom navigation, next to the four existing features (dashboard, wallet, buy/sell button and advanced tools shortcut), so it was easy to reach.

## Closing thoughts

Familiar layouts and interactions, plus pre-filled and personalized stocks, gave an informed user base something that worked right away. Many Gorila users told us in reviews that they had switched to our app for watching the market.
