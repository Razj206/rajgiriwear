//=========================
// PRODUCT RENDER
//=========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productGrid = document.getElementById("product-grid");

if (productGrid) {

    productGrid.innerHTML = "";

    products.forEach((product, index) => {

        productGrid.innerHTML += `

        <div class="product-card">

            <div class="product-image">

                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                </a>

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <button onclick="addToCart(${index})">
                    Add To Cart
                </button>

            </div>

        </div>

        `;

    });

}



function addToCart(index){

    cart.push(products[index]);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

    alert(products[index].name + " added to cart");

}



//=========================
// CART COUNT
//=========================

function updateCart(){

    const cartIcon = document.querySelector(".cart-count");

    if(cartIcon){

        cartIcon.innerHTML = cart.length;

    }

}

updateCart();
//=========================
// SEARCH SYSTEM
//=========================

const searchInput = document.getElementById("search-input");

if(searchInput){

    searchInput.addEventListener("keyup",()=>{

        const value = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".product-card");

        cards.forEach(card=>{

            const title = card.querySelector("h3").innerText.toLowerCase();

            if(title.includes(value)){

                card.style.display="block";

            }else{

                card.style.display="none";

            }

        });

    });

}