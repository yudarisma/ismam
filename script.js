const API = "https://dummyjson.com/products";

const grid = document.getElementById("grid");
const moreBtn = document.getElementById("moreBtn");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");

let skip = 0;

async function getProducts(reset) {
  if (reset) {
    skip = 0;
    grid.innerHTML = "";

  }
  let url = API;
 
  if (searchEl.value) url = `${API}/searchq=${searchEl.value}`;
  if (categoryEl.value) url = `${API}/category/${categoryEl.value}`;

  const sep = url.includes("?") ? "&" : "?"; 

  grid.style.gridTemplateColumns = "repeat(4, 1fr";
  try {
    const response = await fetch(`${url}${sep}limit=12&skip=${skip}`);
    const data = await response.json();

    data.products.forEach((product) => {
      grid.innerHTML += `
        <article class="card">
          <img src="${product.thumbnail}" alt="${product.title}">
          <div class="card-body">
            <span class="cat">${product.category}</span>
            <h3>${product.title}</h3>
            <p class="description">${product.description}</p>
            <div class="row">
              <span class="price">$${product.price}</span>
            </div>
          </div>
        </article>`;
    });

    skip += data.products.length;
    moreBtn.hidden = skip >= data.total;
  } catch (error) {
    grid.innerHTML = "Gagal memuat produk: " + error.message;
    console.log(error);
    
  }
}

async function getCategories() {
  const response = await fetch(`${API}/category-list`);
  const list = await response.json();

  list.forEach((name) => {
    categoryEl.innerHTML += `<option value="${name}">${name}</option>`;});
}

moreBtn.addEventListener("click", () => getProducts(false));

searchEl.addEventListener("input", () => {categoryEl.value = "";getProducts(true);
});

categoryEl.addEventListener("change", () => {searchEl.value = "";getProducts(true);
});

getCategories();
getProducts(true);