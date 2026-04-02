const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

function renderProducts(products){
    list.innerHTML = "";
    products.forEach(element => {
        const li = document.createElement("li");

        li.className = "w-[300px] p-4 bg-gray-800 rounded-md flex flex-col items-center gap-4";

        li.innerHTML =
        `
        <img class="w-[100px] h-[100px]" src="${element.thumbnail}" alt="${element.title}">
        
        <h2 class="text-lg font-bold">${element.title}</h2>
        
        <p>ID:${element.id}</p>

        <p class="text-sm text-gray-400">${element.description}</p>

        <span class="text-green-500 font-bold text-lg">${element.price}$</span>

        <p class="text-blue-500">${element.category}</p>

        <p>${element.rating}</p>

        <p class="text-gray-400">${element.brand}</p>

        <button class="btn btn-primary">Add to cart</button>

        `
        list.appendChild(li);

    });
}

function getProducts(){
    fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => renderProducts(data.products))
}
getProducts();