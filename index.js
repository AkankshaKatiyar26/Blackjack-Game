// Player object
let player = {
    name: "Akanksha",
    chips: 200
}

let cards = []        // array to store drawn cards
let sum = 0           // total of cards
let hasBlackJack = false
let isAlive = false
let message = ""

// DOM elements
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")

// Display player info
playerEl.textContent = player.name + ": $" + player.chips

// Function to return a random card
function getRandomCard() {
    let randomNum = Math.floor(Math.random() * 13) + 1 // 1–13
    if (randomNum === 1) {
        return 11   // Ace
    } else if (randomNum > 10) {
        return 10   // Jack, Queen, King
    } else {
        return randomNum
    }
}

// Start the game
function start() {
    isAlive = true
    hasBlackJack = false
    cards = []
    sum = 0

    // Deal two cards at start
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards.push(firstCard, secondCard)
    sum = firstCard + secondCard

    renderGame()
}

// Function to display game state
function renderGame() {
    cardsEl.textContent = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }

    sumEl.textContent = "Sum: " + sum

    if (sum < 21) {
        message = "Do you want to draw a new card? 🙂"
    } else if (sum === 21) {
        message = "Wohoo! You've got Blackjack! 🥳"
        hasBlackJack = true
        player.chips += 50
    } else {
        message = "You're out of the game! 😢"
        isAlive = false
        player.chips -= 20
    }

    messageEl.textContent = message
    playerEl.textContent = player.name + ": $" + player.chips
}

// Draw a new card
function newcard() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        cards.push(card)
        sum += card
        renderGame()
    }
}
