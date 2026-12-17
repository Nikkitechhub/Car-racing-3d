
const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

// PLAYER 1
function controlPlayer1(delta) {
    if (keys["w"]) player1.position.z -= 8 * delta;
    if (keys["s"]) player1.position.z += 8 * delta;
    if (keys["a"]) player1.position.x -= 8 * delta;
    if (keys["d"]) player1.position.x += 8 * delta;
}

// PLAYER 2
function controlPlayer2(delta) {
    if (keys["arrowup"]) player2.position.z -= 8 * delta;
    if (keys["arrowdown"]) player2.position.z += 8 * delta;
    if (keys["arrowleft"]) player2.position.x -= 8 * delta;
    if (keys["arrowright"]) player2.position.x += 8 * delta;
}
