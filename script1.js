let cart = 0;

const buttons = document.querySelectorAll(".cart-btn");

const count = document.getElementById("cart-count");

buttons.forEach(button => {

button.addEventListener("click", () => {

cart++;

count.textContent = cart;

button.innerHTML = "Added ✓";

button.style.background = "green";

setTimeout(() => {

button.innerHTML = "Add to Cart";

button.style.background = "#ff9900";

},1000);

});

});