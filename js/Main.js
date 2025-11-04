// JavaScript for dynamic product content loading
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Function to send emails in the form
function sendEmail() {
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var email = document.getElementById("email").value;
    var question = document.getElementById("question").value;

    var mailtoLink = "mailto:sYap@mcm.edu.ph" +
                     "?subject=Question from " + firstName + " " + lastName +
                     "&body=" + encodeURIComponent(question);

    window.location.href = mailtoLink;
}

// Function to load product details based on ID
function loadProductDetails(productId) {
    var productDetails = {
        "Bag1": {
            "name": "Handmade Crochet Owl Shoulder Bag",
            "price": "349 Pesos",
            "images": ["images/bag1.jpg", "images/bag1.2.jpg"],
            "colours": ["rgb(211, 185, 90)"]
        },
        "Bag2": {
            "name": "Handmade Crochet Chunky Bag",
            "price": "399 Pesos",
            "images": ["images/bag2.png","images/bag2.1.png","images/bag2.2.png"],
            "colours": ["rgb(168, 204, 196)", "rgb(248, 208, 232)"]
        },
        "Bag3": {
            "name": "Handmade Crochet Shoulder Bag With Flower",
            "price": "899 Pesos", 
            "images": ["images/bag3.png", "images/bag3.1.png"], 
            "colours": ["rgb(173, 152, 134)"] 
        },
        "Bag4": {
            "name": "Handmade 3D Leaf Bag Crochet",
            "price": "1499 Pesos",
            "images": ["images/bag4.png", "images/bag4.1.png", "images/bag4.2.png"],
            "colours": ["rgb(90, 135, 64)", "rgb(216, 169, 134)"]
        },

        "Bag5": {
            "name": "Handmade Crochet Tote Bag",
            "price": "1499 Pesos",
            "images": ["images/bag5.png", "images/bag5.1.png"],
            "colours": ["rgb(90, 135, 64)", "rgb(216, 169, 134)"]
        },

        "Bag6": {
            "name": "Handmade Crochet Hand Bag With Attachable Sling",
            "price": "999 Pesos",
            "images": ["images/bag6.png", "images/bag6.1.png"],
            "colours": ["rgb(216, 169, 134)", "rgb(232, 226, 203)"]
        },

        "Hair1": {
            "name": "Handmade Hair Clip Sea Animals Crochet (Whale, Octopus)",
            "price": "49 Pesos",
            "images": [
                "images/hair1.jpg",
                "images/hair1.1.jpg",
                "images/hair1.2.jpg",
                "images/hair1.3.jpg",
                "images/hair1.4.jpg",
                "images/hair1.5.jpg",
                "images/hair1.6.jpg"
            ],
            "colours": [
                "rgb(90, 203, 211)",
                "rgb(156, 161, 161)",
                "rgb(202, 177, 132)",
                "rgb(190, 132, 202)",
                "rgb(255, 164, 205)",
                "rgb(247, 255, 185)"
            ]
        },

        "Hair2": {
            "name": "Handmade Hair Clip Crochet (Bee, Lady Bug)",
            "price": "49 Pesos",
            "images": [
                "images/hair2.jpg",
                "images/hair2.1.jpg",
                "images/hair2.2.jpg"
            ],
            "colours": [
                "rgb(233, 98, 98)",
                "rgb(255, 247, 128)"
            ]
        },
        
        "Hair3": {
            "name": "Handmade Hair Clip Donut Crochet",
            "price": "49 Pesos",
            "images": [
                "images/hair3.jpg",
                "images/hair3.1.jpg",
                "images/hair3.2.jpg",
                "images/hair3.3.jpg"
            ],
            "colours": [
                "rgb(112, 49, 24)",
                "rgb(255, 155, 207)",
                "rgb(214, 178, 112)"
            ]
        },

        "Others1": {
            "name": "Unisex Handmade Beanie Crochet",
            "price": "375 Pesos",
            "images": [
                "images/others1.png",
                "images/others1.1.png",
                "images/others1.2.png",
                "images/others1.3.png",
                "images/others1.4.png"
            ],
            "colours": [
                "rgb(59, 59, 154)",
                "rgb(161, 245, 203)",
                "rgb(117, 73, 73)",
                "rgb(147, 138, 223)"
            ]
        },

        "Others2": {
            "name": "Handmade Crochet Flower-Shaped Coaster for Mugs and Cups",
            "price": "199 Pesos",
            "images": [
                "images/others2.png",
                "images/others2.1.png"
            ],
            "colours": [
                "rgb(230, 193, 58)"
            ]
        },

        "Others3": {
            "name": "Octopus Drawstring Pouch Coin Purse Crochet",
            "price": "200 Pesos",
            "images": [
                "images/others3.png",
                "images/others3.1.png",
                "images/others3.2.png"
            ],
            "colours": [
                "rgb(189, 90, 211)",
                "rgb(255, 243, 200)"
            ]
        },
        "Others4": {
            "name": "Handmade Crochet Water Bottle Holder",
            "price": "599 Pesos",
            "images": [
                "images/others4.png",
                "images/others4.1.png",
                "images/others4.2.png"
            ],
            "colours": [
                "rgb(132, 205, 241)",
                "rgb(174, 174, 174)"
            ]
        }      
    };

    if (productId in productDetails) {
        var product = productDetails[productId];
        // Update product name
        document.getElementById("productName").innerText = product.name;
        // Update product price
        document.getElementById("productPrice").innerText = product.price;
        // Update product images
        var carouselInner = document.querySelector(".carousel-inner");
        carouselInner.innerHTML = ''; // Clear existing images
        product.images.forEach(function(imageSrc, index) {
            var itemClass = (index === 0) ? "item active" : "item";
            carouselInner.innerHTML += '<div class="' + itemClass + '"><img src="' + imageSrc + '" alt="productPic' + (index + 1) + '"></div>';
        });
        // Update product colours
        var colourContainer = document.querySelector(".colour-container");
        colourContainer.innerHTML = ''; // Clear existing colours
        product.colours.forEach(function(colour) {
            colourContainer.innerHTML += '<div class="colour" style="background-color: ' + colour + ';"></div>';
        });
    } else {
        console.error("Product ID not found:", productId);
    }
}

function initializeProduct() {
    var productId = getUrlParameter("id");
    console.log("Initializing product with ID:", productId);
    if (productId) {
        loadProductDetails(productId);
    } else {
        console.error("Product ID not provided in URL");
    }
}

document.addEventListener("DOMContentLoaded", initializeProduct);
