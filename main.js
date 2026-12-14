// main.js：建立 40×40 的 3D 小鎮、主角移動、滑鼠觀景與碰撞。
import * as THREE from "three";
import { openArcade } from "./arcade.js";

// 建立 3D 場景，並使用藍天作為背景。
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// 建立斜上方觀看的透視相機。
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// 初始相機先放在斜上方，之後由滑鼠觀景程式控制。
camera.position.set(28, 28, 28);
camera.lookAt(0, 0, 0);

// 建立 WebGL 繪圖器，並讓畫面填滿視窗。
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

// 加入環境光，讓所有物體都有基本亮度。
const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
scene.add(ambientLight);

// 加入太陽光，並設定它可以產生陰影。
const sunLight = new THREE.DirectionalLight(0xffe6b3, 2.4);
sunLight.position.set(18, 30, 18);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.left = -30;
sunLight.shadow.camera.right = 30;
sunLight.shadow.camera.top = 30;
sunLight.shadow.camera.bottom = -30;
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 90;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.camera.updateProjectionMatrix();
scene.add(sunLight);

// 建立 40×40 的草地，並讓草地接收影子。
const grass = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({
    color: 0x64b84a,
    roughness: 1
  })
);
grass.rotation.x = -Math.PI / 2;
grass.receiveShadow = true;
scene.add(grass);

// 建立十字路口共用的灰色道路材質。
const roadMaterial = new THREE.MeshStandardMaterial({
  color: 0x777777,
  roughness: 0.9
});

// 建立橫向道路，長度為 40。
const horizontalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(40, 0.12, 8),
  roadMaterial
);
horizontalRoad.position.y = 0.06;
horizontalRoad.receiveShadow = true;
scene.add(horizontalRoad);

// 建立縱向道路，長度為 40。
const verticalRoad = new THREE.Mesh(
  new THREE.BoxGeometry(8, 0.12, 40),
  roadMaterial
);
verticalRoad.position.y = 0.06;
verticalRoad.receiveShadow = true;
scene.add(verticalRoad);

// 記錄房子與電玩店的碰撞範圍。
const collisionBoxes = [];

// 把一個物體的碰撞範圍加入清單。
function addCollisionBox(x, z, width, depth) {
  collisionBoxes.push({ x, z, width, depth });
}

// 建立一般房子：方塊房身加四面 Cone 屋頂。
function createHouse(x, z, color) {
  // 用 Group 把房身與屋頂組合成一棟房子。
  const house = new THREE.Group();

  // 房身使用 BoxGeometry。
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(5, 3.5, 5),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.8
    })
  );
  body.position.y = 1.75;
  body.castShadow = true;
  body.receiveShadow = true;
  house.add(body);

  // 屋頂使用四面 ConeGeometry。
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.6, 2.5, 4),
    new THREE.MeshStandardMaterial({
      color: 0x5b4033,
      roughness: 0.9
    })
  );
  roof.position.y = 4.25;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  roof.receiveShadow = true;
  house.add(roof);

  // 設定房子位置，並記錄碰撞範圍。
  house.position.set(x, 0, z);
  scene.add(house);
  addCollisionBox(x, z, 5.6, 5.6);
}

// 建立四棟顏色不同的一般房子。
createHouse(-11, -11, 0xe85d75);
createHouse(11, -11, 0x4a90e2);
createHouse(-11, 11, 0xf2c94c);
createHouse(11, 11, 0x55c58a);

// 建立電玩店的 Group，讓店身、門與招牌一起移動。
const arcadeShop = new THREE.Group();

// 建立比較大的深紫色店身。
const arcadeBody = new THREE.Mesh(
  new THREE.BoxGeometry(7.2, 5.2, 6.4),
  new THREE.MeshStandardMaterial({
    color: 0x4b1c72,
    roughness: 0.72
  })
);
arcadeBody.position.y = 2.6;
arcadeBody.castShadow = true;
arcadeBody.receiveShadow = true;
arcadeShop.add(arcadeBody);

// 建立深紫色四面屋頂。
const arcadeRoof = new THREE.Mesh(
  new THREE.ConeGeometry(5, 2.2, 4),
  new THREE.MeshStandardMaterial({
    color: 0x2d123f,
    roughness: 0.8
  })
);
arcadeRoof.position.y = 6.3;
arcadeRoof.rotation.y = Math.PI / 4;
arcadeRoof.castShadow = true;
arcadeRoof.receiveShadow = true;
arcadeShop.add(arcadeRoof);

// 建立門框，讓門更容易看見。
const doorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 3.7, 0.22),
  new THREE.MeshStandardMaterial({
    color: 0x24112f,
    roughness: 0.7
  })
);
doorFrame.position.set(0, 1.85, 3.27);
doorFrame.castShadow = true;
arcadeShop.add(doorFrame);

// 建立發光藍色門。
const arcadeDoor = new THREE.Mesh(
  new THREE.BoxGeometry(1.7, 3.1, 0.24),
  new THREE.MeshStandardMaterial({
    color: 0x10d7ff,
    emissive: 0x075c77,
    emissiveIntensity: 0.45,
    roughness: 0.5
  })
);
arcadeDoor.position.set(0, 1.65, 3.41);
arcadeDoor.castShadow = true;
arcadeShop.add(arcadeDoor);

// 建立黃色門把。
const doorHandle = new THREE.Mesh(
  new THREE.SphereGeometry(0.12, 16, 12),
  new THREE.MeshStandardMaterial({
    color: 0xffe45e,
    emissive: 0x806500,
    emissiveIntensity: 0.4
  })
);
doorHandle.position.set(0.55, 1.65, 3.56);
doorHandle.castShadow = true;
arcadeShop.add(doorHandle);

// 建立 CanvasTexture，畫出黑底與粉紅霓虹文字。
function createSignTexture() {
  // 建立 1024×256 的畫布。
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");

  // 塗上黑色背景，並畫出粉紅色邊框。
  context.fillStyle = "#08030c";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#ff2bd6";
  context.lineWidth = 12;
  context.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  // 設定霓虹粉紅文字與發光效果。
  context.fillStyle = "#ff2bd6";
  context.shadowColor = "#ff2bd6";
  context.shadowBlur = 28;
  context.font = "bold 82px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";

  // 在畫布中央寫下招牌文字。
  context.fillText("GAME 電玩店", canvas.width / 2, canvas.height / 2);

  // 將畫布轉成 three.js 的 CanvasTexture。
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

// 建立招牌平面，並貼上 CanvasTexture。
const arcadeSign = new THREE.Mesh(
  new THREE.PlaneGeometry(5.6, 1.7),
  new THREE.MeshBasicMaterial({
    map: createSignTexture(),
    toneMapped: false
  })
);
arcadeSign.position.set(0, 6.85, 3.83);
arcadeShop.add(arcadeSign);

// 將電玩店放在十字路口旁。
arcadeShop.position.set(7, 0, -7);
scene.add(arcadeShop);
addCollisionBox(7, -7, 7.8, 7);

// 建立樹木：圓柱樹幹與球形樹冠組合而成。
function createTree(x, z, scale = 1) {
  // 用 Group 組合樹幹與樹冠。
  const tree = new THREE.Group();

  // 建立圓柱形樹幹。
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.58, 2.4, 12),
    new THREE.MeshStandardMaterial({
      color: 0x704227,
      roughness: 1
    })
  );
  trunk.position.y = 1.2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // 建立球形樹冠。
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 18, 14),
    new THREE.MeshStandardMaterial({
      color: 0x2f8f3a,
      roughness: 1
    })
  );
  crown.position.y = 3.25;
  crown.castShadow = true;
  crown.receiveShadow = true;
  tree.add(crown);

  // 設定樹的大小與位置。
  tree.scale.setScalar(scale);
  tree.position.set(x, 0, z);
  scene.add(tree);
}

// 放置 8 棵樹，並避開十字路口。
createTree(-15, -7, 1);
createTree(-15, 7, 0.9);
createTree(15, -7, 1.1);
createTree(15, 7, 1);
createTree(-7, 15, 0.95);
createTree(7, 15, 1.1);
createTree(-7, -15, 1);
createTree(7, -15, 0.9);

// 建立主角的 Group。
const character = new THREE.Group();

// 建立主角共用的身體材質。
const characterBodyMaterial = new THREE.MeshStandardMaterial({
  color: 0xffcc33,
  roughness: 0.75
});

// 建立主角身體。
const characterBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.9, 1.2, 0.55),
  characterBodyMaterial
);
characterBody.position.y = 1.45;
characterBody.castShadow = true;
character.add(characterBody);

// 建立主角頭部。
const characterHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.42, 18, 14),
  new THREE.MeshStandardMaterial({
    color: 0xffd6a5,
    roughness: 0.8
  })
);
characterHead.position.y = 2.55;
characterHead.castShadow = true;
character.add(characterHead);

// 建立帽沿，讓角色可以清楚看到戴著帽子。
const hatBrim = new THREE.Mesh(
  new THREE.CylinderGeometry(0.55, 0.55, 0.09, 24),
  new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.75
  })
);
hatBrim.position.y = 2.88;
hatBrim.castShadow = true;
character.add(hatBrim);

// 建立帽頂，與帽沿組合成一頂藍色帽子。
const hatCrown = new THREE.Mesh(
  new THREE.CylinderGeometry(0.34, 0.42, 0.34, 24),
  new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.75
  })
);
hatCrown.position.y = 3.08;
hatCrown.castShadow = true;
character.add(hatCrown);

// 建立兩顆眼白，讓角色的臉更像人。
const eyeWhiteMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.5
});
const eyePupilMaterial = new THREE.MeshStandardMaterial({
  color: 0x111111,
  roughness: 0.4
});

function createEye(x) {
  // 每一顆眼睛由白色眼球與黑色瞳孔組成。
  const eye = new THREE.Group();
  eye.position.set(x, 2.64, 0.37);

  const eyeWhite = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 16, 12),
    eyeWhiteMaterial
  );
  eyeWhite.scale.set(1, 1.25, 0.45);
  eye.add(eyeWhite);

  const pupil = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 14, 10),
    eyePupilMaterial
  );
  pupil.position.z = 0.055;
  eye.add(pupil);

  character.add(eye);
}

createEye(-0.14);
createEye(0.14);

// 建立鼻子與嘴巴，讓角色五官更完整。
const nose = new THREE.Mesh(
  new THREE.SphereGeometry(0.07, 12, 10),
  new THREE.MeshStandardMaterial({
    color: 0xe8a77b,
    roughness: 0.8
  })
);
nose.position.set(0, 2.49, 0.43);
nose.scale.set(0.7, 1, 0.8);
nose.castShadow = true;
character.add(nose);

const mouth = new THREE.Mesh(
  new THREE.BoxGeometry(0.22, 0.035, 0.035),
  new THREE.MeshStandardMaterial({
    color: 0x8a3b36,
    roughness: 0.8
  })
);
mouth.position.set(0, 2.34, 0.43);
mouth.castShadow = true;
character.add(mouth);

// 建立四肢樞紐，讓手腳可以擺動。
function createLimb(parent, x, y, length, radius) {
  // 樞紐放在肩膀或髖部位置。
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);

  // 圓柱形四肢向下延伸。
  const limb = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 10),
    characterBodyMaterial
  );
  limb.position.y = -length / 2;
  limb.castShadow = true;
  pivot.add(limb);
  parent.add(pivot);
  return pivot;
}

// 建立左右手臂與左右腿。
const leftArm = createLimb(character, -0.55, 1.95, 1.05, 0.11);
const rightArm = createLimb(character, 0.55, 1.95, 1.05, 0.11);
const leftLeg = createLimb(character, -0.28, 0.9, 0.95, 0.14);
const rightLeg = createLimb(character, 0.28, 0.9, 0.95, 0.14);

// 設定主角初始位置。
character.position.set(0, 0, 0);
scene.add(character);

// 設定主角的碰撞半徑。
const characterRadius = 0.55;

// 判斷下一個位置是否撞到房子或草地邊界。
function isBlocked(x, z) {
  // 草地邊界是 ±20，主角中心不能超出。
  if (
    Math.abs(x) > 20 - characterRadius ||
    Math.abs(z) > 20 - characterRadius
  ) {
    return true;
  }

  // 檢查每個房子與電玩店的碰撞框。
  for (const box of collisionBoxes) {
    const isInsideX =
      x + characterRadius > box.x - box.width / 2 &&
      x - characterRadius < box.x + box.width / 2;
    const isInsideZ =
      z + characterRadius > box.z - box.depth / 2 &&
      z - characterRadius < box.z + box.depth / 2;

    if (isInsideX && isInsideZ) {
      return true;
    }
  }

  return false;
}

// 記錄目前按住的方向鍵與 WASD。
const pressedKeys = new Set();

// 按下方向鍵或 WASD 時，記錄按鍵並避免畫面捲動。
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  // 當角色靠近電玩店門口時，按 E 開啟測驗機。
  if (key === "e") {
    // 電玩店門口在世界座標 (7, -3.59)。
    const distanceToDoor = Math.hypot(
      character.position.x - 7,
      character.position.z + 3.59
    );

    // 角色距離門口 2 個單位內才可以進店。
    if (distanceToDoor < 2) {
      openArcade(() => {
        console.log("已離開電玩測驗機");
      });
    }
    return;
  }

  // 保留原本按 T 打開測驗機的功能。
  if (key === "t") {
    openArcade(() => {
      console.log("已離開測驗機");
    });
    return;
  }

  // 支援方向鍵與 WASD。
  if (
    key === "arrowup" ||
    key === "arrowdown" ||
    key === "arrowleft" ||
    key === "arrowright" ||
    key === "w" ||
    key === "a" ||
    key === "s" ||
    key === "d"
  ) {
    pressedKeys.add(key);
    event.preventDefault();
  }
});

// 放開按鍵時，停止對應方向的移動。
window.addEventListener("keyup", (event) => {
  pressedKeys.delete(event.key.toLowerCase());
});

// 視窗失去焦點時，清除所有按鍵。
window.addEventListener("blur", () => {
  pressedKeys.clear();
});

// 記錄走路動畫時間與滑鼠移動狀態。
let walkTime = 0;
let mouseTargetActive = false;

// 建立滑鼠射線與地面目標，讓滑鼠位置可以變成 3D 座標。
const mouseRaycaster = new THREE.Raycaster();
const mouseNdc = new THREE.Vector2();
const mouseTarget = new THREE.Vector3();

// 嘗試移動主角，並在碰撞時保持原位置。
function tryMoveCharacter(moveX, moveZ, distance) {
  // 分別檢查 X 與 Z，讓主角撞牆時仍可沿牆滑動。
  const nextX = character.position.x + moveX * distance;
  if (!isBlocked(nextX, character.position.z)) {
    character.position.x = nextX;
  }

  const nextZ = character.position.z + moveZ * distance;
  if (!isBlocked(character.position.x, nextZ)) {
    character.position.z = nextZ;
  }
}

// 移動主角，並回傳是否正在走路。
function moveCharacter(delta) {
  // 依照按住的按鍵計算前後與左右的輸入。
  let forwardInput = 0;
  let rightInput = 0;

  if (
    pressedKeys.has("arrowup") ||
    pressedKeys.has("w")
  ) {
    forwardInput += 1;
  }

  if (
    pressedKeys.has("arrowdown") ||
    pressedKeys.has("s")
  ) {
    forwardInput -= 1;
  }

  if (
    pressedKeys.has("arrowleft") ||
    pressedKeys.has("a")
  ) {
    rightInput -= 1;
  }

  if (
    pressedKeys.has("arrowright") ||
    pressedKeys.has("d")
  ) {
    rightInput += 1;
  }

  // 沒有按鍵時，主角不移動。
  if (forwardInput === 0 && rightInput === 0) {
    return false;
  }

  // 取得攝影機指向角色的水平前進方向。
  const cameraForward = cameraTarget.clone().sub(camera.position);
  cameraForward.y = 0;
  cameraForward.normalize();

  // 取得攝影機右方，讓 A／D 真的代表畫面左／右。
  const cameraRight = new THREE.Vector3()
    .crossVectors(cameraForward, new THREE.Vector3(0, 1, 0))
    .normalize();

  // 結合前後與左右輸入，得到世界座標的移動方向。
  let moveX =
    cameraForward.x * forwardInput +
    cameraRight.x * rightInput;
  let moveZ =
    cameraForward.z * forwardInput +
    cameraRight.z * rightInput;

  // 對角線移動也要保持相同速度。
  const length = Math.hypot(moveX, moveZ);
  moveX /= length;
  moveZ /= length;

  // 角色轉向移動方向，讓臉與前進方向一致。
  character.rotation.y = Math.atan2(moveX, moveZ);

  // 攝影機先設定目標角度，實際角度會在下一幀慢慢轉過去。
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );

  // 每秒移動 12 個單位。
  const distance = 12 * delta;

  // 呼叫共用移動函式，讓鍵盤與滑鼠使用相同碰撞規則。
  tryMoveCharacter(moveX, moveZ, distance);

  return true;
}

// 把滑鼠位置射到草地上，取得角色要走向的地面座標。
function updateMouseTarget(event) {
  // 依畫布實際大小，把滑鼠位置轉成 NDC座標。
  const rect = renderer.domElement.getBoundingClientRect();
  mouseNdc.x =
    ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouseNdc.y =
    -((event.clientY - rect.top) / rect.height) * 2 + 1;

  // 從攝影機射出一條射線，並只檢查草地。
  mouseRaycaster.setFromCamera(mouseNdc, camera);
  const intersections = mouseRaycaster.intersectObject(grass, false);

  // 射線有碰到草地時，記錄目標位置並開始移動。
  if (intersections.length > 0) {
    mouseTarget.copy(intersections[0].point);
    mouseTargetActive = true;
  } else {
    mouseTargetActive = false;
  }
}

// 讓角色持續走向滑鼠目前指到的草地位置。
function moveCharacterTowardMouseTarget(delta) {
  // 沒有有效目標時，不移動角色。
  if (!mouseTargetActive) {
    return false;
  }

  // 計算角色與滑鼠目標之間的水平距離。
  const deltaX = mouseTarget.x - character.position.x;
  const deltaZ = mouseTarget.z - character.position.z;
  const distanceToTarget = Math.hypot(deltaX, deltaZ);

  // 已經靠近目標時停止，避免角色在目標點附近抖動。
  if (distanceToTarget < 0.45) {
    mouseTargetActive = false;
    return false;
  }

  // 正規化移動方向，並以每秒 8 個單位走向目標。
  const moveX = deltaX / distanceToTarget;
  const moveZ = deltaZ / distanceToTarget;
  tryMoveCharacter(moveX, moveZ, 8 * delta);

  // 角色轉向目標，攝影機保持在後方 45 度。
  character.rotation.y = Math.atan2(moveX, moveZ);
  cameraYawTarget = normalizeAngle(
    character.rotation.y + Math.PI + Math.PI / 4
  );
  cameraDistanceTarget = 18;

  return true;
}

// 讓主角的手腳擺動，並加上走路時的上下彈跳。
function animateCharacter(delta, isMoving) {
  // 走路時累加動畫時間。
  if (isMoving) {
    walkTime += delta * 10;
  }

  // 取得左右手腳的擺動角度。
  const swing = isMoving ? Math.sin(walkTime) * 0.65 : 0;
  const lerpAmount = Math.min(1, delta * 12);

  // 左右腿與左右手臂向相反方向擺動。
  leftLeg.rotation.x = THREE.MathUtils.lerp(
    leftLeg.rotation.x,
    swing,
    lerpAmount
  );
  rightLeg.rotation.x = THREE.MathUtils.lerp(
    rightLeg.rotation.x,
    -swing,
    lerpAmount
  );
  leftArm.rotation.x = THREE.MathUtils.lerp(
    leftArm.rotation.x,
    -swing,
    lerpAmount
  );
  rightArm.rotation.x = THREE.MathUtils.lerp(
    rightArm.rotation.x,
    swing,
    lerpAmount
  );

  // 走路時讓主角上下彈跳。
  character.position.y = isMoving
    ? Math.abs(Math.sin(walkTime)) * 0.08
    : 0;
}

// 記錄相機是否已跟隨主角，以及實際角度與目標角度。
let hasMoved = false;
let cameraYaw = 5 * Math.PI / 4;
let cameraYawTarget = 5 * Math.PI / 4;
let cameraPitch = Math.PI / 4;
let cameraPitchTarget = Math.PI / 4;
let cameraDistance = 48;
let cameraDistanceTarget = 48;

// 把角度轉成 0 到 2π 之間，方便攝影機持續跟隨。
function normalizeAngle(angle) {
  return (angle + Math.PI * 2) % (Math.PI * 2);
}

// 計算兩個角度間最短的轉動差，避免從 359 度突然跳到 1 度。
function shortestAngleDifference(from, to) {
  let difference = (to - from + Math.PI) % (Math.PI * 2) - Math.PI;
  if (difference < -Math.PI) {
    difference += Math.PI * 2;
  }
  return difference;
}

// 相機目前看向的目標位置。
const cameraTarget = new THREE.Vector3(0, 0, 0);
const desiredCameraTarget = new THREE.Vector3(0, 0, 0);

// 更新相機：初始看整個街區，開始走後跟著主角。
function updateCamera(delta, isMoving) {
  // 鍵盤移動時，第一次切換為跟隨模式。
  if (isMoving && !hasMoved) {
    hasMoved = true;
    cameraDistanceTarget = 18;
  }

  // 未移動時看街區中心，移動後看主角胸口。
  if (hasMoved) {
    desiredCameraTarget.set(
      character.position.x,
      character.position.y + 1.2,
      character.position.z
    );
  } else {
    desiredCameraTarget.set(0, 0, 0);
  }

  // 平滑移動相機看向的目標，避免畫面突然跳動。
  cameraTarget.lerp(
    desiredCameraTarget,
    1 - Math.exp(-delta * 4)
  );

  // 用最短角度差慢慢轉向目標，避免攝影機突然翻轉。
  cameraYaw +=
    shortestAngleDifference(cameraYaw, cameraYawTarget) *
    (1 - Math.exp(-delta * 3));

  //俯角也慢慢靠近目標，避免上下畫面突然抖動。
  cameraPitch = THREE.MathUtils.lerp(
    cameraPitch,
    cameraPitchTarget,
    1 - Math.exp(-delta * 4)
  );

  // 拉近或拉遠也使用平滑追蹤，減少縮放造成的暈眩。
  cameraDistance = THREE.MathUtils.lerp(
    cameraDistance,
    cameraDistanceTarget,
    1 - Math.exp(-delta * 5)
  );

  // 用球面座標計算相機位置，讓滑鼠旋轉與縮放都能使用。
  const desiredPosition = new THREE.Vector3(
    cameraTarget.x +
      cameraDistance * Math.sin(cameraPitch) * Math.sin(cameraYaw),
    cameraTarget.y + cameraDistance * Math.cos(cameraPitch),
    cameraTarget.z +
      cameraDistance * Math.sin(cameraPitch) * Math.cos(cameraYaw)
  );

  // 平滑移動相機，並始終看向目前目標。
  camera.position.lerp(
    desiredPosition,
    1 - Math.exp(-delta * 8)
  );
  camera.lookAt(cameraTarget);
}

// 記錄滑鼠拖曳模式與上一個位置。
let pointerMode = null;
let lastPointerX = 0;
let lastPointerY = 0;

// 按下滑鼠時，左鍵設定角色目標，右鍵拖曳旋轉攝影機。
renderer.domElement.addEventListener("pointerdown", (event) => {
  // 左鍵按下地面位置後，角色會持續走向該位置。
  if (event.button === 0) {
    updateMouseTarget(event);
    event.preventDefault();
    return;
  }

  // 只有右鍵會進入攝影機旋轉模式。
  if (event.button !== 2) {
    return;
  }

  pointerMode = "orbit";
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
  event.preventDefault();
});

// 右鍵拖曳時更新攝影機角度，移動時不會讓角色亂走。
renderer.domElement.addEventListener("pointermove", (event) => {
  // 沒有按住右鍵時，不做任何角色或攝影機動作。
  if (!pointerMode) {
    return;
  }

  const deltaX = event.clientX - lastPointerX;
  const deltaY = event.clientY - lastPointerY;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;

  // 右鍵拖曳：左右轉動攝影機，俯角限制在舒適範圍。
  cameraYawTarget = normalizeAngle(
    cameraYawTarget - deltaX * 0.008
  );
  cameraPitchTarget = THREE.MathUtils.clamp(
    cameraPitchTarget + deltaY * 0.006,
    Math.PI / 5,
    Math.PI / 3
  );

  event.preventDefault();
});

// 放開滑鼠或取消拖曳時，結束目前模式。
function endPointerDrag(event) {
  pointerMode = null;

  if (
    event &&
    renderer.domElement.hasPointerCapture(event.pointerId)
  ) {
    renderer.domElement.releasePointerCapture(event.pointerId);
  }
}
renderer.domElement.addEventListener("pointerup", endPointerDrag);
renderer.domElement.addEventListener("pointercancel", endPointerDrag);

// 禁止右鍵選單，讓右鍵拖曳能直接旋轉攝影機。
renderer.domElement.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

// 滾輪可以拉近或拉遠攝影機。
renderer.domElement.addEventListener("wheel", (event) => {
  cameraDistanceTarget = THREE.MathUtils.clamp(
    cameraDistanceTarget + event.deltaY * 0.03,
    12,
    80
  );
  event.preventDefault();
}, { passive: false });

// 視窗大小改變時，更新相機比例與繪圖器大小。
function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", handleResize);

// 記錄上一幀時間，讓移動速度不受電腦效能影響。
let lastTime = 0;

// 持續更新主角、相機與畫面。
renderer.setAnimationLoop((time) => {
  // 換算每幀經過的秒數，並限制最大值避免跳太大。
  const delta = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  // 更新主角移動與手腳動畫。
  const keyboardMoving = moveCharacter(delta);
  const mouseTargetMoving =
    !keyboardMoving &&
    moveCharacterTowardMouseTarget(delta);
  const isMoving = keyboardMoving || mouseTargetMoving;
  animateCharacter(delta, isMoving);

  // 更新相機位置。
  updateCamera(delta, isMoving);

  // 繪製目前場景。
  renderer.render(scene, camera);
});