const productsDiv = document.getElementById("products");
const form = document.getElementById("productForm");

let productsData = [];
let editId = null;

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    productsData = data;
    renderProducts();
  });

function renderProducts() {
  productsDiv.innerHTML = "";
  productsData.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}">
      <h3>${product.title}</h3>
      <div class="price">$${product.price}</div>
      <button onclick="editProduct(${product.id})">Edit</button>
      <button onclick="deleteProduct(${product.id})">Delete</button>
    `;

    productsDiv.appendChild(card);
  });
}


form.addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;
  const image = document.getElementById("image").value;

  if (editId) {
    const product = productsData.find(p => p.id === editId);
    product.title = title;
    product.price = price;
    product.image = image;
    editId = null;
  } else {

    const newProduct = {
      id: Date.now(),
      title,
      price,
      image
    };
    productsData.push(newProduct);
  }

  form.reset();
  renderProducts();
});


function deleteProduct(id) {
  productsData = productsData.filter(salom => salom.id !== id);
  renderProducts();
}


