const grid = document.querySelector(".grid");
const countLabel = document.querySelector("#wall-count");
const loadStatus = document.querySelector(".load-status");
const baseUrl = "https://raw.githubusercontent.com/vimlinuz/wall-archive/main/";
const dataUrl = "./generated.json";
const wallsPerPage = 24;

function displayName(path) {
  return path
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ");
}

function renderPage(walls, page) {
  const offset = (page - 1) * wallsPerPage;
  const end = Math.min(offset + wallsPerPage, walls.length);
  const fragment = document.createDocumentFragment();
  for (let i = offset; i < end; i++) {
    const wallpaper = walls[i];
    const path = wallpaper.path;
    const link = document.createElement("a");
    link.href = baseUrl + path.split("/").map(encodeURIComponent).join("/");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Open wallpaper: " + displayName(path));
    const image = document.createElement("img");
    image.src = link.href;
    image.alt = displayName(path);
    image.width = wallpaper.width;
    image.height = wallpaper.height;
    image.loading = "lazy";
    image.decoding = "async";
    link.append(image);
    fragment.append(link);
  }
  grid.append(fragment);
  loadStatus.textContent = `Showing ${offset + 1}–${end} of ${walls.length}`;
}

function renderPagination(page, total) {
  if (total <= 1) return;
  const nav = document.querySelector(".pagination");

  function addLink(number, label, direction) {
    const link = document.createElement("a");
    link.href = `?page=${number}#gallery`;
    link.textContent = label;
    if (direction) {
      link.rel = direction;
      link.setAttribute("aria-label", label);
    } else {
      link.setAttribute("aria-label", "Page " + number);
      if (number === page) link.setAttribute("aria-current", "page");
    }
    nav.append(link);
  }

  if (page > 1) addLink(page - 1, "Previous", "prev");
  let last = 0;
  for (let i = 1; i <= total; i++) {
    if (i !== 1 && i !== total && Math.abs(i - page) > 1) continue;
    if (i > last + 1) nav.append("…");
    addLink(i, String(i));
    last = i;
  }
  if (page < total) addLink(page + 1, "Next", "next");
}

async function init() {
  try {
    const response = await fetch(dataUrl);
    if (!response.ok)
      throw new Error("Request failed (" + response.status + ")");
    const data = await response.json();
    const walls = Array.isArray(data.files) ? data.files : [];
    countLabel.textContent = String(walls.length).padStart(2, "0");
    if (!walls.length) {
      loadStatus.textContent = "No wallpapers found in the collection.";
      return;
    }
    const total = Math.ceil(walls.length / wallsPerPage);
    const requested = Number(new URLSearchParams(location.search).get("page"));
    const page =
      Number.isInteger(requested) && requested > 0
        ? Math.min(requested, total)
        : 1;
    renderPage(walls, page);
    renderPagination(page, total);
  } catch (error) {
    console.error("Failed to load wallpapers", error);
    loadStatus.textContent =
      "Could not load the collection. Check your connection and refresh.";
  }
}

init();
