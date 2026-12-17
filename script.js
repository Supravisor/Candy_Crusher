
const body = document.querySelector("body");
const grid = document.querySelector(".grid");
const scoreDisplay = document.getElementById("score");
const levelDisplay = document.getElementById("level");
const pause = document.getElementById("pause");
const width = 8;
const squares = [];
let score = 0;
let oldScore = 0;
let startTime = 0;
const minute = 1000*60;
let timer = minute;

const candyColours = [
  "url(images/red.png)",
  "url(images/yellow.png)",
  "url(images/orange.png)",
  "url(images/purple.png)",
  "url(images/green.png)",
  "url(images/blue.png)"
];

// Create board
function createBoard() {
  for (let i = 0; i < width ** 2; i++) {
    let randomColour = Math.floor(Math.random() * candyColours.length);
    const square = document.createElement("div");
    square.setAttribute("draggable", true);
    square.setAttribute("id", i);
    square.style.backgroundImage = candyColours[randomColour];

    grid.appendChild(square);
    squares.push(square);
  }
}

createBoard();

// Drag candies
let colourBeingDragged;
let squareIdBeingDragged;
let colourBeingReplaced;
let squareIdBeingReplaced;

squares.forEach(square => square.addEventListener("dragstart", dragStart));
squares.forEach(square => square.addEventListener("dragend", dragEnd));
squares.forEach(square => square.addEventListener("dragover", dragOver));
squares.forEach(square => square.addEventListener("dragenter", dragEnter));
squares.forEach(square => square.addEventListener("dragleave", dragLeave));
squares.forEach(square => square.addEventListener("drop", dragDrop));

function dragStart() {
  colourBeingDragged = this.style.backgroundImage;
  squareIdBeingDragged = parseInt(this.id);

  if (startTime === 0) {
    startTime = new Date().getTime();
  }
};

function dragEnd() {
  // What is a valid move?
  let validMoves = [
    squareIdBeingDragged - 1,
    squareIdBeingDragged - width,
    squareIdBeingDragged + 1,
    squareIdBeingDragged + width
  ];

  let validMove = validMoves.includes(squareIdBeingReplaced);
  const memSquareIdBeingReplaced = squareIdBeingReplaced;
  const memSquareIdBeingDragged = squareIdBeingDragged;
  const memColourBeingDragged = colourBeingDragged;
  const memColourBeingReplaced = colourBeingReplaced;

  if (squareIdBeingReplaced && validMove) {
    squareIdBeingReplaced = null;
  } else if (squareIdBeingReplaced && !validMove) {
      squares[squareIdBeingReplaced].style.backgroundImage = colourBeingReplaced;
      squares[squareIdBeingDragged].style.backgroundImage = colourBeingDragged;
  } else {
      squares[squareIdBeingDragged].style.backgroundImage = colourBeingDragged;
  }

  oldScore = score;

  checkMatches();

  // invalid move
  if (score === oldScore) {
    squares[memSquareIdBeingReplaced].style.backgroundImage = memColourBeingDragged;
    squares[memSquareIdBeingDragged].style.backgroundImage = memColourBeingReplaced;

    setTimeout(() => {
      squares[memSquareIdBeingReplaced].style.backgroundImage = memColourBeingReplaced;
      squares[memSquareIdBeingDragged].style.backgroundImage = memColourBeingDragged;
    }, 150);
  }

  checkCandies();

  // reset game
  if (startTime < new Date().getTime() - timer) {
    grid.style.display = "none";
    pause.style.display = "block";

    body.style.background = "rgb(255, 255, 255)";
    body.style.background = "black";
  }

  // level up
  let scoreLevel = parseInt(score/100);

  if (score > (scoreLevel * 100) + 49 && score < (scoreLevel * 100) + 59) {
    startTime = 0;
  } else if (score > (scoreLevel * 100) + 90 && score < (scoreLevel * 100) + 110) {
      startTime = 0;
  }

  const background = [
    "rgb(250, 160, 160)",
    "rgb(250, 250, 160)",
    "rgb(220, 120, 120)",
    "rgb(180, 255, 180)",
    "rgb(160, 160, 250)",
    "rgb(120, 220, 120)",
    "rgb(220, 160, 120)",
    "rgb(220, 120, 220)",
    "rgb(250, 160, 120)"
  ];

  body.style.background = background[scoreLevel %= background.length];

  levelDisplay.innerText = parseInt(score/100);
};

// drop candies
function moveDown() {
  for (let i = 0; i < 56; i++) {
    if (squares[i + width].style.backgroundImage === "") {
      squares[i + width].style.backgroundImage = squares[i].style.backgroundImage;
      squares[i].style.backgroundImage = "";

      const firstRow = [0, 1, 2, 3, 4, 5, 6, 7];
      const isFirstRow = firstRow.includes(i);

      if (isFirstRow && squares[i].style.backgroundImage === "") {
        let randomColour =  Math.floor(Math.random() * candyColours.length);
        squares[i].style.backgroundImage = candyColours[randomColour];
      }
    }
  }

  for (let i = 0; i < width; i++) {
    if (squares[i].style.backgroundImage === "") {
      let randomColour =  Math.floor(Math.random() * candyColours.length);
      squares[i].style.backgroundImage = candyColours[randomColour];
    }
  }
}

function dragOver(e) {
  e.preventDefault();
};

function dragEnter(e) {
  e.preventDefault();
};

function dragLeave() {

};

function dragDrop() {
  colourBeingReplaced = this.style.backgroundImage;
  squareIdBeingReplaced = parseInt(this.id);
  this.style.backgroundImage = colourBeingDragged;
  squares[squareIdBeingDragged].style.backgroundImage = colourBeingReplaced;
};

// Check for matches
const notValidThree = [6, 7, 14, 15, 22, 23, 30, 31, 38, 39, 46, 47, 54, 55];
const notValidFour = [5, 6, 7, 13, 14, 15, 21, 22, 23, 29, 30, 31, 37, 38, 39, 45, 46, 47, 53, 54, 55];
const notValidFive = [4, 5, 6, 7, 12, 13, 14, 15, 20, 21, 22, 23, 28, 29, 30, 31, 36, 37, 38, 39, 44, 45, 46, 47, 52, 53, 54, 55];
const notValidSix = [3, 4, 5, 6, 7, 11, 12, 13, 14, 15, 19, 20, 21, 22, 23, 27, 28, 29, 30, 31, 35, 36, 37, 38, 39, 43, 44, 45, 46, 47, 51, 52, 53, 54, 55];
const notValidSeven = [2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 18, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30, 31, 34, 35, 36, 37, 38, 39, 42, 43, 44, 45, 46, 47, 50, 51, 52, 53, 54, 55];
const notValidEight = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 33, 34, 35, 36, 37, 38, 39, 41, 42, 43, 44, 45, 46, 47, 49, 50, 51, 52, 53, 54, 55];

// check for row
function checkRow(cell, number, inValid) {
  for (let i = 0; i < cell; i++) {
    let rows = [];

    for (let j = 0; j < number; j++) {
      rows.push(i+j);
    }

    let decidedColour = squares[i].style.backgroundImage;
    const isBlank = squares[i].style.backgroundImage === "";

    if (inValid.includes(i)) continue;

    if (rows.every(index => squares[index].style.backgroundImage === decidedColour && !isBlank)) {
      rows.forEach(index => {
        squares[index].style.backgroundImage = "";
      });

      score += number;
      scoreDisplay.innerHTML = score;
    }
  }
}

// check for column
function checkColumn(grid, number) {
  for (let i = 0; i < grid; i++) {
    let columns = [];

    for (let j = 0; j < number; j++) {
      columns.push(i + j * width);
    }

    let decidedColour = squares[i].style.backgroundImage;
    const isBlank = squares[i].style.backgroundImage === "";

    if (columns.every(index => squares[index].style.backgroundImage === decidedColour && !isBlank)) {
      columns.forEach(index => {
        squares[index].style.backgroundImage = "";
      });

      score += number;
      scoreDisplay.innerHTML = score;
    }
  }
}

function checkMatches() {
  moveDown();
  checkColumn(8, 8);
  checkRow(59, 8, notValidEight);
  checkColumn(16, 7);
  checkRow(58, 7, notValidSeven);
  checkColumn(24, 6);
  checkRow(59, 6, notValidSix);
  checkColumn(32, 5);
  checkRow(60, 5, notValidFive);
  checkColumn(40, 4);
  checkRow(61, 4, notValidFour);
  checkColumn(48, 3);
  checkRow(62, 3, notValidThree);
}

function checkCandies() {
  setTimeout(() => {
    oldScore = score;
    checkMatches();

    const hasEmptySquares = squares.some(square => square.style.backgroundImage === "");

    if (score !== oldScore || hasEmptySquares) {
      checkCandies();
    }
  }, 800);
}

checkCandies();

pause.addEventListener("click", () => {
  grid.style.display = "flex";
  pause.style.display = "none";

  score = 0;
  scoreDisplay.innerHTML = score;
  body.style.background = "rgb(250, 160, 160)";

  startTime = new Date().getTime();
  levelDisplay.innerText = "0";

  for (let i = 0; i < width ** 2; i++) {
    let randomColour = Math.floor(Math.random() * candyColours.length);
    squares[i].style.backgroundImage = candyColours[randomColour];
  }
});
