const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
const bagItems = JSON.parse(localStorage.getItem("novaBagItems") || "[]");

if (!Array.isArray(bagItems)) {
  throw new TypeError("Saved Nova bag data must be an array.");
}

const sizes = {
  "14-inch": { price: 1499, model: "AetherBook Pro 14" },
  "16-inch": { price: 1799, model: "AetherBook Pro 16" },
};

const finishes = {
  graphite: "Graphite",
  silver: "Silver",
  forest: "Forest",
};

const galleryCaptions = [
  "POWER, WITHOUT THE WEIGHT.",
  "A PLACE FOR EVERY BIG IDEA.",
  "MADE FOR YOUR EVERYDAY.",
  "READY WHEN INSPIRATION STRIKES.",
];

const accountToggle = document.getElementById("account-toggle");
const accountMenu = document.getElementById("account-menu");
const bagToggle = document.getElementById("bag-toggle");
const bagMenu = document.getElementById("bag-menu");
const bagCount = document.getElementById("bag-count");
const bagItemCount = document.getElementById("bag-item-count");
const bagSummary = document.getElementById("bag-summary");
const productPrice = document.getElementById("product-price");
const monthlyPrice = document.getElementById("monthly-price");
const priceModel = document.getElementById("price-model");
const cartFeedback = document.getElementById("cart-feedback");
const finishCurrent = document.getElementById("finish-current");
const slideCurrent = document.getElementById("slide-current");
const slideCaption = document.getElementById("slide-caption");
const galleryImages = [...document.querySelectorAll(".gallery-image")];
const galleryThumbs = [...document.querySelectorAll(".gallery-thumb")];

const userName = currentUser?.firstName?.trim() || "Guest";
const accountAvatar = document.getElementById("account-avatar");
document.getElementById("current-user-name").textContent = userName;
document.getElementById("menu-user-name").textContent = currentUser
  ? `${currentUser.firstName || ""} ${currentUser.lastName || ""}`.trim() || userName
  : userName;
document.getElementById("menu-user-email").textContent =
  currentUser?.email || "Sign in to sync your account";
accountAvatar.textContent = userName.charAt(0).toUpperCase();

const accountManage = document.getElementById("account-manage");
const signoutButton = document.getElementById("signout-button");
if (currentUser) {
  accountManage.textContent = "Manage account";
  signoutButton.hidden = false;
}

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const formatMonthlyPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

const updatePrice = () => {
  const selectedSize = document.querySelector('input[name="size"]:checked').value;
  const { price, model } = sizes[selectedSize];
  priceModel.textContent = model;
  productPrice.textContent = formatPrice(price);
  monthlyPrice.textContent = formatMonthlyPrice(price / 12);
};

const updateBag = () => {
  const count = bagItems.length;
  bagCount.textContent = String(count);
  bagItemCount.textContent = `${count} ${count === 1 ? "item" : "items"}`;
  if (count === 0) {
    bagSummary.textContent = "Your next favorite thing belongs here.";
    return;
  }

  const latestItem = bagItems[count - 1];
  bagSummary.textContent = `${latestItem.model}, ${latestItem.size} · ${formatPrice(latestItem.price)}`;
};

const setMenuOpen = (toggle, menu, open) => {
  toggle.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
};

const setSlide = (index) => {
  const activeIndex = (index + galleryImages.length) % galleryImages.length;
  galleryImages.forEach((image, imageIndex) => {
    const active = imageIndex === activeIndex;
    image.classList.toggle("is-active", active);
    image.setAttribute("aria-hidden", String(!active));
  });
  galleryThumbs.forEach((thumbnail, thumbnailIndex) => {
    const active = thumbnailIndex === activeIndex;
    thumbnail.classList.toggle("is-active", active);
    if (active) {
      thumbnail.setAttribute("aria-current", "true");
    } else {
      thumbnail.removeAttribute("aria-current");
    }
  });
  slideCurrent.textContent = String(activeIndex + 1).padStart(2, "0");
  slideCaption.textContent = galleryCaptions[activeIndex];
};

document.querySelectorAll('input[name="size"]').forEach((input) => {
  input.addEventListener("change", updatePrice);
});

document.querySelectorAll('input[name="finish"]').forEach((input) => {
  input.addEventListener("change", () => {
    finishCurrent.textContent = finishes[input.value];
  });
});

galleryThumbs.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    setSlide(Number(thumbnail.dataset.slide));
  });
});

document.getElementById("gallery-prev").addEventListener("click", () => {
  const activeIndex = galleryImages.findIndex((image) =>
    image.classList.contains("is-active"),
  );
  setSlide(activeIndex - 1);
});

document.getElementById("gallery-next").addEventListener("click", () => {
  const activeIndex = galleryImages.findIndex((image) =>
    image.classList.contains("is-active"),
  );
  setSlide(activeIndex + 1);
});

document.getElementById("add-to-bag").addEventListener("click", () => {
  const selectedSize = document.querySelector('input[name="size"]:checked').value;
  const selectedFinish = document.querySelector('input[name="finish"]:checked').value;
  const item = {
    model: sizes[selectedSize].model,
    size: selectedSize === "14-inch" ? '14"' : '16"',
    finish: finishes[selectedFinish],
    price: sizes[selectedSize].price,
  };
  bagItems.push(item);
  localStorage.setItem("novaBagItems", JSON.stringify(bagItems));
  updateBag();
  cartFeedback.textContent = `${item.model} in ${item.finish} added to your bag.`;
  bagToggle.classList.add("has-update");
  window.setTimeout(() => bagToggle.classList.remove("has-update"), 450);
});

accountToggle.addEventListener("click", () => {
  const open = accountToggle.getAttribute("aria-expanded") !== "true";
  setMenuOpen(accountToggle, accountMenu, open);
  setMenuOpen(bagToggle, bagMenu, false);
});

bagToggle.addEventListener("click", () => {
  const open = bagToggle.getAttribute("aria-expanded") !== "true";
  setMenuOpen(bagToggle, bagMenu, open);
  setMenuOpen(accountToggle, accountMenu, false);
});

signoutButton.addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".account-wrap")) {
    setMenuOpen(accountToggle, accountMenu, false);
  }
  if (!event.target.closest(".bag-wrap")) {
    setMenuOpen(bagToggle, bagMenu, false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(accountToggle, accountMenu, false);
    setMenuOpen(bagToggle, bagMenu, false);
  }
});

updatePrice();
updateBag();
