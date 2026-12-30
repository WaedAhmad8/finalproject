// Get all moment cards
var cards = document.querySelectorAll(".moment-card");

// Start with the first card
var index = 0;


// Show the active card
function showCard() {

    cards.forEach(function(card) {
        card.classList.remove("active");
    });

    cards[index].classList.add("active");
}


// Go to the next card
function next() {

    if (index < cards.length - 1) {
        index++;
    } else {
        index = 0;
    }

    showCard();
}


// Go to the previous card
function prev() {

    if (index > 0) {
        index--;
    } else {
        index = cards.length - 1;
    }

    showCard();
}


// Show the first card when the page loads
showCard();