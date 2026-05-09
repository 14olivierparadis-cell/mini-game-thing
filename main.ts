/**
 * Création du serpent
 */
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    direction = 2
})
// Déplacements
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    direction = 0
})
// Fonction pour placer la nourriture
function placeFood () {
    food.setPosition(Math.randomRange(0, 9) * GRID + GRID / 2, Math.randomRange(0, 9) * GRID + GRID / 2)
}
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    direction = 1
})
// Fonction pour créer une nouvelle tête
function newHead () {
    head = snake[0]
    newH = sprites.create(img`
        . 2 2 . 
        2 2 2 2 
        2 2 2 2 
        . 2 2 . 
        `, SpriteKind.Player)
    newH.setPosition(head.x, head.y)
    if (direction == 0) {
        newH.y -= GRID
    }
    if (direction == 1) {
        newH.x += GRID
    }
    if (direction == 2) {
        newH.y += GRID
    }
    if (direction == 3) {
        newH.x -= GRID
    }
    return newH
}
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    direction = 3
})
let tail: Sprite = null
let newH2: Sprite = null
let newH: Sprite = null
let head: Sprite = null
let direction = 0
let snake: Sprite[] = []
let food: Sprite = null
let GRID = 0
// Taille de la grille
GRID = 16
// Création de la nourriture
food = sprites.create(img`
    . 5 5 . 
    5 5 5 5 
    5 5 5 5 
    . 5 5 . 
    `, SpriteKind.Food)
// Initialisation
let head2 = sprites.create(img`
    . 2 2 . 
    2 2 2 2 
    2 2 2 2 
    . 2 2 . 
    `, SpriteKind.Player)
head2.setPosition(80, 60)
snake.push(head2)
placeFood()
// Boucle du jeu
game.onUpdateInterval(200, function () {
    newH2 = newHead()
    snake.unshift(newH2)
    // Si on mange
    if (newH2.overlapsWith(food)) {
        placeFood()
    } else {
        tail = snake.pop()
        tail.destroy()
    }
})
