const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

const product = products.find(item => item.id === id);

if(product){

    document.getElementById("product-image").src = product.image;

    document.getElementById("product-name").innerHTML = product.name;

    document.getElementById("product-price").innerHTML = "₹" + product.price;

    document.getElementById("buy-btn").onclick = function(){

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added To Cart");

    };

}