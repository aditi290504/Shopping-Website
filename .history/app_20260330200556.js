/******************** CONTACT FORM ********************/
const formData = document.querySelector(".contact_form");

if (formData) {
    formData.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("Name").value;
        const email = document.getElementById("email").value;
        const number = document.getElementById("contact").value;
        const msg = document.getElementById("message").value;

        let response = document.querySelector(".error-msg");

        // create error element if not exists
        if (!response) {
            response = document.createElement("p");
            response.classList.add("error-msg");
            formData.appendChild(response);
        }

        // validation
        if (name === "" || email === "" || number === "") {
            response.innerText = "Please enter valid details!";
            response.style.color = "red";
            return;
        }

        // success case
        response.innerText = "Message sent successfully ✅";
        response.style.color = "green";

        console.log(name, email, number, msg);

        formData.reset(); // clear form
    });
}

/******************** CART LOGIC ********************/

// global cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/******** ADD TO CART ********/
function addToCart(name, price) {
    const product = {
        name: name,
        price: price
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart 🛒");
}

/******** DISPLAY CART ********/
function displayCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return; // prevents error on other pages

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty 🛒</p>";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price;

        const div = document.createElement("div");

        div.innerHTML = `
            <p>${item.name} - ₹${item.price}</p>
            <button onclick="removeItem(${index})" class="cart_btn">Remove</button>
        `;

        div.classList.add("cart_Element");

        cartItems.appendChild(div);
    });

    // total price
    const totalDiv = document.createElement("h3");
    totalDiv.innerText = "Total: ₹" + total;

    const purchaseBtn = document.createElement("div");
    purchaseBtn.innerHTML = '<button onclick ="purchase()" class="btn_purchase">Purchase</button>'

    cartItems.appendChild(totalDiv);
    cartItems.appendChild(purchaseBtn);
}

/******** REMOVE ITEM ********/
function removeItem(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

if (document.getElementById("cartItems")) {
    displayCart();
}

function purchase(){
    const cartItems = document.getElementById("cartItems");
    if(!cartItems){
        return;
    }
    if(cartItems){
         cartItems.innerHTML = "";
         cartItems.innerHTML = "<p>Your cart is empty 🛒</p>";
         return;
    }
}