# Shelfscan

Shelfscan is a small, multilingual book-inventory app built for GitHub Pages. It scans ISBN barcodes with the device camera, finds book titles and authors, groups books by a user-defined location, and exports the collection to CSV or Google Sheets.

## Features

- Camera scanning for EAN-13, EAN-8, UPC-A, and UPC-E barcodes
- ISBN-10 and ISBN-13 checksum validation
- Book lookup through Open Library with Google Books as a fallback
- English, Russian, and Ukrainian interface
- Device-local persistence with `localStorage`
- Editable titles and authors
- Duplicate protection within the same location
- UTF-8 CSV download and tab-separated clipboard copy for Google Sheets
- Responsive layout for phones and desktop browsers

## Run locally

```bash
npm install
npm run dev
```

Camera access normally requires HTTPS or `localhost`. Open the local address shown by Vite, set a location such as `BOX-001`, then start the camera or type an ISBN manually.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository whose default branch is `main`.
2. Open **Settings → Pages** in the repository.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or run **Deploy Shelfscan to GitHub Pages** from the Actions tab.

The included workflow builds the static site and deploys the `dist` directory. No API keys or server are required.

## Data and privacy

Inventory records are stored only in the current browser. They are not synchronized between devices. Export important inventories before clearing browser data. Book metadata requests send the scanned ISBN to Open Library and, when needed, Google Books.
