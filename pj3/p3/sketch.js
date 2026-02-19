function setup() {
    createCanvas(windowWidth, windowHeight);
    background(0);
}

function draw() {
    fill(0, 0, 0, 10)
    rect(0, 0, width, height)
    noStroke();
    let hue = frameCount % 360;
    let velikost = random(5, 50);
    fill(hue, 80, 100, 80)
    ellipse(mouseX, mouseY, velikost);   
}
