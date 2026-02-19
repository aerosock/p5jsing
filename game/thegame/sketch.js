let balonImage;
let score = 0;

async function setup() {
    createCanvas(800, 600);
    balonImage = await loadImage("assets/image.png");
}

function draw() {
    background(220);

    if (balonImage) {
        image(balonImage, 200, 200);
    }
    textSize(16);
    textAlign(RIGHT, TOP);
    text("skore je " + score, width - 35, 20);
}