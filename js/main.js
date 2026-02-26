const container = document.getElementById('container');
const createBtn = document.getElementById('createCanvas');
const clearBtn = document.getElementById('clear');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(squaresPerSide) {
    container.innerHTML = '';

    const totalSquares = squaresPerSide * squaresPerSide;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');

        square.style.width = `calc(100% / ${squaresPerSide})`;
        square.style.height = `calc(100% / ${squaresPerSide})`;

        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = getRandomColor();
        });

        container.appendChild(square);
    }
}

createBtn.addEventListener('click', () => {
    let userInput = prompt("Enter number of squares per side (Max: 100)");

    if (userInput !== null) {
        userInput = parseInt(userInput); 

        if (userInput > 0 && userInput <= 100) {
            createGrid(userInput);
        } else {
            alert("Please enter a valid number between 1 and 100.");
        }
    }
});

clearBtn.addEventListener('click', () => {
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.style.backgroundColor = ''; 
    });
});

createGrid(16);