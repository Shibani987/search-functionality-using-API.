# API Search App

A simple search interface that uses the Wikipedia API to fetch and display article results.

## Features

- Search Wikipedia from the browser
- Shows article titles, short previews, and article links
- Loading, empty, and error states
- Responsive layout for desktop and mobile
- No external libraries required

## Project Structure

```text
day17/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

Open `index.html` directly in your browser.

## How It Works

- `index.html` contains the search form and results container.
- `style.css` handles layout, responsive design, and visual styling.
- `script.js` calls the Wikipedia API with `fetch()` and renders the results.

## API Used

Wikipedia API:

```text
https://en.wikipedia.org/w/api.php
```
