# SF Airbnb Listings Demo

This project displays the first 50 Airbnb listings from the local JSON dataset using AJAX with `fetch` and `await`.

## Features

- Loads `airbnb_sf_listings_500.json` asynchronously
- Displays listing name, description, amenities, host name and photo, price, and thumbnail
- Includes a search filter for host, amenity, or neighborhood
- Adds a creative "Suggest a stay" button to highlight a random listing
- Shows listing count and average price dynamically

## How to use

1. Open `index.html` in your browser.
2. The page will load the first 50 listings from `airbnb_sf_listings_500.json`.
3. Use the filter input to narrow results.
4. Click "Suggest a stay" to highlight a random listing.

## Deployment

To deploy, publish this folder via GitHub Pages from the repository settings.

Example GitHub Pages URL:

`https://<your-github-username>.github.io/<repo-name>/`

Replace `<your-github-username>` and `<repo-name>` with the actual GitHub account and repository name.

## Notes

This implementation uses modern JavaScript modules, Bootstrap for layout, and custom CSS for cards and highlighted listings.
