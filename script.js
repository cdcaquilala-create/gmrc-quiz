
// GMRC Interactive Quiz Platform

let activeGamePin = null;

// JOIN GAME BUTTON
document.getElementById("joinBtn").addEventListener("click", function() {

    const playerName = prompt("Enter your name:");

    if (!playerName || playerName.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    const gamePin = prompt("Enter your Game PIN:");

    if (!gamePin || gamePin.trim() === "") {
        alert("Please enter a Game PIN!");
        return;
    }

    if (gamePin === activeGamePin) {
        alert("Welcome, " + playerName + "! You joined the demo game.");
    } else {
        alert("Game PIN not found. Please check with your teacher.");
    }

});

// HOST QUIZ BUTTON
document.getElementById("hostBtn").addEventListener("click", function() {

    activeGamePin = Math.floor(100000 + Math.random() * 900000).toString();

    alert(
        "Your GMRC demo game is ready!\n\n" +
        "GAME PIN: " + activeGamePin +
        "\n\nShare this PIN with your players in this browser."
    );

});

console.log("GMRC Quiz Platform is ready!");
