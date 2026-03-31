let formData = document.querySelector(".contact_form");

if(formData){

}





let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    const product = {
        name: name,
        price: price
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart 🛒");
}


function displayCart() {
    const cartItems = document.getElementById("cartItems");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p>${item.name} - ₹${item.price}</p>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(div);
    });
}

displayCart();


function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart(); // refresh UI
}

let total = 0;

cart.forEach(item => {
    total += item.price;
});

const totalDiv = document.createElement("h3");
totalDiv.innerText = "Total: ₹" + total;

cartItems.appendChild(totalDiv);