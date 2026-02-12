let xw = 300;
let yw = 500;
let upx = false;
let upy = false;
let speed = 5;
let x = 300;
let y = 300;
let canvasWidth = 2560;
let canvasHeight = 1440;
let circleColor;

function setup() {
    createCanvas(canvasWidth, canvasHeight);
    circleColor = color(255, 155, 0);
}

function draw() {
    background(circleColor);
    fill(circleColor);
    ellipse(x, y, xw, yw);

    fill(0, 0, 255, 55);
    circle(1100, 300, 300);
    if (xw >= 800) {
        upx = false;
    }
    if (xw <= 0) {
        upx = true;
    }
    if (yw >= 800) {
        upy = false;
    }
    if (yw <= 300) {
        upy = true;
    }
    if (upy) {
        yw = yw + 1;
    }
    if (!upy) {
        yw = yw - 1;
    }
    if (upx) {
        xw = xw + 3;
    }
    if (!upx) {
        xw = xw - 2;
    }
    if (xw <= -900) {
        xw = 300;
        yw = 500;
    }
    y += speed;
    if (y >= canvasHeight - 150 || y <= 150) {
        speed = speed * -1;
    }
    circleColor = color(random(255), random(255), random(255));
}

function mousePressed() {
    let distance = dist(mouseX, mouseY, x, y);

    if (distance < xw / 2) {
        circleColor = "green";
    }
}
