import * as THREE from "three";


// =====================================================
// BUGATTI CHIRON CITY DRIVE
// FULL GAME - PART 1
// =====================================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x82b7e8);
scene.fog = new THREE.Fog(0x82b7e8, 180, 1100);

// CAMERA
const camera = new THREE.PerspectiveCamera(
65,
window.innerWidth / window.innerHeight,
0.1,
1800
);

camera.position.set(0, 6, 1);

// RENDERER
const renderer = new THREE.WebGLRenderer({
antialias: false,
powerPreference: "high-performance"
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
renderer.shadowMap.enabled = false;

document.body.style.margin = "0";
document.body.style.overflow = "hidden";

document.body.appendChild(renderer.domElement);

// LIGHTING
const hemiLight = new THREE.HemisphereLight(
0xffffff,
0x557755,
1.5
);

scene.add(hemiLight);

const sun = new THREE.DirectionalLight(
0xffffff,
1.4
);

sun.position.set(100, 200, 100);
scene.add(sun);

// MATERIALS
function makeMaterial(color) {
return new THREE.MeshLambertMaterial({ color });
}

const grassMat = makeMaterial(0x7ec87e);
const roadMat = makeMaterial(0x232629);
const sidewalkMat = makeMaterial(0x9aa3ad);
const curbMat = makeMaterial(0xcfd6de);
const whiteMat = makeMaterial(0xffffff);
const yellowMat = makeMaterial(0xffd900);

function random(min, max) {
return Math.random() * (max - min) + min;
}

// ROAD POSITIONS
const roadPositions = [-600, -300, 0, 300, 600];

// =====================================================
// GROUND
// =====================================================

const ground = new THREE.Mesh(
new THREE.PlaneGeometry(3200, 3200),
grassMat
);

ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.05;

scene.add(ground);

// =====================================================
// ROADS & SIDEWALKS
// =====================================================

for (const x of roadPositions) {

const road = new THREE.Mesh(
new THREE.BoxGeometry(28, 0.05, 1500),
roadMat
);

road.position.set(x, 0, 0);
scene.add(road);

for (const side of [-1, 1]) {
const sidewalk = new THREE.Mesh(
new THREE.BoxGeometry(4.5, 0.14, 1500),
sidewalkMat
);
sidewalk.position.set(x + side * 16.25, 0.07, 0);
scene.add(sidewalk);

const curb = new THREE.Mesh(
new THREE.BoxGeometry(0.4, 0.18, 1500),
curbMat
);
curb.position.set(x + side * 14.1, 0.09, 0);
scene.add(curb);
}

for (let z = -740; z < 740; z += 30) {

const line = new THREE.Mesh(
new THREE.BoxGeometry(1, 0.06, 10),
yellowMat
);

line.position.set(x, 0.06, z);
scene.add(line);
}
}

for (const z of roadPositions) {

const road = new THREE.Mesh(
new THREE.BoxGeometry(1500, 0.05, 28),
roadMat
);

road.position.set(0, 0, z);
scene.add(road);

for (const side of [-1, 1]) {
const sidewalk = new THREE.Mesh(
new THREE.BoxGeometry(1500, 0.14, 4.5),
sidewalkMat
);
sidewalk.position.set(0, 0.07, z + side * 16.25);
scene.add(sidewalk);

const curb = new THREE.Mesh(
new THREE.BoxGeometry(1500, 0.18, 0.4),
curbMat
);
curb.position.set(0, 0.09, z + side * 14.1);
scene.add(curb);
}

for (let x = -740; x < 740; x += 30) {

const line = new THREE.Mesh(
new THREE.BoxGeometry(10, 0.06, 1),
whiteMat
);

line.position.set(x, 0.06, z);
scene.add(line);
}
}

// =====================================================
// ZEBRA CROSSINGS
// =====================================================

function createZebra(x, z, horizontal) {

for (let i = 0; i < 9; i++) {

const stripe = new THREE.Mesh(
new THREE.BoxGeometry(
horizontal ? 1.5 : 0.8,
0.07,
horizontal ? 0.8 : 1.5
),
whiteMat
);

stripe.position.set(
horizontal ? x - 6 + i * 1.5 : x,
0.08,
horizontal ? z : z - 6 + i * 1.5
);

scene.add(stripe);
}
}

for (const x of roadPositions) {

for (const z of roadPositions) {

createZebra(x - 17, z, false);
createZebra(x + 17, z, false);

createZebra(x, z - 17, true);
createZebra(x, z + 17, true);
}
}

// =====================================================
// STREET LAMPS
// =====================================================

const lampBulbs = [];

function createStreetLamp(x, z, facingX = 0) {
const lamp = new THREE.Group();

const pole = new THREE.Mesh(
new THREE.CylinderGeometry(0.18, 0.24, 9.5, 8),
makeMaterial(0x2c353d)
);
pole.position.y = 4.75;
lamp.add(pole);

const arm = new THREE.Mesh(
new THREE.BoxGeometry(2.2, 0.16, 0.2),
makeMaterial(0x2c353d)
);
arm.position.set(facingX * 0.9, 9.4, 0);
lamp.add(arm);

const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
const bulb = new THREE.Mesh(
new THREE.BoxGeometry(0.9, 0.22, 0.4),
bulbMat
);
bulb.position.set(facingX * 1.75, 9.25, 0);
lamp.add(bulb);
lampBulbs.push(bulbMat);

lamp.position.set(x, 0, z);
scene.add(lamp);
}

for (const x of roadPositions) {
for (let z = -600; z <= 600; z += 150) {
if (roadPositions.includes(z)) continue;
createStreetLamp(x + 15.8, z, -1);
createStreetLamp(x - 15.8, z, 1);
}
}

// =====================================================
// BUGATTI CHIRON (REALISTIC SPORTS CAR SCULPT)
// =====================================================

const car = new THREE.Group();

scene.add(car);

const blueMat = makeMaterial(0x0875e8);
const accentMat = makeMaterial(0x054694);
const blackMat = makeMaterial(0x101010);
const glassMat = makeMaterial(0x102840);
const silverMat = makeMaterial(0xd0d7de);
const carbonMat = makeMaterial(0x1b1f24);

// LOWER CHASSIS / DIFFUSER
const lowerChassis = new THREE.Mesh(
new THREE.BoxGeometry(3.26, 0.26, 6.32),
carbonMat
);
lowerChassis.position.y = 0.45;
car.add(lowerChassis);

// MAIN SCULPTED BODY
const carBody = new THREE.Mesh(
new THREE.BoxGeometry(3.18, 0.56, 6.15),
blueMat
);
carBody.position.y = 0.82;
car.add(carBody);

// SLOPED FRONT HOOD & NOSE
const frontHood = new THREE.Mesh(
new THREE.BoxGeometry(2.86, 0.26, 2.15),
blueMat
);
frontHood.position.set(0, 1.02, -1.95);
frontHood.rotation.x = 0.08;
car.add(frontHood);

// BUGATTI HORSESHOE FRONT GRILLE
const frontGrille = new THREE.Mesh(
new THREE.BoxGeometry(1.05, 0.46, 0.14),
blackMat
);
frontGrille.position.set(0, 0.78, -3.12);
car.add(frontGrille);

// SIDE C-LINE ACCENT PANELS
for (const side of [-1, 1]) {
const sideC = new THREE.Mesh(
new THREE.BoxGeometry(0.16, 0.42, 2.35),
accentMat
);
sideC.position.set(side * 1.56, 0.84, 0.35);
car.add(sideC);

// FRONT & REAR WHEEL ARCH FENDERS
for (const wz of [-1.9, 1.9]) {
const arch = new THREE.Mesh(
new THREE.BoxGeometry(0.24, 0.32, 1.32),
blueMat
);
arch.position.set(side * 1.62, 0.72, wz);
car.add(arch);
}
}

// ROOF CABIN
const roof = new THREE.Mesh(
new THREE.BoxGeometry(2.26, 0.52, 2.35),
blueMat
);
roof.position.set(0, 1.34, 0.22);
car.add(roof);

// REAR DECK & SPOILER WING
const rearDeck = new THREE.Mesh(
new THREE.BoxGeometry(2.88, 0.22, 1.65),
blueMat
);
rearDeck.position.set(0, 1.04, 2.15);
rearDeck.rotation.x = -0.06;
car.add(rearDeck);

const rearWing = new THREE.Mesh(
new THREE.BoxGeometry(3.05, 0.11, 0.55),
carbonMat
);
rearWing.position.set(0, 1.32, 2.82);
rearWing.rotation.x = -0.14;
car.add(rearWing);

// QUAD EXHAUST PIPES
for (const ex of [-0.55, -0.22, 0.22, 0.55]) {
const pipe = new THREE.Mesh(
new THREE.CylinderGeometry(0.11, 0.11, 0.28, 10),
silverMat
);
pipe.rotation.x = Math.PI / 2;
pipe.position.set(ex, 0.54, 3.14);
car.add(pipe);
}

// =====================================================
// GARAGE - CAR SELECTION & CAR SHOP
// =====================================================

let selectedCar = "bugatti";

let ownedCars = JSON.parse(
localStorage.getItem("bugattiOwnedCars") || '["bugatti"]'
);

const carPrices = {
bugatti: 0,
lamborghini: 2500,
ferrari: 5000
};

let playerCoins = Number(
localStorage.getItem("bugattiCoins") || 0
);

function saveOwnedCars() {
localStorage.setItem(
"bugattiOwnedCars",
JSON.stringify(ownedCars)
);
}

function savePlayerCoins() {
localStorage.setItem(
"bugattiCoins",
String(playerCoins)
);
}

function selectCar(type) {

const price = carPrices[type] ?? 0;

if (!ownedCars.includes(type)) {
if (playerCoins < price) {
alert(`Not enough coins! You need ${price} coins to buy ${type.toUpperCase()}.`);
return;
}

playerCoins -= price;
savePlayerCoins();
ownedCars.push(type);
saveOwnedCars();
}

selectedCar = type;

carBody.scale.set(1, 1, 1);
frontHood.scale.set(1, 1, 1);
roof.scale.set(1, 1, 1);
rearDeck.scale.set(1, 1, 1);

if (type === "bugatti") {
blueMat.color.setHex(0x0875e8);
accentMat.color.setHex(0x054694);
carBody.scale.set(1, 1, 1);
frontHood.scale.set(1, 1, 1);
roof.scale.set(1, 1, 1);
rearDeck.scale.set(1, 1, 1);
}

else if (type === "lamborghini") {
blueMat.color.setHex(0xffcc00);
accentMat.color.setHex(0x181818);
carBody.scale.set(1.03, 0.96, 1.03);
frontHood.scale.set(1.04, 0.9, 1.05);
roof.scale.set(0.92, 0.84, 0.82);
rearDeck.scale.set(1.03, 0.95, 1.02);
}

else if (type === "ferrari") {
blueMat.color.setHex(0xe60000);
accentMat.color.setHex(0x222222);
carBody.scale.set(0.99, 0.96, 0.96);
frontHood.scale.set(0.98, 0.92, 0.98);
roof.scale.set(0.92, 0.88, 0.88);
rearDeck.scale.set(0.99, 0.96, 0.96);
}

console.log("Selected car:", selectedCar);
}

window.selectCar = selectCar;

// SIDE MIRRORS
for (const side of [-1, 1]) {
const mirror = new THREE.Mesh(
new THREE.BoxGeometry(0.45, 0.16, 0.24),
blueMat
);
mirror.position.set(side * 1.72, 1.12, -1.05);
car.add(mirror);
}

// FRONT GLASS (ANGLED WINDSHIELD)
const frontGlass = new THREE.Mesh(
new THREE.BoxGeometry(2.04, 0.46, 0.1),
glassMat
);

frontGlass.position.set(0, 1.32, -1.04);
frontGlass.rotation.x = -0.45;
car.add(frontGlass);

// REAR GLASS (ENGINE COVER WINDOW)
const rearGlass = new THREE.Mesh(
new THREE.BoxGeometry(2.02, 0.42, 0.1),
glassMat
);

rearGlass.position.set(0, 1.32, 1.46);
rearGlass.rotation.x = 0.42;
car.add(rearGlass);

// HEADLIGHTS
const headlightMeshes = [];

for (const x of [-1.08, 1.08]) {

const light = new THREE.Mesh(
new THREE.BoxGeometry(0.62, 0.16, 0.12),
new THREE.MeshBasicMaterial({ color: 0xffffff })
);

light.position.set(x, 0.86, -3.08);

car.add(light);
headlightMeshes.push(light);
}

// BRAKE LIGHTS (FULL LED BAR + SIDE TAIL LIGHTS)
const brakeLightMeshes = [];

const rearLedBar = new THREE.Mesh(
new THREE.BoxGeometry(1.9, 0.12, 0.08),
new THREE.MeshBasicMaterial({ color: 0xff1111 })
);
rearLedBar.position.set(0, 0.92, 3.12);
car.add(rearLedBar);
brakeLightMeshes.push(rearLedBar);

for (const x of [-1.15, 1.15]) {

const light = new THREE.Mesh(
new THREE.BoxGeometry(0.55, 0.15, 0.08),
new THREE.MeshBasicMaterial({ color: 0xff1111 })
);

light.position.set(x, 0.86, 3.12);

car.add(light);
brakeLightMeshes.push(light);
}

// WHEELS
const wheels = [];

const wheelGeometry = new THREE.CylinderGeometry(
0.48,
0.48,
0.36,
16
);
const rimGeometry = new THREE.CylinderGeometry(
0.29,
0.29,
0.38,
12
);
const hubGeometry = new THREE.BoxGeometry(
0.4,
0.12,
0.48
);

function addWheel(x, z) {

const wheelGroup = new THREE.Group();

const wheel = new THREE.Mesh(
wheelGeometry,
blackMat
);
wheel.rotation.z = Math.PI / 2;
wheelGroup.add(wheel);

const rim = new THREE.Mesh(
rimGeometry,
silverMat
);
rim.rotation.z = Math.PI / 2;
wheelGroup.add(rim);

const spoke = new THREE.Mesh(
hubGeometry,
blackMat
);
wheelGroup.add(spoke);

wheelGroup.position.set(x, 0.48, z);

car.add(wheelGroup);
wheels.push(wheelGroup);
}

addWheel(-1.62, -1.9);
addWheel(1.62, -1.9);
addWheel(-1.62, 1.9);
addWheel(1.62, 1.9);

// PLAYER POSITION
car.position.set(0, 0, 80);

let heading = 0;
let speed = 0;
let steering = 0;
let fuel = 100;

const MAX_SPEED = 1.05;
const NITRO_SPEED = 1.85;

const keys = {};

// =====================================================
// HEADLIGHT SYSTEM
// =====================================================

const headlight1 = new THREE.PointLight(
0xffffff,
2.2,
95
);

const headlight2 = new THREE.PointLight(
0xffffff,
2.2,
95
);

headlight1.position.set(-1, 1, -3.5);
headlight2.position.set(1, 1, -3.5);

car.add(headlight1);
car.add(headlight2);

let headlightsOn = true;

function toggleHeadlights() {

headlightsOn = !headlightsOn;

headlight1.visible = headlightsOn;
headlight2.visible = headlightsOn;

headlightMeshes.forEach(light => {
light.visible = headlightsOn;
});
}

// =====================================================
// CITY OBJECTS
// =====================================================

const solidObjects = [];

function createBuilding(
x,
z,
width,
height,
depth,
color
) {

const building = new THREE.Mesh(
new THREE.BoxGeometry(width, height, depth),
makeMaterial(color)
);

building.position.set(x, height / 2, z);

scene.add(building);

solidObjects.push({
x,
z,
width,
depth
});

const roofMesh = new THREE.Mesh(
new THREE.BoxGeometry(
width + 1,
1,
depth + 1
),
makeMaterial(0x444444)
);

roofMesh.position.set(x, height + 0.5, z);

scene.add(roofMesh);

// Subtle window strips on lower/mid floors for realism
const floors = Math.min(Math.floor(height / 14), 5);
const winMat = makeMaterial(0x233547);
for (let f = 1; f <= floors; f++) {
const wy = f * 12;
if (wy >= height - 3) break;
const frontStrip = new THREE.Mesh(
new THREE.BoxGeometry(width * 0.72, 1.8, 0.3),
winMat
);
frontStrip.position.set(x, wy, z + depth / 2 + 0.12);
scene.add(frontStrip);
}
}

// BUILDINGS
const buildingColors = [
0xe0e0e0,
0xc8d6e5,
0xf5d7b2,
0xd5d8dc,
0xbfc9ca,
0xf0f3f4,
0xd7bde2
];

for (let x = -720; x <= 720; x += 80) {

for (let z = -720; z <= 720; z += 80) {

let nearRoad = false;

for (const road of roadPositions) {

if (
Math.abs(x - road) < 48 ||
Math.abs(z - road) < 48
) {
nearRoad = true;
break;
}
}

if (nearRoad) continue;

const color = buildingColors[
Math.floor(Math.random() * buildingColors.length)
];

createBuilding(
x + random(-8, 8),
z + random(-8, 8),
random(35, 55),
random(20, 100),
random(35, 55),
color
);
}
}

// SHOPS
function createShop(x, z, color) {

createBuilding(
x,
z,
52,
16,
36,
color
);

const sign = new THREE.Mesh(
new THREE.BoxGeometry(32, 5, 1),
new THREE.MeshBasicMaterial({ color })
);

sign.position.set(x, 13, z + 18.7);

scene.add(sign);
}

createShop(-100, -100, 0x27ae60);
createShop(100, -100, 0x2980b9);
createShop(-100, 100, 0xe67e22);
createShop(100, 100, 0x8e44ad);

// =====================================================
// TREES
// =====================================================

function createTree(x, z) {

const trunk = new THREE.Mesh(
new THREE.CylinderGeometry(1, 1.5, 8, 8),
makeMaterial(0x795548)
);

trunk.position.set(x, 4, z);
scene.add(trunk);

const leaves = new THREE.Mesh(
new THREE.SphereGeometry(5, 8, 6),
makeMaterial(0x16852b)
);

leaves.position.set(x, 10, z);
scene.add(leaves);

solidObjects.push({
x,
z,
width: 5,
depth: 5
});
}

for (let i = 0; i < 90; i++) {

const x = random(-700, 700);
const z = random(-700, 700);

let nearRoad = false;

for (const road of roadPositions) {

if (
Math.abs(x - road) < 38 ||
Math.abs(z - road) < 38
) {
nearRoad = true;
}
}

if (
Math.abs(x) < 25 &&
Math.abs(z - 80) < 25
) {
nearRoad = true;
}

if (!nearRoad) {
createTree(x, z);
}
}
// =====================================================
// PART 2 - PEDESTRIANS
// =====================================================

const pedestrians = [];

function createPedestrian(x, z) {

const person = new THREE.Group();

const skinColors = [
0xf1c27d,
0xd2a679,
0x8d5524,
0xffdbac
];

const shirtColors = [
0xe74c3c,
0x3498db,
0xf1c40f,
0x8e44ad,
0x2ecc71,
0xffffff
];

const skinColor = skinColors[
Math.floor(Math.random() * skinColors.length)
];

const shirtColor = shirtColors[
Math.floor(Math.random() * shirtColors.length)
];

// HEAD
const head = new THREE.Mesh(
new THREE.SphereGeometry(0.55, 8, 6),
makeMaterial(skinColor)
);

head.position.y = 4.2;
person.add(head);

// BODY
const body = new THREE.Mesh(
new THREE.BoxGeometry(1, 2, 0.65),
makeMaterial(shirtColor)
);

body.position.y = 2.7;
person.add(body);

// ARMS
const armGeometry = new THREE.BoxGeometry(
0.3, 1.5, 0.35
);

const leftArm = new THREE.Mesh(
armGeometry,
makeMaterial(skinColor)
);

leftArm.position.set(-0.7, 2.8, 0);
person.add(leftArm);

const rightArm = new THREE.Mesh(
armGeometry,
makeMaterial(skinColor)
);

rightArm.position.set(0.7, 2.8, 0);
person.add(rightArm);

// LEGS
const legGeometry = new THREE.BoxGeometry(
0.35, 1.5, 0.4
);

const legMaterial = makeMaterial(0x263238);

const leftLeg = new THREE.Mesh(
legGeometry,
legMaterial
);

leftLeg.position.set(-0.25, 0.75, 0);
person.add(leftLeg);

const rightLeg = new THREE.Mesh(
legGeometry,
legMaterial
);

rightLeg.position.set(0.25, 0.75, 0);
person.add(rightLeg);

person.position.set(x, 0, z);

scene.add(person);

pedestrians.push({
person,
leftLeg,
rightLeg,
startZ: z,
roadX: Math.round(x / 300) * 300,
direction: Math.random() < 0.5 ? 1 : -1,
speed: random(0.025, 0.05),
crossing: false,
targetX: x,
avoiding: false
});
}

// CREATE 30 PEDESTRIANS
for (let i = 0; i < 30; i++) {

const road = roadPositions[
Math.floor(Math.random() * roadPositions.length)
];

const z = random(-650, 650);

const side = Math.random() < 0.5 ? -1 : 1;

createPedestrian(
road + side * 19,
z
);
}

// UPDATE PEDESTRIANS
function updatePedestrians() {

for (const p of pedestrians) {

const person = p.person;

const dx = person.position.x - car.position.x;
const dz = person.position.z - car.position.z;

const distance = Math.hypot(dx, dz);

// AVOID PLAYER CAR
if (distance < 12) {

p.avoiding = true;

const side = dx >= 0 ? 1 : -1;

person.position.x += side * 0.12;

} else {

p.avoiding = false;
}

// CROSS ROAD
if (!p.crossing && !p.avoiding) {

for (const roadZ of roadPositions) {

if (
Math.abs(person.position.z - roadZ) < 1.5 &&
Math.abs(person.position.x - p.roadX) < 25
) {

p.crossing = true;

p.targetX =
p.roadX +
(person.position.x < p.roadX ? 19 : -19);

break;
}
}
}

if (p.crossing && !p.avoiding) {

const diff =
p.targetX - person.position.x;

if (Math.abs(diff) < 0.35) {

person.position.x = p.targetX;
p.crossing = false;

} else {

person.position.x +=
Math.sign(diff) * p.speed;
}

} else if (!p.avoiding) {

person.position.z +=
p.speed * p.direction;

if (
Math.abs(person.position.z - p.startZ) > 35
) {
p.direction *= -1;
}
}

// WALK ANIMATION
const step = Math.sin(
performance.now() * 0.008 + p.startZ
) * 0.35;

p.leftLeg.rotation.x = step;
p.rightLeg.rotation.x = -step;

person.rotation.y = p.crossing
? (
p.targetX > person.position.x
? -Math.PI / 2
: Math.PI / 2
)
: (
p.direction > 0 ? 0 : Math.PI
);
}
}

// =====================================================
// TRAFFIC LIGHTS
// =====================================================

const trafficSignals = [];

function createTrafficLight(x, z) {

const group = new THREE.Group();

// POLE
const pole = new THREE.Mesh(
new THREE.BoxGeometry(0.3, 6, 0.3),
makeMaterial(0x333333)
);

pole.position.y = 3;
group.add(pole);

// LIGHT BOX
const box = new THREE.Mesh(
new THREE.BoxGeometry(1.1, 2.8, 0.7),
makeMaterial(0x111111)
);

box.position.y = 6.8;
group.add(box);

// RED
const red = new THREE.Mesh(
new THREE.SphereGeometry(0.3, 8, 6),
new THREE.MeshBasicMaterial({
color: 0x330000
})
);

red.position.set(0, 7.6, 0.38);
group.add(red);

// YELLOW
const yellow = new THREE.Mesh(
new THREE.SphereGeometry(0.3, 8, 6),
new THREE.MeshBasicMaterial({
color: 0x333300
})
);

yellow.position.set(0, 6.8, 0.38);
group.add(yellow);

// GREEN
const green = new THREE.Mesh(
new THREE.SphereGeometry(0.3, 8, 6),
new THREE.MeshBasicMaterial({
color: 0x003300
})
);

green.position.set(0, 6, 0.38);
group.add(green);

group.position.set(x, 0, z);

scene.add(group);

trafficSignals.push({
red,
yellow,
green
});
}

// CREATE TRAFFIC LIGHTS
for (const x of roadPositions) {

for (const z of roadPositions) {

createTrafficLight(x + 19, z + 19);
createTrafficLight(x - 19, z - 19);
}
}

// TRAFFIC SIGNAL STATE
function getSignalState() {

const phase =
(performance.now() / 1000) % 12;

if (phase < 5) return "green";

if (phase < 7) return "yellow";

return "red";
}

// UPDATE LIGHT COLORS
function updateTrafficLights() {

const state = getSignalState();

for (const s of trafficSignals) {

s.red.material.color.set(
state === "red"
? 0xff0000
: 0x330000
);

s.yellow.material.color.set(
state === "yellow"
? 0xffff00
: 0x333300
);

s.green.material.color.set(
state === "green"
? 0x00ff00
: 0x003300
);
}
}
// =====================================================
// TRAFFIC CARS
// =====================================================

const trafficCars = [];

const trafficColors = [
0xe53935,
0xffffff,
0xffc107,
0x212121,
0x43a047,
0x8e44ad
];

function createTrafficCar(
x,
z,
color,
axis,
direction
) {

const vehicle = new THREE.Group();

// BODY
const body = new THREE.Mesh(
new THREE.BoxGeometry(4, 1.5, 7),
makeMaterial(color)
);

body.position.y = 1.3;
vehicle.add(body);

// WINDOWS
const windows = new THREE.Mesh(
new THREE.BoxGeometry(3, 1.1, 3),
makeMaterial(0x263746)
);

windows.position.set(0, 2.45, -0.3);
vehicle.add(windows);

// WHEELS
for (const wx of [-2, 2]) {

for (const wz of [-2.2, 2.2]) {

const wheel = new THREE.Mesh(
new THREE.CylinderGeometry(
0.65,
0.65,
0.45,
8
),
blackMat
);

wheel.rotation.z = Math.PI / 2;

wheel.position.set(
wx,
0.7,
wz
);

vehicle.add(wheel);
}
}

vehicle.position.set(x, 0, z);

vehicle.rotation.y = axis === "x"
? (
direction > 0
? -Math.PI / 2
: Math.PI / 2
)
: (
direction > 0 ? Math.PI : 0
);

scene.add(vehicle);

trafficCars.push({
mesh: vehicle,
speed: random(0.15, 0.35),
direction,
axis
});
}

// CREATE 30 TRAFFIC CARS
for (let i = 0; i < 30; i++) {

const road = roadPositions[
Math.floor(Math.random() * roadPositions.length)
];

const axis = Math.random() < 0.5
? "x"
: "z";

const direction = Math.random() < 0.5
? 1
: -1;

const lane = Math.random() < 0.5
? -7
: 7;

const color = trafficColors[
Math.floor(Math.random() * trafficColors.length)
];

if (axis === "z") {

createTrafficCar(
road + lane,
random(-650, 650),
color,
axis,
direction
);

} else {

createTrafficCar(
random(-650, 650),
road + lane,
color,
axis,
direction
);
}
}

// UPDATE TRAFFIC
function updateTraffic() {

const signalRed =
getSignalState() === "red";

for (const t of trafficCars) {

const pos = t.mesh.position;

let shouldStop = false;

if (signalRed) {

for (const road of roadPositions) {

const distance = t.axis === "z"
? (road - pos.z) * t.direction
: (road - pos.x) * t.direction;

if (
distance > 0 &&
distance < 18
) {
shouldStop = true;
break;
}
}
}

if (shouldStop) continue;

if (t.axis === "z") {

pos.z += t.speed * t.direction;

if (pos.z > 750) pos.z = -750;
if (pos.z < -750) pos.z = 750;

} else {

pos.x += t.speed * t.direction;

if (pos.x > 750) pos.x = -750;
if (pos.x < -750) pos.x = 750;
}
}
}

// =====================================================
// COLLISION SYSTEM
// =====================================================

function checkCollision(x, z) {

// CITY BOUNDARY
if (
x < -1450 ||
x > 1450 ||
z < -1450 ||
z > 1450
) {
return true;
}

// BUILDINGS AND TREES
for (const object of solidObjects) {

if (
Math.abs(x - object.x) <
object.width / 2 + 3 &&

Math.abs(z - object.z) <
object.depth / 2 + 4
) {
return true;
}
}

// TRAFFIC CARS
for (const t of trafficCars) {

const dx =
x - t.mesh.position.x;

const dz =
z - t.mesh.position.z;

if (
Math.abs(dx) < 4.5 &&
Math.abs(dz) < 6
) {
return true;
}
}

// PEDESTRIANS
for (const p of pedestrians) {

const dx =
x - p.person.position.x;

const dz =
z - p.person.position.z;

if (Math.hypot(dx, dz) < 2.5) {
return true;
}
}

return false;
}

// =====================================================
// PART 3 - PLAYER CAR UPDATE & DASHBOARD
// =====================================================

function updateDashboard(nitroActive) {
const speedEl = document.getElementById("speedValue");
const rpmEl = document.getElementById("rpmValue");
const gearEl = document.getElementById("gearValue");
const fuelEl = document.getElementById("fuelValue");
const nitroEl = document.getElementById("nitroStatus");

const kmh = Math.round(Math.abs(speed) * 195);
let gear = "N";
if (speed > 0.03) {
gear = String(Math.min(6, Math.max(1, Math.ceil(kmh / 34))));
} else if (speed < -0.03) {
gear = "R";
}

const rpm = Math.round(
THREE.MathUtils.clamp(850 + Math.abs(speed) * 4200 + (nitroActive ? 1100 : 0), 800, 8200)
);

if (speedEl) speedEl.textContent = String(kmh);
if (rpmEl) rpmEl.textContent = String(rpm);
if (gearEl) gearEl.textContent = gear;
if (fuelEl) fuelEl.textContent = `${Math.max(0, Math.round(fuel))}%`;
if (nitroEl) {
nitroEl.textContent = nitroActive ? "NITRO BOOST" : "NITRO READY";
nitroEl.style.color = nitroActive ? "#ffd700" : "#00eaff";
}
}

function updateCar() {

const forward =
keys["w"] || keys["arrowup"];

const backward =
keys["s"] || keys["arrowdown"];

const left =
keys["a"] || keys["arrowleft"];

const right =
keys["d"] || keys["arrowright"];

const nitro = keys["shift"] && forward && fuel > 0;

// ACCELERATION
if (forward) {
speed += nitro ? 0.05 : 0.02;
}

if (backward) {
speed -= 0.02;
}

// SPEED LIMIT
speed = THREE.MathUtils.clamp(
speed,
-0.48,
nitro ? NITRO_SPEED : MAX_SPEED
);

// FRICTION
if (!forward && !backward) {
speed *= 0.972;
}

if (Math.abs(speed) < 0.002) {
speed = 0;
}

// STEERING (more realistic speed-scaled turn)
let steerTarget = 0;

if (left) steerTarget = steeringSensitivity;
if (right) steerTarget = -steeringSensitivity;

steering += (steerTarget - steering) * 0.16;

// TURNING
if (Math.abs(speed) > 0.01) {
const reverseFactor = speed < 0 ? -1 : 1;
heading += steering * Math.abs(speed) * 0.058 * reverseFactor;
}

car.rotation.y = heading + Math.PI;
car.rotation.z = -steering * Math.abs(speed) * 0.035;

// NEXT POSITION
const nextX =
car.position.x + Math.sin(heading) * speed;

const nextZ =
car.position.z + Math.cos(heading) * speed;

if (!checkCollision(nextX, nextZ)) {

car.position.x = nextX;
car.position.z = nextZ;

if (Math.abs(speed) > 0.02) {
fuel = Math.max(0, fuel - (nitro ? 0.006 : 0.0012));
}

} else {

speed *= -0.15;
if (Math.abs(speed) < 0.03) speed = 0;
}

// WHEEL ROTATION & FRONT STEER ANGLE
for (let i = 0; i < wheels.length; i++) {
const wheel = wheels[i];
wheel.rotation.x += speed * 0.16;
if (i < 2) {
wheel.rotation.y = steering * 0.45;
}
}

// BRAKE LIGHTS
const braking = backward || speed < 0;

for (const light of brakeLightMeshes) {

light.material.color.set(
braking ? 0xff7777 : 0xff1111
);
}

updateDashboard(nitro);
}

// =====================================================
// CAMERA MODES
// =====================================================

let cameraMode = 0;

function updateCamera() {

const distance = cameraMode === 0 ? 13 : 7;
const height = cameraMode === 0 ? 6 : 3;

const targetX =
car.position.x - Math.sin(heading) * distance;

const targetZ =
car.position.z - Math.cos(heading) * distance;

camera.position.lerp(
new THREE.Vector3(
targetX,
car.position.y + height,
targetZ
),
0.08
);

camera.lookAt(
car.position.x,
car.position.y + 1.5,
car.position.z
);
}

// =====================================================
// NIGHT MODE
// =====================================================

let isNight = false;

function toggleNightMode() {

isNight = !isNight;

if (isNight) {

scene.background = new THREE.Color(0x050816);

scene.fog = new THREE.Fog(
0x050816,
180,
900
);

hemiLight.intensity = 0.25;
sun.intensity = 0.15;
lampBulbs.forEach(mat => mat.color.setHex(0xffe680));

} else {

scene.background = new THREE.Color(0x82b7e8);

scene.fog = new THREE.Fog(
0x82b7e8,
180,
1100
);

hemiLight.intensity = 1.5;
sun.intensity = 1.4;
lampBulbs.forEach(mat => mat.color.setHex(0xfff3c4));
}
}

// =====================================================
// MAIN MENU NIGHT MODE CONNECTION
// =====================================================

window.toggleNightMode = toggleNightMode;
// =====================================================
// GAME SETTINGS VARIABLES
// =====================================================

let graphicsQuality = "low";
let targetFPS = 60;
let soundVolume = 0.5;
let engineSoundEnabled = true;
let steeringSensitivity = 0.55;

// =====================================================
// GAME SETTINGS MENU
// =====================================================

function createGameSettings() {

const settingsPanel =
document.querySelector("#settingsPanel .panelContent");

if (!settingsPanel) {
console.warn("Settings panel not found!");
return;
}

// PREVENT DUPLICATE SETTINGS
if (document.getElementById("advancedGameSettings")) {
return;
}

const settingsBox = document.createElement("div");

settingsBox.id = "advancedGameSettings";

settingsBox.innerHTML = `

<style>
#advancedGameSettings {
width: 100%;
color: white;
font-family: Arial, sans-serif;
}

#advancedGameSettings .settingItem {
margin: 12px 0;
padding: 10px;
background: rgba(255,255,255,0.08);
border-radius: 8px;
}

#advancedGameSettings label {
display: block;
margin-bottom: 7px;
font-size: 14px;
}

#advancedGameSettings select,
#advancedGameSettings input {
width: 100%;
cursor: pointer;
}

#advancedGameSettings select {
padding: 9px;
border: none;
border-radius: 6px;
background: #202b3d;
color: white;
}

#advancedGameSettings input[type="range"] {
accent-color: #0875e8;
}

#advancedGameSettings input[type="checkbox"] {
width: 20px;
height: 20px;
accent-color: #0875e8;
}

#advancedGameSettings h3 {
margin: 15px 0;
color: #38aaff;
}
</style>

<h3>GAME SETTINGS</h3>

<div class="settingItem">
<label>Graphics Quality</label>

<select id="graphicsSelect">
<option value="low">Low</option>
<option value="medium">Medium</option>
<option value="high">High</option>
</select>
</div>

<div class="settingItem">
<label>FPS Limit</label>

<select id="fpsSelect">
<option value="30">30 FPS</option>
<option value="60">60 FPS</option>
</select>
</div>

<div class="settingItem">
<label>
Sound Volume:
<span id="volumeValue">50%</span>
</label>

<input
type="range"
id="volumeSlider"
min="0"
max="100"
value="50"
>
</div>

<div class="settingItem">
<label>
Engine Sound
<input
type="checkbox"
id="engineSoundToggle"
checked
>
</label>
</div>

<div class="settingItem">
<label>Camera Mode</label>

<select id="cameraSelect">
<option value="0">Follow Camera</option>
<option value="1">Close Camera</option>
</select>
</div>

<div class="settingItem">
<label>
Steering Sensitivity:
<span id="steeringValue">5</span>
</label>

<input
type="range"
id="steeringSlider"
min="1"
max="10"
value="5"
>
</div>

<div class="settingItem">
<label>Mobile Button Size</label>

<select id="buttonSizeSelect">
<option value="65px">Small</option>
<option value="80px" selected>Medium</option>
<option value="100px">Large</option>
</select>
</div>

<div class="settingItem">
<label>
Fullscreen
<input
type="checkbox"
id="fullscreenToggle"
>
</label>
</div>

<div class="settingItem">
<button
id="settingsHeadlightButton"
style="
width:100%;
padding:12px;
border:0;
border-radius:6px;
background:#0875e8;
color:white;
cursor:pointer;
"
>
Toggle Headlights
</button>
</div>
`;

settingsPanel.prepend(settingsBox);

// =====================================================
// SETTINGS BACK BUTTON
// =====================================================

const backButton = document.createElement("button");

backButton.id = "settingsBackButton";
backButton.textContent = "← BACK";

backButton.style.cssText = `
display: block;
width: 100%;
padding: 14px;
margin-bottom: 15px;
background: #0875e8;
color: white;
border: none;
border-radius: 8px;
font-size: 17px;
font-weight: bold;
cursor: pointer;
`;

settingsPanel.prepend(backButton);

backButton.addEventListener("click", function() {

document.getElementById("settingsPanel").style.display = "none";

const pausePanel = document.getElementById("pausePanel");

if (pausePanel) {
pausePanel.style.display = "block";
}
});

// GRAPHICS QUALITY
const graphicsSelect =
document.getElementById("graphicsSelect");

graphicsSelect.addEventListener("change", function() {

graphicsQuality = this.value;

let pixelRatio = 1;

if (graphicsQuality === "medium") {
pixelRatio = 1.25;
}

if (graphicsQuality === "high") {
pixelRatio = 1.5;
}

renderer.setPixelRatio(
Math.min(window.devicePixelRatio, pixelRatio)
);

renderer.setSize(
window.innerWidth,
window.innerHeight
);
});

// FPS LIMIT
const fpsSelect =
document.getElementById("fpsSelect");

fpsSelect.addEventListener("change", function() {

targetFPS = Number(this.value);

lastFrameTime = 0;
});

// SOUND VOLUME
const volumeSlider =
document.getElementById("volumeSlider");

const volumeValue =
document.getElementById("volumeValue");

volumeSlider.addEventListener("input", function() {

soundVolume = Number(this.value) / 100;

volumeValue.textContent = this.value + "%";

if (engineGain) {
engineGain.gain.value =
engineSoundEnabled
? 0.018 * soundVolume
: 0;
}

if (hornGain) {
hornGain.gain.value =
engineSoundEnabled
? 0.06 * soundVolume
: 0;
}
});

// ENGINE SOUND ON / OFF
const engineToggle =
document.getElementById("engineSoundToggle");

engineToggle.addEventListener("change", function() {

engineSoundEnabled = this.checked;

if (engineGain) {
engineGain.gain.value =
engineSoundEnabled
? 0.018 * soundVolume
: 0;
}

if (hornGain) {
hornGain.gain.value =
engineSoundEnabled
? 0.06 * soundVolume
: 0;
}
});

// CAMERA MODE
const cameraSelect =
document.getElementById("cameraSelect");

cameraSelect.addEventListener("change", function() {

cameraMode = Number(this.value);
});

// STEERING SENSITIVITY
const steeringSlider =
document.getElementById("steeringSlider");

const steeringValue =
document.getElementById("steeringValue");

steeringSlider.addEventListener("input", function() {

steeringSensitivity =
Number(this.value) / 10;

steeringValue.textContent = this.value;
});

// MOBILE BUTTON SIZE
const buttonSizeSelect =
document.getElementById("buttonSizeSelect");

buttonSizeSelect.addEventListener("change", function() {

const buttons =
document.querySelectorAll(".mobileButton");

buttons.forEach(button => {

button.style.width = this.value;
button.style.height = this.value;

});
});

// FULLSCREEN
const fullscreenToggle =
document.getElementById("fullscreenToggle");

fullscreenToggle.addEventListener("change", async function() {

try {

if (this.checked) {

if (document.documentElement.requestFullscreen) {
await document.documentElement.requestFullscreen();
}

} else {

if (document.fullscreenElement) {
await document.exitFullscreen();
}
}

} catch (error) {

console.log("Fullscreen not supported:", error);

this.checked = !!document.fullscreenElement;
}
});

// HEADLIGHT BUTTON
document.getElementById("settingsHeadlightButton")
.addEventListener("click", toggleHeadlights);
}

// =====================================================
// ENGINE SOUND AND HORN
// =====================================================

let audioContext = null;
let engineOscillator = null;
let engineGain = null;

let hornOscillator = null;
let hornGain = null;

function startEngineSound() {

if (!engineSoundEnabled) return;

if (audioContext) {

if (audioContext.state === "suspended") {
audioContext.resume();
}

return;
}

audioContext = new (
window.AudioContext ||
window.webkitAudioContext
)();

engineOscillator =
audioContext.createOscillator();

engineGain =
audioContext.createGain();

engineOscillator.type = "sawtooth";

engineOscillator.frequency.value = 65;

engineGain.gain.value = 0.018 * soundVolume;

engineOscillator.connect(engineGain);

engineGain.connect(
audioContext.destination
);

engineOscillator.start();
}

function updateEngineSound() {

if (!audioContext || !engineOscillator) {
return;
}

if (!engineSoundEnabled) return;

const frequency =
65 + Math.abs(speed) * 115;

engineOscillator.frequency.setTargetAtTime(
frequency,
audioContext.currentTime,
0.08
);
}

function playHorn() {

if (!engineSoundEnabled) return;

startEngineSound();

if (!audioContext || hornOscillator) return;

hornOscillator =
audioContext.createOscillator();

hornGain =
audioContext.createGain();

hornOscillator.type = "square";

hornOscillator.frequency.value = 440;

hornGain.gain.value = 0.06 * soundVolume;

hornOscillator.connect(hornGain);

hornGain.connect(
audioContext.destination
);

hornOscillator.start();
}

function stopHorn() {

if (!hornOscillator) return;

hornOscillator.stop();

hornOscillator.disconnect();
hornGain.disconnect();

hornOscillator = null;
hornGain = null;
}

// =====================================================
// KEYBOARD CONTROLS
// =====================================================

window.addEventListener("keydown", function(event) {

const key = event.key.toLowerCase();

keys[key] = true;

if (
key.startsWith("arrow") ||
key === " "
) {
event.preventDefault();
}

if (key === "c" && !event.repeat) {

cameraMode =
(cameraMode + 1) % 2;
}

if (key === "n" && !event.repeat) {
toggleNightMode();
}

if (key === "l" && !event.repeat) {
toggleHeadlights();
}

if (
key === "w" ||
key === "arrowup" ||
key === "shift"
) {
startEngineSound();
}
});

window.addEventListener("keyup", function(event) {

keys[event.key.toLowerCase()] = false;
});

// =====================================================
// MOBILE CONTROLS
// =====================================================

function connectButton(id, key) {

const button =
document.getElementById(id);

if (!button) return;

button.addEventListener(
"pointerdown",
function(event) {

event.preventDefault();

keys[key] = true;

startEngineSound();

button.setPointerCapture?.(
event.pointerId
);
}
);

function release(event) {

if (event) {
event.preventDefault();
}

keys[key] = false;
}

button.addEventListener("pointerup", release);

button.addEventListener(
"pointercancel",
release
);

button.addEventListener(
"lostpointercapture",
release
);
}

connectButton("gasButton", "w");
connectButton("brakeButton", "s");
connectButton("leftButton", "a");
connectButton("rightButton", "d");
connectButton("nitroButton", "shift");

// CAMERA BUTTON
const cameraButton =
document.getElementById("cameraButton");

if (cameraButton) {

cameraButton.addEventListener(
"click",
function() {

cameraMode =
(cameraMode + 1) % 2;
}
);
}

// NIGHT BUTTON
const nightButton =
document.getElementById("nightButton");

if (nightButton) {

nightButton.addEventListener(
"click",
toggleNightMode
);
}

// HEADLIGHT BUTTON
const headlightButton =
document.getElementById("headlightButton");

if (headlightButton) {

headlightButton.addEventListener(
"click",
toggleHeadlights
);
}

// HORN BUTTON
const hornButton =
document.getElementById("horn");

if (hornButton) {

hornButton.addEventListener(
"pointerdown",
function(event) {

event.preventDefault();

playHorn();
}
);

hornButton.addEventListener(
"pointerup",
stopHorn
);

hornButton.addEventListener(
"pointerleave",
stopHorn
);

hornButton.addEventListener(
"pointercancel",
stopHorn
);
}

// =====================================================
// RESIZE
// =====================================================

window.addEventListener("resize", function() {

camera.aspect =
window.innerWidth / window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight
);
});

// =====================================================
// MISSIONS SYSTEM (LARGE HALF-RING CHECKPOINT + CAR TOP POINTER)
// =====================================================

const missionsList = [
{
id: "city_sprint",
title: "🏁 CITY SPRINT",
timeLimit: 120,
rewardCoins: 1500,
checkpoints: [
{ x: 0, z: -120 },
{ x: 300, z: -120 },
{ x: 300, z: 220 },
{ x: 0, z: 220 }
]
},
{
id: "checkpoint_rush",
title: "⚡ CHECKPOINT RUSH",
timeLimit: 90,
rewardCoins: 2500,
checkpoints: [
{ x: -300, z: 0 },
{ x: -300, z: -300 },
{ x: 0, z: -300 },
{ x: 0, z: 0 }
]
},
{
id: "grand_loop",
title: "🏆 GRAND CITY LOOP",
timeLimit: 150,
rewardCoins: 4000,
checkpoints: [
{ x: 300, z: 300 },
{ x: 600, z: 300 },
{ x: 600, z: -300 },
{ x: 300, z: -300 }
]
}
];

let currentMissionIndex = 0;
let missionActive = false;
let missionTimeLeft = 120;
let currentCheckpointIndex = 0;
let missionPoints = 0;
let checkpointMarker = null;
let checkpointArrow = null;
let carDirectionArrow = null;
let missionInterval = null;
let nextMissionTimeout = null;

function createCarDirectionArrow() {
if (carDirectionArrow) {
scene.remove(carDirectionArrow);
}

carDirectionArrow = new THREE.Group();

const pointerMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });

const headGeo = new THREE.ConeGeometry(0.65, 1.4, 12);
const head = new THREE.Mesh(headGeo, pointerMat);
head.rotation.x = Math.PI / 2;
head.position.z = 1.2;

const tailGeo = new THREE.CylinderGeometry(0.22, 0.22, 1.5, 10);
const tail = new THREE.Mesh(tailGeo, pointerMat);
tail.rotation.x = Math.PI / 2;
tail.position.z = -0.15;

carDirectionArrow.add(head);
carDirectionArrow.add(tail);
carDirectionArrow.visible = false;
scene.add(carDirectionArrow);
}

function createCheckpointMarker() {
if (checkpointMarker) {
scene.remove(checkpointMarker);
}
if (checkpointArrow) {
scene.remove(checkpointArrow);
}

const arcGeo = new THREE.RingGeometry(
10,
15,
32,
1,
0,
Math.PI
);
const arcMat = new THREE.MeshBasicMaterial({
color: 0x00ffaa,
side: THREE.DoubleSide
});

checkpointMarker = new THREE.Mesh(arcGeo, arcMat);
checkpointMarker.rotation.x = -Math.PI / 2;
checkpointMarker.position.y = 0.2;
scene.add(checkpointMarker);

checkpointArrow = new THREE.Group();

const coneGeo = new THREE.ConeGeometry(2.6, 5.2, 14);
const arrowMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });
const cone = new THREE.Mesh(coneGeo, arrowMat);
cone.rotation.x = Math.PI;
cone.position.y = 9.5;

const shaftGeo = new THREE.CylinderGeometry(0.75, 0.75, 5.5, 12);
const shaft = new THREE.Mesh(shaftGeo, arrowMat);
shaft.position.y = 14.5;

checkpointArrow.add(cone);
checkpointArrow.add(shaft);
scene.add(checkpointArrow);
}

function positionCheckpointMarker() {
const mission = missionsList[currentMissionIndex];
const cp = mission.checkpoints[currentCheckpointIndex];

if (!checkpointMarker || !checkpointArrow) {
createCheckpointMarker();
}
if (!carDirectionArrow) {
createCarDirectionArrow();
}

checkpointMarker.visible = missionActive;
checkpointArrow.visible = missionActive;
carDirectionArrow.visible = missionActive;

if (cp) {
checkpointMarker.position.set(cp.x, 0.2, cp.z);
checkpointArrow.position.set(cp.x, 0, cp.z);
}
}

function updateCheckpointVisuals() {
if (!missionActive || !checkpointArrow || !checkpointMarker) return;

const t = performance.now() * 0.005;
checkpointArrow.position.y = Math.sin(t) * 1.1;
checkpointArrow.rotation.y = t * 0.6;
checkpointMarker.rotation.z = Math.sin(t * 0.4) * 0.35;

const mission = missionsList[currentMissionIndex];
const cp = mission.checkpoints[currentCheckpointIndex];
if (cp && carDirectionArrow) {
carDirectionArrow.visible = true;
carDirectionArrow.position.set(
car.position.x,
car.position.y + 3.2 + Math.sin(t * 1.4) * 0.2,
car.position.z
);
carDirectionArrow.lookAt(cp.x, carDirectionArrow.position.y, cp.z);
}
}

function updateMissionHUD(statusText) {
const panel = document.getElementById("missionPanel");
if (!panel) return;

const mission = missionsList[currentMissionIndex];
const titleEl = panel.querySelector("h2");
const timerEl = document.getElementById("missionTimer");
const cpEl = document.getElementById("missionCheckpoint");
const ptsEl = document.getElementById("missionPoints");
const statusEl = document.getElementById("missionStatus");

panel.style.display = "block";
if (titleEl) titleEl.textContent = mission.title;
if (timerEl) timerEl.textContent = `${missionTimeLeft}s`;
if (cpEl) cpEl.textContent = `${Math.min(currentCheckpointIndex + 1, mission.checkpoints.length)} / ${mission.checkpoints.length}`;
if (ptsEl) ptsEl.textContent = String(missionPoints);
if (statusEl && statusText) statusEl.textContent = statusText;
}

function stopMission() {
missionActive = false;

if (missionInterval) {
clearInterval(missionInterval);
missionInterval = null;
}

if (nextMissionTimeout) {
clearTimeout(nextMissionTimeout);
nextMissionTimeout = null;
}

if (checkpointMarker) checkpointMarker.visible = false;
if (checkpointArrow) checkpointArrow.visible = false;
if (carDirectionArrow) carDirectionArrow.visible = false;

const panel = document.getElementById("missionPanel");
if (panel) {
panel.style.display = "none";
}
}

function startMission(index = 0) {
stopMission();

currentMissionIndex = index % missionsList.length;
const mission = missionsList[currentMissionIndex];

missionActive = true;
missionTimeLeft = mission.timeLimit;
currentCheckpointIndex = 0;
missionPoints = 0;

positionCheckpointMarker();
updateMissionHUD("RACE STARTED!");

missionInterval = setInterval(() => {
if (!missionActive) return;

missionTimeLeft -= 1;
updateMissionHUD();

if (missionTimeLeft <= 0) {
missionActive = false;
clearInterval(missionInterval);
missionInterval = null;
if (checkpointMarker) checkpointMarker.visible = false;
if (checkpointArrow) checkpointArrow.visible = false;
if (carDirectionArrow) carDirectionArrow.visible = false;
updateMissionHUD("TIME UP! TRY AGAIN");
}
}, 1000);
}

function startCitySprint() {
startMission(0);
}

function nextMission() {
const nextIndex = (currentMissionIndex + 1) % missionsList.length;
startMission(nextIndex);
}

function updateMissionProgress() {
if (!missionActive) return;

const mission = missionsList[currentMissionIndex];
const cp = mission.checkpoints[currentCheckpointIndex];
if (!cp) return;

const dist = Math.hypot(car.position.x - cp.x, car.position.z - cp.z);
if (dist < 18) {
missionPoints += 250;
currentCheckpointIndex += 1;

if (currentCheckpointIndex >= mission.checkpoints.length) {
missionActive = false;
clearInterval(missionInterval);
missionInterval = null;
if (checkpointMarker) checkpointMarker.visible = false;
if (checkpointArrow) checkpointArrow.visible = false;
if (carDirectionArrow) carDirectionArrow.visible = false;

playerCoins += mission.rewardCoins;
savePlayerCoins();

updateMissionHUD(`COMPLETED! +🪙 ${mission.rewardCoins}`);

nextMissionTimeout = setTimeout(() => {
nextMission();
}, 2500);
} else {
positionCheckpointMarker();
updateMissionHUD("CHECKPOINT REACHED! +250");
}
}
}

window.startCitySprint = startCitySprint;
window.startMission = startMission;
window.nextMission = nextMission;
window.stopMission = stopMission;

// =====================================================
// FPS SYSTEM & MAIN LOOP
// =====================================================

let lastFrameTime = 0;

function animate(now = 0) {
requestAnimationFrame(animate);

const frameInterval = 1000 / (targetFPS || 60);
if (now - lastFrameTime < frameInterval) {
return;
}
lastFrameTime = now;

updateCar();
updateCamera();
updatePedestrians();
updateTrafficLights();
updateTraffic();
updateMissionProgress();
updateCheckpointVisuals();
updateEngineSound();

renderer.render(scene, camera);
}

createGameSettings();
animate();