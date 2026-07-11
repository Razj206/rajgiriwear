// CART PAGE

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const totalBox = document.getElementById("cart-total");


function showCart(){

    cartItems.innerHTML = "";

    let total = 0;


    cart.forEach((item,index)=>{

        total += item.price;


        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" width="100">

            <div>

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>

        </div>

        `;

    });


    totalBox.innerHTML = total;

}



function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    showCart();

}


showCart();