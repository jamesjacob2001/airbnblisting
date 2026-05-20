function MainModule(listingsID = "#listings") {
  const me = {};
  const listingsElement = document.querySelector(listingsID);
  const countElement = document.querySelector("#listingCount");
  const averagePriceElement = document.querySelector("#averagePrice");
  const filterInput = document.querySelector("#filterInput");
  const randomListingBtn = document.querySelector("#randomListingBtn");

  let allListings = [];
  let currentListings = [];

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripHtml(html) {
    const template = document.createElement("div");
    template.innerHTML = html || "";
    return template.textContent || template.innerText || "";
  }

  function formatPrice(price) {
    return price ? price.toString().trim() : "$0.00";
  }

  function getAmenityBadges(amenities) {
    if (!Array.isArray(amenities) || amenities.length === 0) {
      return '<span class="text-muted">No amenities listed</span>';
    }

    return amenities
      .slice(0, 6)
      .map((amenity) => `<span class="badge bg-secondary me-1 mb-1">${escapeHtml(amenity)}</span>`)
      .join("");
  }

  function getListingCode(listing) {
    const description = stripHtml(listing.description).slice(0, 160) + "...";
    const amenitiesHtml = getAmenityBadges(listing.amenities);
    const hostImage = listing.host_picture_url || listing.host_thumbnail_url || "https://via.placeholder.com/64";
    const superhostBadge = listing.host_is_superhost ? '<span class="badge bg-info text-dark ms-1">Superhost</span>' : "";
    const highlightClass = listing.__highlight ? "highlighted-card" : "";

    return `
      <div class="col-12 col-md-6 col-xl-4">
        <article class="listing-card card h-100 ${highlightClass}" data-listing-id="${listing.id}">
          <div class="position-relative overflow-hidden rounded-top">
            <img
              src="${escapeHtml(listing.picture_url)}"
              class="card-img-top"
              alt="${escapeHtml(listing.name)}"
            />
            <div class="price-tag position-absolute top-0 end-0 m-3 px-3 py-2 bg-dark text-white rounded-3 shadow-sm">
              ${escapeHtml(formatPrice(listing.price))}
            </div>
          </div>
          <div class="card-body d-flex flex-column gap-3">
            <div>
              <h3 class="h5 listing-title mb-1">${escapeHtml(listing.name)}</h3>
              <div class="small text-muted">
                ${escapeHtml(listing.room_type || listing.property_type || "Stay")}
                • ${escapeHtml(listing.neighbourhood_cleansed || listing.neighbourhood || "San Francisco")}
                ${superhostBadge}
              </div>
            </div>
            <p class="listing-description text-muted mb-2">${escapeHtml(description)}</p>
            <div class="mb-2">
              <div class="small text-uppercase text-secondary mb-1">Top amenities</div>
              <div class="amenities-list">${amenitiesHtml}</div>
            </div>
            <div class="host-card d-flex align-items-center gap-3 mt-auto pt-2 border-top">
              <img src="${escapeHtml(hostImage)}" alt="${escapeHtml(listing.host_name)}" class="host-avatar" />
              <div>
                <div class="fw-semibold">${escapeHtml(listing.host_name || "Host")}</div>
                <div class="small text-muted">Hosted since ${escapeHtml((listing.host_since || "").slice(0, 10))}</div>
              </div>
            </div>
            <div class="listing-meta d-flex justify-content-between align-items-center small text-muted">
              <span>${escapeHtml(listing.number_of_reviews || 0)} reviews</span>
              <span>${escapeHtml(listing.availability_30 || 0)} nights open</span>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function updateSummary(listings) {
    const total = listings.length;
    countElement.textContent = total;

    const avgPrice = listings.reduce((sum, listing) => {
      const priceNumber = Number(String(listing.price || "").replace(/[^0-9.]/g, ""));
      return sum + (Number.isFinite(priceNumber) ? priceNumber : 0);
    }, 0);

    averagePriceElement.textContent = total ? `$${(avgPrice / total).toFixed(2)}` : "--";
  }

  function redraw(listings) {
    listingsElement.innerHTML = listings.map(getListingCode).join("");
  }

  function matchesFilter(listing, query) {
    if (!query) return true;
    const combined = [
      listing.name,
      stripHtml(listing.description),
      listing.host_name,
      listing.neighbourhood_cleansed,
      listing.neighbourhood,
      ...(Array.isArray(listing.amenities) ? listing.amenities : []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return combined.includes(query.toLowerCase());
  }

  function filterListings() {
    const query = filterInput.value.trim();
    currentListings = allListings.filter((listing) => matchesFilter(listing, query));
    redraw(currentListings);
    updateSummary(currentListings);
  }

  function highlightListing(id) {
    allListings.forEach((listing) => {
      listing.__highlight = listing.id === id;
    });
    redraw(currentListings);
  }

  async function loadData() {
    const response = await fetch("./airbnb_sf_listings_500.json");
    const listings = await response.json();

    allListings = listings.slice(0, 50);
    currentListings = [...allListings];

    updateSummary(currentListings);
    redraw(currentListings);
  }

  filterInput.addEventListener("input", filterListings);

  randomListingBtn.addEventListener("click", () => {
    if (!currentListings.length) return;
    const randomIndex = Math.floor(Math.random() * currentListings.length);
    const chosen = currentListings[randomIndex];

    highlightListing(chosen.id);
    const element = document.querySelector(`[data-listing-id="${chosen.id}"]`);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

const main = MainModule();
main.loadData();