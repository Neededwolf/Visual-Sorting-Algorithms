let blocks = 50;
let blockMaxHeight = 100;
let blockHeightScale;
let blockWidth;

function createRandomArr(blockMaxHeight, blocks) {
	arr = []
	for (let i = 0; i < blocks; i++) {
		arr[i] = Math.round(Math.random()*blockMaxHeight);
	}

	return arr
}

function visualBoard(blocks, blockHeightScale, blockWidth, board, swaps) {
	for (let i = 0; i <= blocks - 1; i++) {
		posX = i * blockWidth;
		if (swaps && !swaps.includes(i)) {
			fill(`rgb(255, 128, 0)`);
		}
		else {
			fill(255);
		}

		rect(posX, height, blockWidth, -(board[i] * blockHeightScale));
	}	
}

function selectionSort(board, blocks, x) {
	let lowIndex = blocks-1;
	if (x > blocks - 1) {
		x+=1;
		return [board, x, [-(x%blocks), x%blocks]];

	}
	for (let i = x; i < (blocks-1); i++) {
		if (board[i] < board[lowIndex]) {
			lowIndex = i;
		}
	}
	let temp = board[lowIndex];
	let arr = [lowIndex, x];
	
	board[lowIndex] = board[x];
	board[x] = temp;
	console.log(board);
	return [board, x+1, arr];	
}


let board;
let x = 0;
let delta = 0;
let swaps = [0,0];
function setup() {

	createCanvas(800, 800);
	blockHeightScale = Math.floor(height/blockMaxHeight);
	blockWidth = Math.floor(width/blocks); // Add a padding
	board = createRandomArr(blockMaxHeight, blocks);
	console.log(board);
}


function draw() {
	background(0);
	if (Math.round(delta) == 2) {
		items = selectionSort(board, blocks, x); // No clue why, but code only works when the code in this order (even with matching return items) // Fixed	
		board = items[0];
		x = items[1];
		swaps = items[2];
		delta = 0;
	}
	delta += 1;
	visualBoard(blocks, blockHeightScale, blockWidth, board, swaps);




}