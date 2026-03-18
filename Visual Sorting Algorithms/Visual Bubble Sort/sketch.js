let blocks = 25;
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
	for (let i = 0; i < board.length; i++) {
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

function bubbleSort(board, blocks, l, r) {
	if (r < blocks) {
		if (board[l] > board[r]) {
			let temp = board[l];
			board[l] = board[r];
			board[r] = temp;
			l++;
			r++;
		}
		else {
			l++;
			r++;
		}
	}
	else {
		l = 0;
		r = 1;
	}
	
	console.log(board);
	return [board, l, r];
}


let board;
let delta = 0;
let l = 0;
let r = 1;
function setup() {

	createCanvas(800, 800);
	blockHeightScale = Math.floor(height/blockMaxHeight);
	blockWidth = Math.floor(width/blocks); // Add a padding
	board = createRandomArr(blockMaxHeight, blocks);
	console.log(board);




}

let swaps = [0, 3];
function draw() {
	background(0);
	if (Math.round(delta) == 2) {
		items = bubbleSort(board, blocks, l, r);
		board = items[0];
		l = items[1];
		r = items[2];
		swaps = [l, r];


		delta = 0;
	}
	delta += 1;
	visualBoard(blocks, blockHeightScale, blockWidth, board, swaps);




}