
let previousMinute;
let architecture;

let wallTexture;
let floorTexture;
let ceilingTexture;
let stoneTexture;

let centralSculpture;
let sculptures = [];
let beads = [];
let skies = [];

let skyWeights = [0, 0, 0, 0];
let transitionFrom = [0, 0, 0, 0];
let targetPeriod = -1;
let transitionStart = 0;

const transitionDuration = 2000;

const ambientColors = [
    [12, 22, 48, 100],
    [255, 240, 215, 8],
    [230, 155, 65, 24],
    [38, 25, 65, 65]
];

const spillColors = [
    [170, 195, 240, 0.18, 0.06],
    [255, 245, 225, 0.28, 0.10],
    [255, 205, 125, 0.30, 0.12],
    [200, 180, 235, 0.20, 0.07]
];

const skylightX = 600;
const skylightY = 37;
const skylightRadiusX = 141;
const skylightRadiusY = 28.5;

function preload() {
    centralSculpture = loadImage("assets/central.png");

    for (let i = 1; i <= 12; i++) {
        sculptures.push(loadImage("assets/nok" + i + ".png"));
    }

    for (let i = 1; i <= 3; i++) {
        beads.push(loadImage("assets/bead" + i + ".png"));
    }

    wallTexture = loadImage("assets/wall.jpg");
    floorTexture = loadImage("assets/floor.jpg");
    ceilingTexture = loadImage("assets/ceiling.jpg");
    stoneTexture = loadImage("assets/stone.jpg");

    skies[0] = loadImage("assets/midnight.jpg");
    skies[1] = loadImage("assets/morning.jpg");
    skies[2] = loadImage("assets/afternoon.jpg");
    skies[3] = loadImage("assets/evening.jpg");
}

function setup() {
    createCanvas(1200, 850);
    pixelDensity(1);
    frameRate(30);

    previousMinute = minute();

    architecture = createGraphics(width, height);
    architecture.pixelDensity(1);

    buildArchitecture();

    for (let sculpture of sculptures) {
        sculpture.visibleBounds = getVisibleBounds(sculpture);
    }
}

function draw() {
    let rawHour = hour();
    let min = minute();
    let sec = second();

    if (min !== previousMinute) {
        console.log(min);
        previousMinute = min;
    }

    renderClock(rawHour, min, sec);
}

function renderClock(rawHour, min, sec) {
    let hr = rawHour % 12 || 12;

    updateSkyTransition(rawHour);

    image(architecture, 0, 0);

    drawAmbientLighting(rawHour);

    drawAlcoves(hr);
    drawPedestal();

    drawSmallSculptures(hr);
    drawCentralSculpture();

    drawSky(rawHour);
    drawMinuteBeads(min);
    drawSecondLight(sec, rawHour);
}

function buildArchitecture() {
    let g = architecture;
    let ctx = g.drawingContext;

    g.noStroke();
    g.background("#B69A7B");

    g.image(wallTexture, 0, 0, 1200, 650);

    let wallLight = ctx.createLinearGradient(0, 85, 0, 650);

    wallLight.addColorStop(0, "rgba(45,25,12,0.28)");
    wallLight.addColorStop(0.3, "rgba(255,225,180,0.12)");
    wallLight.addColorStop(0.75, "rgba(255,225,180,0.04)");
    wallLight.addColorStop(1, "rgba(55,30,15,0.25)");

    ctx.fillStyle = wallLight;
    ctx.fillRect(0, 85, 1200, 565);

    ctx.save();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(1200, 0);
    ctx.lineTo(1145, 85);
    ctx.lineTo(55, 85);
    ctx.closePath();
    ctx.clip();

    g.image(ceilingTexture, 0, 0, 1200, 110);

    let ceilingShade = ctx.createLinearGradient(0, 0, 0, 85);

    ceilingShade.addColorStop(0, "rgba(35,20,10,0.55)");
    ceilingShade.addColorStop(1, "rgba(35,20,10,0.15)");

    ctx.fillStyle = ceilingShade;
    ctx.fillRect(0, 0, 1200, 100);

    ctx.restore();

    ctx.save();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(55, 85);
    ctx.lineTo(55, 650);
    ctx.lineTo(0, 710);
    ctx.closePath();
    ctx.clip();

    g.image(wallTexture, 0, 0, 120, 710);

    let leftShade = ctx.createLinearGradient(0, 0, 55, 0);

    leftShade.addColorStop(0, "rgba(40,20,10,0.5)");
    leftShade.addColorStop(1, "rgba(40,20,10,0.12)");

    ctx.fillStyle = leftShade;
    ctx.fillRect(0, 0, 60, 710);

    ctx.restore();

    ctx.save();

    ctx.beginPath();
    ctx.moveTo(1200, 0);
    ctx.lineTo(1145, 85);
    ctx.lineTo(1145, 650);
    ctx.lineTo(1200, 710);
    ctx.closePath();
    ctx.clip();

    g.image(wallTexture, 1080, 0, 120, 710);

    let rightShade = ctx.createLinearGradient(1145, 0, 1200, 0);

    rightShade.addColorStop(0, "rgba(40,20,10,0.12)");
    rightShade.addColorStop(1, "rgba(40,20,10,0.5)");

    ctx.fillStyle = rightShade;
    ctx.fillRect(1145, 0, 55, 710);

    ctx.restore();

    ctx.save();

    ctx.beginPath();
    ctx.moveTo(0, 710);
    ctx.lineTo(55, 650);
    ctx.lineTo(1145, 650);
    ctx.lineTo(1200, 710);
    ctx.lineTo(1200, 850);
    ctx.lineTo(0, 850);
    ctx.closePath();
    ctx.clip();

    g.image(floorTexture, 0, 650, 1200, 200);

    let floorShade = ctx.createLinearGradient(0, 650, 0, 850);

    floorShade.addColorStop(0, "rgba(45,25,12,0.42)");
    floorShade.addColorStop(0.2, "rgba(45,25,12,0.15)");
    floorShade.addColorStop(0.65, "rgba(255,225,185,0.08)");
    floorShade.addColorStop(1, "rgba(45,25,12,0.12)");

    ctx.fillStyle = floorShade;
    ctx.fillRect(0, 650, 1200, 200);

    ctx.restore();

    let sunlight = ctx.createRadialGradient(
        600, 160, 15,
        600, 350, 520
    );

    sunlight.addColorStop(0, "rgba(255,235,195,0.25)");
    sunlight.addColorStop(0.5, "rgba(255,225,185,0.08)");
    sunlight.addColorStop(1, "rgba(255,225,185,0)");

    ctx.fillStyle = sunlight;
    ctx.fillRect(55, 85, 1090, 565);

    g.noStroke();

    g.fill("#594332");

    g.ellipse(
        skylightX,
        skylightY + 4,
        300,
        68
    );

    g.fill("#A68B6C");

    g.ellipse(
        skylightX,
        skylightY,
        skylightRadiusX * 2,
        skylightRadiusY * 2
    );

    g.fill("#E8D5B7");

    g.ellipse(
        skylightX,
        skylightY - 7,
        258,
        43
    );

    let vignette = ctx.createRadialGradient(
        600, 420, 300,
        600, 420, 760
    );

    vignette.addColorStop(0, "rgba(35,20,10,0)");
    vignette.addColorStop(1, "rgba(35,20,10,0.30)");

    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
}

function getVisibleBounds(img) {
    img.loadPixels();

    let left = img.width;
    let right = -1;
    let top = img.height;
    let bottom = -1;

    for (let py = 0; py < img.height; py++) {
        for (let px = 0; px < img.width; px++) {
            let index = 4 * (py * img.width + px);

            if (img.pixels[index + 3] > 100) {
                left = Math.min(left, px);
                right = Math.max(right, px);
                top = Math.min(top, py);
                bottom = Math.max(bottom, py);
            }
        }
    }

    if (right < left || bottom < top) {
        left = 0;
        top = 0;
        right = img.width - 1;
        bottom = img.height - 1;
    }

    return {
        left: left,
        top: top,
        width: right - left + 1,
        height: bottom - top + 1
    };
}

function archPath(ctx, w, h) {
    ctx.beginPath();

    ctx.moveTo(-w / 2, h);
    ctx.lineTo(-w / 2, w / 2);

    ctx.bezierCurveTo(
        -w / 2, -w * 0.17,
         w / 2, -w * 0.17,
         w / 2, w / 2
    );

    ctx.lineTo(w / 2, h);
    ctx.closePath();
}

function texturedSurface(texture, path, x, y, w, h, shade) {
    let ctx = drawingContext;

    ctx.save();

    path(ctx);
    ctx.clip();

    image(texture, x, y, w, h);

    if (shade) {
        ctx.fillStyle = shade;
        ctx.fillRect(x, y, w, h);
    }

    ctx.restore();
}

function drawAlcoves(hr) {
    let positions = [120, 265, 410, 790, 935, 1080];

    for (let i = 0; i < 12; i++) {
        let x = positions[i % 6];
        let y = i < 6 ? 135 : 385;

        drawAlcove(x, y, i < hr);
    }
}

function archShape(w, h) {
    beginShape();

    vertex(-w / 2, h);
    vertex(-w / 2, w / 2);

    bezierVertex(
        -w / 2, -w * 0.17,
         w / 2, -w * 0.17,
         w / 2, w / 2
    );

    vertex(w / 2, h);

    endShape(CLOSE);
}

function drawAlcove(x, y, lit) {
    push();
    translate(x, y);

    let ctx = drawingContext;

    noStroke();

    fill("#8D7359");
    archShape(128, 220);

    let recess = ctx.createLinearGradient(-64, 0, 64, 0);

    recess.addColorStop(0, "rgba(48,30,18,0.65)");
    recess.addColorStop(0.2, "rgba(70,45,25,0.30)");
    recess.addColorStop(0.7, "rgba(120,85,50,0.10)");
    recess.addColorStop(1, "rgba(255,230,195,0.30)");

    texturedSurface(
        wallTexture,
        c => archPath(c, 124, 217),
        -62, 0, 124, 217,
        recess
    );

    let interior = ctx.createLinearGradient(0, 0, 0, 205);

    if (lit) {
        interior.addColorStop(0, "rgba(65,40,20,0.30)");
        interior.addColorStop(0.4, "rgba(255,230,195,0.18)");
        interior.addColorStop(1, "rgba(70,45,25,0.30)");
    } else {
        interior.addColorStop(0, "rgba(30,20,12,0.88)");
        interior.addColorStop(0.4, "rgba(35,22,14,0.80)");
        interior.addColorStop(1, "rgba(45,28,18,0.68)");
    }

    texturedSurface(
        wallTexture,
        c => archPath(c, 108, 205),
        -54, 0, 108, 205,
        interior
    );

    ctx.save();

    archPath(ctx, 108, 205);
    ctx.clip();

    let depth = ctx.createLinearGradient(-54, 0, 54, 0);

    depth.addColorStop(0, "rgba(35,20,10,0.40)");
    depth.addColorStop(0.18, "rgba(35,20,10,0.08)");
    depth.addColorStop(0.8, "rgba(35,20,10,0.02)");
    depth.addColorStop(1, "rgba(35,20,10,0.22)");

    ctx.fillStyle = depth;
    ctx.fillRect(-54, 0, 108, 205);

    if (lit) {
        let light = ctx.createRadialGradient(
            0, 30, 3,
            0, 85, 125
        );

        light.addColorStop(0, "rgba(255,239,210,0.85)");
        light.addColorStop(0.45, "rgba(255,235,204,0.30)");
        light.addColorStop(1, "rgba(255,235,204,0)");

        ctx.fillStyle = light;
        ctx.fillRect(-54, 0, 108, 205);
    }

    ctx.restore();

    ctx.save();

    ctx.filter = "blur(4px)";
    ctx.fillStyle = "rgba(35,20,10,0.30)";

    ctx.beginPath();
    ctx.ellipse(0, 201, 47, 7, 0, 0, TWO_PI);
    ctx.fill();

    ctx.restore();

    let topShade = lit
        ? "rgba(255,235,205,0.22)"
        : "rgba(35,22,14,0.62)";

    texturedSurface(
        stoneTexture,
        c => {
            c.beginPath();
            c.moveTo(-44, 184);
            c.lineTo(44, 184);
            c.lineTo(36, 175);
            c.lineTo(-36, 175);
            c.closePath();
        },
        -44, 175, 88, 9,
        topShade
    );

    let plinth = ctx.createLinearGradient(-44, 0, 44, 0);

    if (lit) {
        plinth.addColorStop(0, "rgba(45,25,12,0.25)");
        plinth.addColorStop(0.4, "rgba(255,235,205,0.12)");
        plinth.addColorStop(1, "rgba(45,25,12,0.32)");
    } else {
        plinth.addColorStop(0, "rgba(35,22,14,0.70)");
        plinth.addColorStop(1, "rgba(30,18,10,0.76)");
    }

    texturedSurface(
        stoneTexture,
        c => {
            c.beginPath();
            c.rect(-44, 184, 88, 20);
        },
        -44, 184, 88, 20,
        plinth
    );

    ctx.fillStyle = lit
        ? "rgba(255,235,205,0.35)"
        : "rgba(255,235,205,0.10)";

    ctx.fillRect(-44, 184, 88, 1);

    pop();
}

function drawPedestal() {
    push();

    let ctx = drawingContext;

    noStroke();

    ctx.save();

    ctx.translate(610, 752);
    ctx.scale(1, 0.25);

    let shadow = ctx.createRadialGradient(
        0, 0, 15,
        0, 0, 195
    );

    shadow.addColorStop(0, "rgba(35,20,10,0.55)");
    shadow.addColorStop(0.5, "rgba(35,20,10,0.28)");
    shadow.addColorStop(1, "rgba(35,20,10,0)");

    ctx.fillStyle = shadow;

    ctx.beginPath();
    ctx.arc(0, 0, 195, 0, TWO_PI);
    ctx.fill();

    ctx.restore();

    let stone = ctx.createLinearGradient(465, 0, 735, 0);

    stone.addColorStop(0, "rgba(55,35,20,0.38)");
    stone.addColorStop(0.2, "rgba(55,35,20,0.12)");
    stone.addColorStop(0.4, "rgba(255,235,205,0.20)");
    stone.addColorStop(0.65, "rgba(255,235,205,0.04)");
    stone.addColorStop(1, "rgba(55,35,20,0.38)");

    texturedSurface(
        stoneTexture,
        c => {
            c.beginPath();
            c.moveTo(465, 645);
            c.lineTo(735, 645);
            c.lineTo(735, 746);

            c.bezierCurveTo(
                680, 769,
                520, 769,
                465, 746
            );

            c.closePath();
        },
        465, 645, 270, 125,
        stone
    );

    fill("#DCC3A3");
    ellipse(600, 645, 270, 64);

    let topLight = ctx.createLinearGradient(0, 613, 0, 675);

    topLight.addColorStop(0, "rgba(255,240,215,0.30)");
    topLight.addColorStop(0.5, "rgba(255,235,205,0.15)");
    topLight.addColorStop(1, "rgba(65,40,20,0.12)");

    texturedSurface(
        stoneTexture,
        c => {
            c.beginPath();
            c.ellipse(600, 643, 133, 29.5, 0, 0, TWO_PI);
        },
        467, 613, 266, 60,
        topLight
    );

    ctx.save();

    ctx.strokeStyle = "rgba(255,240,215,0.45)";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.ellipse(600, 645, 134, 31, 0, 0, PI);
    ctx.stroke();

    ctx.restore();

    pop();
}

function drawSmallSculptures(hr) {
    let positions = [120, 265, 410, 790, 935, 1080];

    for (let i = 0; i < 12; i++) {
        let x = positions[i % 6];
        let y = i < 6 ? 135 : 385;

        let sculpture = sculptures[i];
        let lit = i < hr;

        let bounds = sculpture.visibleBounds;

        let ratio = Math.min(
            78 / bounds.width,
            130 / bounds.height
        );

        let w = bounds.width * ratio;
        let h = bounds.height * ratio;

        let base = y + 180;

        push();

        let ctx = drawingContext;

        noStroke();

        ctx.save();

        ctx.filter = "blur(3px)";

        ctx.fillStyle = lit
            ? "rgba(35,20,10,0.38)"
            : "rgba(20,12,6,0.50)";

        ctx.beginPath();

        ctx.ellipse(
            x, base + 1,
            w * 0.30, 3,
            0, 0, TWO_PI
        );

        ctx.fill();
        ctx.restore();

        if (lit) {
            tint(255, 245, 230);
        } else {
            tint(116, 102, 88);
        }

        image(
            sculpture,
            x - w / 2,
            base - h,
            w,
            h,
            bounds.left,
            bounds.top,
            bounds.width,
            bounds.height
        );

        noTint();
        pop();
    }
}

function drawCentralSculpture() {
    let ratio = Math.min(
        285 / centralSculpture.width,
        570 / centralSculpture.height
    );

    let w = centralSculpture.width * ratio;
    let h = centralSculpture.height * ratio;

    let x = 600;
    let base = 643;

    push();
    noStroke();

    let shadow = drawingContext.createRadialGradient(
        x, base, 2,
        x, base, 65
    );

    shadow.addColorStop(0, "rgba(35,18,8,0.40)");
    shadow.addColorStop(0.5, "rgba(35,18,8,0.12)");
    shadow.addColorStop(1, "rgba(35,18,8,0)");

    drawingContext.fillStyle = shadow;
    ellipse(x, base, 130, 22);

    tint(255, 243, 225);

    image(
        centralSculpture,
        x - w / 2,
        base - h,
        w,
        h
    );

    noTint();
    pop();
}

function drawMinuteBeads(min) {
    push();

    randomSeed(82);

    let points = [];
    let distances = [0];
    let totalLength = 0;

    for (let j = 0; j <= 1000; j++) {
        let angle = map(j, 0, 1000, PI - 0.22, 0.22);

        let x = 600 + cos(angle) * 510;
        let y = 675 + sin(angle) * 140;

        points.push({ x, y });

        if (j > 0) {
            totalLength += dist(
                points[j - 1].x,
                points[j - 1].y,
                x,
                y
            );

            distances.push(totalLength);
        }
    }

    for (let i = 0; i < 60; i++) {
        let target = map(i, 0, 59, 0, totalLength);
        let index = 0;

        while (index < 1000 && distances[index] < target) {
            index++;
        }

        let x = points[index].x;
        let y = points[index].y;

        let lit = i < min;
        let bead;
        let size;

        if ((i + 1) % 15 === 0) {
            bead = beads[1];
            size = 28;
        } else if ((i + 1) % 5 === 0) {
            bead = beads[0];
            size = 20;
        } else {
            bead = beads[2];
            size = 11;
        }

        let ratio = size / Math.max(bead.width, bead.height);

        let w = bead.width * ratio;
        let h = bead.height * ratio;

        let rotation = random(-0.3, 0.3);

        push();

        translate(x, y);

        noStroke();

        for (let j = 4; j > 0; j--) {
            fill(45, 25, 15, 12);

            ellipse(
                1.5, h * 0.3,
                w + j * 1.5,
                h * 0.45 + j
            );
        }

        rotate(rotation);

        if (lit) {
            tint(255, 235, 205);
        } else {
            tint(80, 65, 50);
        }

        image(
            bead,
            -w / 2,
            -h / 2,
            w,
            h
        );

        noTint();

        pop();
    }

    pop();
}

function updateSkyTransition(rawHour) {
    let period = Math.floor(rawHour / 6);

    if (targetPeriod === -1) {
        targetPeriod = period;

        skyWeights = [0, 0, 0, 0];
        skyWeights[period] = 1;

        transitionFrom = [...skyWeights];
        transitionStart = millis() - transitionDuration;

        return;
    }

    let progress = constrain(
        (millis() - transitionStart) / transitionDuration,
        0,
        1
    );

    let eased = progress * progress * (3 - 2 * progress);

    for (let i = 0; i < 4; i++) {
        skyWeights[i] = lerp(
            transitionFrom[i],
            i === targetPeriod ? 1 : 0,
            eased
        );
    }

    if (period !== targetPeriod) {
        transitionFrom = [...skyWeights];
        targetPeriod = period;
        transitionStart = millis();
    }
}

function blendValues(values) {
    let result = new Array(values[0].length).fill(0);

    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < result.length; j++) {
            result[j] += values[i][j] * skyWeights[i];
        }
    }

    return result;
}

function drawAmbientLighting(rawHour) {
    let ambient = blendValues(ambientColors);
    let spillColor = blendValues(spillColors);

    push();
    noStroke();

    fill(
        ambient[0],
        ambient[1],
        ambient[2],
        ambient[3]
    );

    rect(0, 0, width, height);

    let ctx = drawingContext;

    let spill = ctx.createRadialGradient(
        skylightX, skylightY, 10,
        skylightX, 200, 480
    );

    let r = Math.round(spillColor[0]);
    let g = Math.round(spillColor[1]);
    let b = Math.round(spillColor[2]);

    spill.addColorStop(
        0,
        `rgba(${r},${g},${b},${spillColor[3]})`
    );

    spill.addColorStop(
        0.5,
        `rgba(${r},${g},${b},${spillColor[4]})`
    );

    spill.addColorStop(
        1,
        `rgba(${r},${g},${b},0)`
    );

    ctx.fillStyle = spill;
    ctx.fillRect(0, 0, width, height);

    pop();
}

function drawSky(rawHour) {
    let x = skylightX;
    let y = skylightY - 7;
    let w = 258;
    let h = 43;

    push();

    let ctx = drawingContext;

    ctx.save();

    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, 0, 0, TWO_PI);
    ctx.clip();

    let accumulatedWeight = 0;

    for (let i = 0; i < 4; i++) {
        if (skyWeights[i] <= 0) {
            continue;
        }

        let sky = skies[i];

        let ratio = Math.max(
            w / sky.width,
            h / sky.height
        );

        let sw = sky.width * ratio;
        let sh = sky.height * ratio;

        accumulatedWeight += skyWeights[i];

        ctx.globalAlpha =
            skyWeights[i] / accumulatedWeight;

        image(
            sky,
            x - sw / 2,
            y - sh / 2,
            sw,
            sh
        );
    }

    ctx.globalAlpha = 1;

    let shade = ctx.createLinearGradient(
        0, y - h / 2,
        0, y + h / 2
    );

    shade.addColorStop(0, "rgba(20,15,10,0.22)");
    shade.addColorStop(0.5, "rgba(20,15,10,0)");
    shade.addColorStop(1, "rgba(20,15,10,0.12)");

    ctx.fillStyle = shade;

    ctx.fillRect(
        x - w / 2,
        y - h / 2,
        w,
        h
    );

    ctx.restore();

    ctx.save();

    ctx.strokeStyle = "rgba(35,22,14,0.45)";
    ctx.lineWidth = 1.5;

    ctx.beginPath();

    ctx.ellipse(
        x, y,
        w / 2,
        h / 2,
        0, 0, TWO_PI
    );

    ctx.stroke();

    ctx.restore();

    pop();
}

function drawSecondLight(sec, rawHour) {
    let angle = map(
        sec, 0, 60,
        -HALF_PI,
        TWO_PI - HALF_PI
    );

    let x = skylightX + cos(angle) * skylightRadiusX;
    let y = skylightY + sin(angle) * skylightRadiusY;

    let nightAmount = constrain(
        skyWeights[0] + skyWeights[3],
        0,
        1
    );

    let coreR = Math.round(lerp(255, 235, nightAmount));
    let coreG = 245;
    let coreB = Math.round(lerp(215, 255, nightAmount));

    let glowR = Math.round(lerp(255, 180, nightAmount));
    let glowG = 210;
    let glowB = Math.round(lerp(140, 255, nightAmount));

    push();
    noStroke();

    let ctx = drawingContext;

    let glow = ctx.createRadialGradient(
        x, y, 1,
        x, y, 14
    );

    glow.addColorStop(
        0,
        `rgba(${coreR},${coreG},${coreB},0.95)`
    );

    glow.addColorStop(
        0.4,
        `rgba(${glowR},${glowG},${glowB},0.45)`
    );

    glow.addColorStop(
        1,
        `rgba(${glowR},${glowG},${glowB},0)`
    );

    ctx.fillStyle = glow;

    ctx.beginPath();
    ctx.arc(x, y, 14, 0, TWO_PI);
    ctx.fill();

    fill(coreR, coreG, coreB);

    ellipse(x, y, 8, 6);

    pop();
}
