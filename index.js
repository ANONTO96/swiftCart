const loadCategories = async () => {
    const response = await fetch('https://fakestoreapi.com/products/categories');
    const categories = await response.json();
    displayCategories(categories);
}
const displayCategories = (categories) => {
    const categoriesContainer = document.getElementById('categoriesContainer');
    categoriesContainer.innerHTML = '';
    categories.forEach(category => {
        const categoryElement = document.createElement('div');
        categoryElement.innerHTML = `
            <div onClick="loadCategoryProducts('${category}')" class="category-card btn btn-primary btn-outline hover:shadow-xl rounded-4xl transition m-3 p-3">
                <h3 class="font-semibold">${category}</h3>
            </div>
        `;
        categoriesContainer.appendChild(categoryElement);
    });
}
const loadCategoryProducts = async (category) => {
    const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
    const products = await response.json();
    displayCategoryProducts(products);
}
const displayCategoryProducts = (products) => {
    const productsContainer = document.getElementById('productsContainer');
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.innerHTML = `
            <div id="product-${product.id}" onClick="loadProductDetails(${product.id})" class="card bg-base-100 shadow-md hover:shadow-xl transition rounded-lg">
  <figure>
    <img class="h-48 w-full object-contain"
      src="${product.image}" />
  </figure>
  <div class="card-body">
    <h2 class="card-title line-clamp-1">
      ${product.title}
    </h2>
    <p class="line-clamp-2">${product.description}</p>
    <div class="card-actions">
      <div class="badge badge-outline">${product.category}</div>
      <div class="badge badge-secondary">${product.price}$</div>
      <div class="badge badge-primary"><p>rating:</p> ${product.rating.rate}</div>
      <div class="badge badge-success"><p>in stock :</p> ${product.rating.count}</div>
  </div>
</div>
        `;
        productsContainer.appendChild(productElement);
    });
}
const loadProductDetails = async (productId) => {
    const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
    const product = await response.json();
    displayProductDetails(product);
}
const displayProductDetails = (product) => {
    const productDetailsContainer = document.getElementById('details-container');
    productDetailsContainer.innerHTML = `
        <div class="bg-base-100">
  <figure>
    <img class="h-48 w-full object-contain"
      src="${product.image}" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">
      ${product.title}
    </h2>
    <p class="">${product.description}</p>
    <div class="card-actions">
      <div class="badge badge-outline">${product.category}</div>
      <div class="badge badge-secondary">${product.price}$</div>
      <div class="badge badge-primary"><p>rating:</p> ${product.rating.rate}</div>
      <div class="badge badge-success"><p>in stock :</p> ${product.rating.count}</div>
  </div>
</div>
    `;
    document.getElementById('productDetailsModal').showModal();
}
const loadProducts = async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json();
    displayProducts(products);
}
displayProducts = (products) => {
    const productsContainer = document.getElementById('productsContainer');
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.innerHTML = `
            <div id="product-${product.id}" onClick="loadProductDetails(${product.id})" class="card bg-base-100 shadow-md hover:shadow-xl transition rounded-lg">
  <figure>
    <img class="h-48 w-full object-contain"
      src="${product.image}" />
  </figure>
  <div class="card-body">
    <h2 class="card-title line-clamp-1">
      ${product.title}
    </h2>
    <p class="line-clamp-2">${product.description}</p>
    <div class="card-actions">
      <div class="badge badge-outline">${product.category}</div>
      <div class="badge badge-secondary">${product.price}$</div>
      <div class="badge badge-primary"><p>rating:</p> ${product.rating.rate}</div>
      <div class="badge badge-success"><p>in stock :</p> ${product.rating.count}</div>
  </div>
</div>
        `;
        productsContainer.appendChild(productElement);
    });
}
loadProducts();
loadCategories()