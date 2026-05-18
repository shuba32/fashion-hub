let cartItems = [];

function login(){

    let username =
    document.getElementById("username").value;

    if(username === ""){

        alert("Please Enter Username");

    }else{

        // Hide Login Page
        document.getElementById("loginPage")
        .style.display = "none";

        // Show Website
        document.getElementById("mainWebsite")
        .style.display = "block";

        // Show User Name
        document.getElementById("userName")
        .innerText = "Welcome " + username;
    }
}

/* Shop Now */
function shopnow(){

    document.getElementById("products")
    .style.display = "flex";

    document.getElementById("Cart")
    .style.display = "block";
}
/* Cart */
function addcart(product){

    let index = cartItems.indexOf(product);

    if(index === -1){

        cartItems.push(product);

        alert(product + " Added");

    }else{

        cartItems.splice(index,1);

        alert(product + " Removed");
    }

    document.getElementById("Cart").innerText =
    "Cart Items: " + cartItems.length;
}
function showHome(){

    document.querySelector(".hero")
    .style.display = "flex";

    document.getElementById("products")
    .style.display = "none";

    document.getElementById("contact")
    .style.display = "none";

    document.getElementById("Cart")
    .style.display = "none";
}

function showProducts(){

    document.querySelector(".hero")
    .style.display = "none";

    document.getElementById("products")
    .style.display = "flex";

    document.getElementById("contact")
    .style.display = "none";

    document.getElementById("Cart")
    .style.display = "block";
}

function showContacts(){

    document.querySelector(".hero")
    .style.display = "none";

    document.getElementById("products")
    .style.display = "none";

    document.getElementById("contact")
    .style.display = "block";

    document.getElementById("Cart")
    .style.display = "none";
}