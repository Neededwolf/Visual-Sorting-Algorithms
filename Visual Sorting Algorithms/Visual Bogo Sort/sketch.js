let blocks = 16;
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

function mergeSort(board, blocks, x) {
	
}


let board;
let x = 0;
let delta = 0;
let swaps = [0,0];
function setup() {

	createCanvas(800, 800);
	blockHeightScale = Math.floor(height/blockMaxHeight);
	blockWidth = Math.floor(width/blocks);
	board = createRandomArr(blockMaxHeight, blocks);
	console.log(board);
}


function draw() {
	background(0);
	if (Math.round(delta) == 2) {
		//items = mergeSort(board, blocks);
		//board = items[0];
		delta = 0;
	}
	delta += 1;
	visualBoard(blocks, blockHeightScale, blockWidth, board, swaps);




}