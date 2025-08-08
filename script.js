const frog = document.getElementById('frog');
const goal = document.getElementById('goal');
const obstacle1 = document.getElementById('obstacle1');
const obstacle2 = document.getElementById('obstacle2');
const scoreDiv = document.createElement('div');
scoreDiv.id = 'score';
scoreDiv.textContent = `Score: 0 | Level: 1`;
scoreDiv.style.position = 'absolute';
scoreDiv.style.top = '10px';
scoreDiv.style.left = '10px';
scoreDiv.style.color = 'white';
document.body.appendChild(scoreDiv);

const livesDiv = document.createElement('div');
livesDiv.id = 'lives';
livesDiv.textContent = `Lives: 3`;
livesDiv.style.position = 'absolute';
livesDiv.style.top = '10px';
livesDiv.style.right = '10px';
livesDiv.style.color = 'white';
document.body.appendChild(livesDiv);

const highScoreDiv = document.createElement('div');
highScoreDiv.id = 'highScore';
highScoreDiv.style.position = 'absolute';
highScoreDiv.style.top = '30px';
highScoreDiv.style.left = '10px';
highScoreDiv.style.color = 'white';
document.body.appendChild(highScoreDiv);

const shieldStatusDiv = document.createElement('div');
shieldStatusDiv.id = 'shieldStatus';
shieldStatusDiv.style.position = 'absolute';
shieldStatusDiv.style.top = '50px';
shieldStatusDiv.style.left = '10px';
shieldStatusDiv.style.color = 'white';
document.body.appendChild(shieldStatusDiv);

let frogX = 180;
let frogY = 350;
let obstacle1X = 0;
let obstacle2X = 400;
let obstacle3X = 0;
let obstacle4X = 400;
let gameOver = false;
let score = 0;
let lives = 3;
let gameSpeed = 2;
let level = 1;
let isInvulnerable = true;
let obstacle3 = null;
let obstacle4 = null;
let highScore = localStorage.getItem('highScore') ? parseInt(localStorage.getItem('highScore')) : 0;
let shieldCount = 1;
let invulnerabilityTimeout = null;

// Show invulnerability message
function showInvulnerabilityMessage() {
    let invulnMessageDiv = document.getElementById('invulnMessage');
    if (invulnMessageDiv) {
        invulnMessageDiv.remove();
    }
    invulnMessageDiv = document.createElement('div');
    invulnMessageDiv.id = 'invulnMessage';
    invulnMessageDiv.textContent = 'Invulnerable!';
    invulnMessageDiv.style.position = 'absolute';
    invulnMessageDiv.style.top = '160px';
    invulnMessageDiv.style.left = '50%';
    invulnMessageDiv.style.transform = 'translateX(-50%)';
    invulnMessageDiv.style.color = 'green';
    invulnMessageDiv.style.textShadow = '0 0 10px green, 0 0 20px green, 0 0 30px green';
    invulnMessageDiv.style.fontSize = '24px';
    invulnMessageDiv.style.textAlign = 'center';
    document.body.appendChild(invulnMessageDiv);
    setTimeout(() => {
        if (invulnMessageDiv) {
            invulnMessageDiv.remove();
        }
    }, 3000);
}

// Start 3-second invulnerability
function startInvulnerability() {
    if (invulnerabilityTimeout) {
        clearTimeout(invulnerabilityTimeout);
    }
    isInvulnerable = true;
    showInvulnerabilityMessage();
    invulnerabilityTimeout = setTimeout(() => {
        isInvulnerable = false;
        invulnerabilityTimeout = null;
    }, 3000);
}

// Show life gained message
function showLifeGainedMessage() {
    let lifeMessageDiv = document.getElementById('lifeMessage');
    if (lifeMessageDiv) {
        lifeMessageDiv.remove();
    }
    lifeMessageDiv = document.createElement('div');
    lifeMessageDiv.id = 'lifeMessage';
    lifeMessageDiv.textContent = 'Life Gained!';
    lifeMessageDiv.style.position = 'absolute';
    lifeMessageDiv.style.top = '130px';
    lifeMessageDiv.style.left = '50%';
    lifeMessageDiv.style.transform = 'translateX(-50%)';
    lifeMessageDiv.style.color = 'purple';
    lifeMessageDiv.style.textShadow = '0 0 10px purple, 0 0 20px purple, 0 0 30px purple';
    lifeMessageDiv.style.fontSize = '24px';
    lifeMessageDiv.style.textAlign = 'center';
    document.body.appendChild(lifeMessageDiv);
    setTimeout(() => {
        if (lifeMessageDiv) {
            lifeMessageDiv.remove();
        }
    }, 1000);
}

// Create additional obstacles when level > 10
function createAdditionalObstacles() {
    if (level > 10 && !obstacle3 && !obstacle4) {
        obstacle3 = document.createElement('div');
        obstacle3.id = 'obstacle3';
        obstacle3.className = 'obstacle';
        obstacle3.style.top = '100px';
        obstacle3.style.left = `${obstacle3X}px`;
        document.querySelector('.game-container').appendChild(obstacle3);

        obstacle4 = document.createElement('div');
        obstacle4.id = 'obstacle4';
        obstacle4.className = 'obstacle';
        obstacle4.style.top = '300px';
        obstacle4.style.left = `${obstacle4X}px`;
        document.querySelector('.game-container').appendChild(obstacle4);
    }
}

// Update display
function updateDisplay() {
    scoreDiv.textContent = `Score: ${score} | Level: ${level}`;
    livesDiv.textContent = `Lives: ${lives}`;
    highScoreDiv.textContent = `High Score: ${highScore}`;
    shieldStatusDiv.textContent = `Shields: ${shieldCount}`;
}

// Reset game state for a new round
function resetRound() {
    frogX = 180;
    frogY = 350;
    obstacle1X = 0;
    obstacle2X = 400;
    obstacle3X = 0;
    obstacle4X = 400;
    gameOver = false;
    startInvulnerability();
    updateFrogPosition();
}

// Reset game to initial state
function resetGame() {
    score = 0;
    lives = 3;
    level = 1;
    gameSpeed = 2;
    gameOver = false;
    frogX = 180;
    frogY = 350;
    obstacle1X = 0;
    obstacle2X = 400;
    obstacle3X = 0;
    obstacle4X = 400;
    shieldCount = 1;
    startInvulnerability();

    // Remove additional obstacles if they exist
    if (obstacle3) {
        obstacle3.remove();
        obstacle3 = null;
    }
    if (obstacle4) {
        obstacle4.remove();
        obstacle4 = null;
    }

    // Remove game over message and continue button
    const gameOverDiv = document.getElementById('gameOverMessage');
    if (gameOverDiv) gameOverDiv.remove();
    const continueButton = document.getElementById('continueButton');
    if (continueButton) continueButton.remove();

    updateDisplay();
    updateFrogPosition();
    requestAnimationFrame(gameLoop);
}

// Display collision message
function showCollisionMessage() {
    let messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.remove();
    }
    messageDiv = document.createElement('div');
    messageDiv.id = 'message';
    messageDiv.textContent = `Collision! Lives: ${lives}`;
    messageDiv.style.position = 'absolute';
    messageDiv.style.top = '100px';
    messageDiv.style.left = '50%';
    messageDiv.style.transform = 'translateX(-50%)';
    messageDiv.style.color = 'red';
    messageDiv.style.textShadow = '0 0 10px red, 0 0 20px red, 0 0 30px red';
    messageDiv.style.fontSize = '24px';
    messageDiv.style.textAlign = 'center';
    document.body.appendChild(messageDiv);
    setTimeout(() => {
        if (messageDiv) {
            messageDiv.remove();
        }
    }, 1000);
}

// Display game over message and continue button
function showGameOverMessage() {
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
        updateDisplay();
    }

    const gameOverDiv = document.createElement('div');
    gameOverDiv.id = 'gameOverMessage';
    gameOverDiv.textContent = `Game Over! Final Score: ${score}`;
    gameOverDiv.style.position = 'absolute';
    gameOverDiv.style.top = '60px';
    gameOverDiv.style.left = '50%';
    gameOverDiv.style.transform = 'translateX(-50%)';
    gameOverDiv.style.color = 'red';
    gameOverDiv.style.textShadow = '0 0 10px red, 0 0 20px red, 0 0 30px red';
    gameOverDiv.style.fontSize = '32px';
    gameOverDiv.style.textAlign = 'center';
    document.body.appendChild(gameOverDiv);

    const continueButton = document.createElement('button');
    continueButton.id = 'continueButton';
    continueButton.textContent = 'Continue';
    continueButton.style.position = 'absolute';
    continueButton.style.top = '50%';
    continueButton.style.left = '50%';
    continueButton.style.transform = 'translate(-50%, -50%)';
    continueButton.style.padding = '10px 20px';
    continueButton.style.fontSize = '24px';
    continueButton.style.color = 'red';
    continueButton.style.backgroundColor = 'black';
    continueButton.style.border = '2px solid red';
    continueButton.style.textShadow = '0 0 10px red, 0 0 20px red';
    continueButton.style.cursor = 'pointer';
    continueButton.addEventListener('click', resetGame);
    document.body.appendChild(continueButton);
}

// Check for collision with goal
function checkGoal() {
    const goalX = parseInt(goal.style.left);
    const goalY = parseInt(goal.style.top);
    const frogRect = { x: frogX, y: frogY, width: 40, height: 40 };
    const goalRect = { x: goalX, y: goalY, width: 40, height: 40 };

    if (
        frogRect.x < goalRect.x + goalRect.width &&
        frogRect.x + frogRect.width > goalRect.x &&
        frogRect.y < goalRect.y + goalRect.height &&
        frogRect.y + frogRect.height > goalRect.y
    ) {
        const baseScore = 10;
        const scoreGain = baseScore + (Math.floor(level / 5) * 20);
        score += scoreGain;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('highScore', highScore);
        }
        level += 1;
        if (level % 5 === 0) {
            shieldCount += 1;
        }
        gameSpeed += 0.5;
        createAdditionalObstacles();
        resetRound();
        updateDisplay();
    }
}

// Check for collision with obstacles
function checkCollision() {
    if (isInvulnerable) return; // Skip collision check if invulnerable

    const obstacle1Rect = { x: obstacle1X, y: 150, width: 40, height: 40 };
    const obstacle2Rect = { x: obstacle2X, y: 250, width: 40, height: 40 };
    const frogRect = { x: frogX, y: frogY, width: 40, height: 40 };

    let obstacles = [
        obstacle1Rect,
        obstacle2Rect
    ];

    if (level > 10 && obstacle3 && obstacle4) {
        obstacles.push({ x: obstacle3X, y: 100, width: 40, height: 40 });
        obstacles.push({ x: obstacle4X, y: 300, width: 40, height: 40 });
    }

    for (const obstacleRect of obstacles) {
        if (
            frogRect.x < obstacleRect.x + obstacleRect.width &&
            frogRect.x + frogRect.width > obstacleRect.x &&
            frogRect.y < obstacleRect.y + obstacleRect.height &&
            frogRect.y + frogRect.height > obstacleRect.y
        ) {
            lives -= 1;
            showCollisionMessage();
            updateDisplay();
            if (lives <= 0) {
                gameOver = true;
                showGameOverMessage();
            } else {
                resetRound();
            }
            break;
        }
    }
}

// Update frog position
function updateFrogPosition() {
    frog.style.left = `${frogX}px`;
    frog.style.top = `${frogY}px`;
    checkGoal();
}

// Game loop for moving obstacles
function gameLoop() {
    if (gameOver) return;

    // Move obstacles
    obstacle1X += gameSpeed;
    obstacle2X -= gameSpeed;
    if (level > 10 && obstacle3 && obstacle4) {
        obstacle3X += gameSpeed;
        obstacle4X -= gameSpeed;
    }

    // Reset obstacles when they move off-screen
    if (obstacle1X > 400) obstacle1X = -40;
    if (obstacle2X < -40) obstacle2X = 400;
    if (level > 10 && obstacle3 && obstacle4) {
        if (obstacle3X > 400) obstacle3X = -40;
        if (obstacle4X < -40) obstacle4X = 400;
    }

    // Update obstacle positions
    obstacle1.style.left = `${obstacle1X}px`;
    obstacle2.style.left = `${obstacle2X}px`;
    if (level > 10 && obstacle3 && obstacle4) {
        obstacle3.style.left = `${obstacle3X}px`;
        obstacle4.style.left = `${obstacle4X}px`;
    }

    // Check for collisions
    checkCollision();

    // Continue game loop
    requestAnimationFrame(gameLoop);
}

// Start game loop
requestAnimationFrame(gameLoop);

// Listen for arrow key presses and shield activation
document.addEventListener('keydown', (event) => {
    if (gameOver) return;

    if (event.key === 'ArrowUp') {
        frogY -= 10;
    } else if (event.key === 'ArrowDown') {
        frogY += 10;
    } else if (event.key === 'ArrowLeft') {
        frogX -= 10;
    } else if (event.key === 'ArrowRight') {
        frogX += 10;
    } else if (event.key.toLowerCase() === 'b' && shieldCount > 0) {
        shieldCount -= 1;
        lives += 1;
        showLifeGainedMessage();
        updateDisplay();
    }

    // Keep frog within 400x400 game area
    frogX = Math.max(0, Math.min(360, frogX));
    frogY = Math.max(0, Math.min(360, frogY));

    // Update frog's position on screen
    updateFrogPosition();
});

// Initialize display
updateDisplay();

// Position game elements
goal.style.top = '50px';
goal.style.left = '180px';
obstacle1.style.top = '150px';
obstacle2.style.top = '250px';

// Set initial 3-second invulnerability
startInvulnerability();