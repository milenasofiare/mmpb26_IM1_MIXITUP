/*
01 – Recipe Data
---------------------------------------
*/

const recipes = {

    "001": {
        ingredients: [
            ["Vanilla vodka", "5 cl"],
            ["Passionfruit purée", "4 cl"],
            ["Lime juice", "2–3 cl"],
            ["Lemon juice", "2–3 cl"],
            ["Aquafaba", "2 cl"]
        ],
        method: [
            "Combine ingredients.",
            "Shake with ice.",
            "Strain into a chilled glass."
        ]
    },

    "002": {
        ingredients: [
            ["Vodka", "5 cl"],
            ["Coffee liqueur", "2 cl"],
            ["Cream", "3 cl"]
        ],
        method: [
            "Fill a glass with ice.",
            "Add vodka and coffee liqueur.",
            "Finish with cream."
        ]
    },

    "003": {
        ingredients: [
            ["Pineapple bourbon", "5 cl"],
            ["Lemon juice", "2.5 cl"],
            ["Sugar syrup", "1.5 cl"]
        ],
        method: [
            "Combine ingredients.",
            "Shake with ice.",
            "Strain into a chilled glass."
        ]
    },

    "004": {
        ingredients: [
            ["Lime", "5 wedges"],
            ["Dark rum", "5 cl"],
            ["Ginger beer", "10 cl"]
        ],
        method: [
            "Muddle 4 lime wedges in highball.",
            "Add ginger beer and stir.",
            "Add ice and rum.",
            "Garnish with lime."
        ]
    }

};


/*
02 – HTML Elements
---------------------------------------
*/

const receipt = document.getElementById("files-receipt");
const ticketOrder = document.getElementById("ticket-order");
const ticketIngredients = document.getElementById("ticket-ingredients");
const ticketMethod = document.getElementById("ticket-method");


/*
03 – Open Recipe Receipt
---------------------------------------
*/

function showReceipt(order) {

    const recipe = recipes[order];

    if (!recipe) {
        return;
    }

    ticketOrder.textContent = "THE COCKTAIL FILES / ORDER " + order;


    // Generate ingredient rows

    let ingredientsHTML = "";

    for (const item of recipe.ingredients) {
        ingredientsHTML += `
            <div class="ticket-row">
                <span>${item[0]}</span>
                <span>${item[1]}</span>
            </div>
        `;
    }

    ticketIngredients.innerHTML = ingredientsHTML;


    // Generate numbered instructions

    let methodHTML = "";

    for (let i = 0; i < recipe.method.length; i++) {
        const number = String(i + 1).padStart(2, "0");

        methodHTML += `
            <p class="ticket-step">
                ${number} — ${recipe.method[i]}
            </p>
        `;
    }

    ticketMethod.innerHTML = methodHTML;


    // Open the receipt and disable background scrolling

    if (!receipt.open) {
        receipt.showModal();
    }

    receipt.scrollTop = 0;
    document.body.style.overflow = "hidden";

}


/*
04 – Close Recipe Receipt
---------------------------------------
*/

function closeReceipt() {
    receipt.close();
}


// Enable background scrolling when the receipt closes

receipt.addEventListener("close", function () {
    document.body.style.overflow = "";
});


// Close the receipt when clicking outside it

receipt.addEventListener("click", function (event) {

    if (event.target !== receipt) {
        return;
    }

    const rect = receipt.getBoundingClientRect();

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {
        closeReceipt();
    }

});


/*
05 – Links from About Me
---------------------------------------
*/

const linkedRecipes = {
    "#pornstar-martini": "001",
    "#white-russian": "002",
    "#pineapple": "003",
    "#dark-stormy": "004"
};

function checkRecipeLink() {

    const order = linkedRecipes[window.location.hash];

    if (order) {
        showReceipt(order);
    }

}

checkRecipeLink();

window.addEventListener("hashchange", checkRecipeLink);