// -----------------------------------------------------
// index.htmlからのコメントアウトコード
// -----------------------------------------------------
//スクロール
const track = document.querySelector('.scroll-track');
track.innerHTML += track.innerHTML; // ここ大事！ループ用に複製

const item = document.querySelector('.item');
const style = getComputedStyle(item);
const itemWidth = 1030; // ← .item の幅 + margin

  console.log('itemWidth:', itemWidth);
  console.log('scrollWidth:', track.scrollWidth);
  console.log('ループリセット値:', track.scrollWidth / 2);

let offset = -240;
let stepCount = 0;
const delay = 3500;


function scrollStep() {
  offset += itemWidth;

  // scrollWidthの半分を超えたらリセット
  if (offset >= (itemWidth * (track.children.length / 2))) {
    // リセット位置の直前に移動（ジャンプ）
    track.style.transition = 'none';
    offset = -240;
    track.style.transform = `translateX(0px)`;

    // 少し遅らせて次のアイテムへ（スクロール続けて見せる！）
    setTimeout(() => {
      offset += itemWidth;
      track.style.transition = 'transform 0.5s ease';
      track.style.transform = `translateX(-${offset}px)`;

      setTimeout(scrollStep, delay + 500);
    }, 20); // ← ここ重要！ほんの少しだけ遅らせる
    return;
  }

  // 普通のスクロール
  track.style.transition = 'transform 1s ease';
  track.style.transform = `translateX(-${offset}px)`;

  setTimeout(scrollStep, delay + 500);
}

scrollStep();

// -----------------------------------------------------
// skuro-.jsからのコメントアウトコード
// -----------------------------------------------------

// ここからインベントリから消す処理
removeFromInventory(clicked.item);
//collected からも削除
let collected = JSON.parse(localStorage.getItem("collectedItems")) || [];
collected = collected.filter(i => i !== clicked.item);
localStorage.setItem("collectedItems", JSON.stringify(collected));

console.log(`✅ ${clicked.item} をインベントリと collected から削除しました！`);


// インベントリからアイテムを削除する関数
function removeFromInventory(itemName) {
  // flatten
  let flatInventory = inventory.flat();

  // itemName を削除
  flatInventory = flatInventory.filter(i => i !== itemName);

  // 空スロット補充
  const rows = inventory.length;
  const cols = inventory[0].length;
  while (flatInventory.length < rows * cols) {
    flatInventory.push("");
  }

  // 二次元に戻す
  inventory = [];
  for (let r = 0; r < rows; r++) {
    inventory.push(flatInventory.slice(r * cols, (r + 1) * cols));
  }

  // 保存＆画面更新
  localStorage.setItem("inventory", JSON.stringify(inventory));
  updateView();
}

//現在の index にある item を表示
function updateView() {
  itemDivs.forEach((div, i) => {
    div.style.display = (i === currentIndex) ? 'flex' : 'none';
  });
}

function setupNavigationByValue(value) {
  // 左右の矢印
  const sideArrows = [arrowLeft, arrowRight];

  let triggerArrow; // top か bottom を入れる

  if (value === "04") {
    triggerArrow = arrowBottom;
  } else if (value === "05") {
    triggerArrow = arrowTop;
  }
  
  // 左右を隠す
  sideArrows.forEach(a => {
    a.style.opacity = 0;
    a.style.pointerEvents = 'none';
  });

  // トリガー矢印（top/bottom）を出す
  triggerArrow.style.opacity = 1;
  triggerArrow.style.pointerEvents = 'auto';

  // クリック時の復帰処理
  triggerArrow.addEventListener('click', () => {
    sideArrows.forEach(a => {
      a.style.opacity = 1;
      a.style.pointerEvents = 'auto';

    });

    triggerArrow.style.opacity = 0;
    triggerArrow.style.pointerEvents = 'none';
  });
}

// 現在の向き（north/east/south/west）を保存
function setupNavigationByValue2(){
  const currentArea = directions[currentDirectionIndex];

  const sideArrows = [arrowLeft, arrowRight];

  // アイテムを消したい場合（非表示にする）
  itemDivs.forEach(d => d.style.display = "none");

  // 左右を隠す
  sideArrows.forEach(a => {
    a.style.opacity = 0;
    a.style.pointerEvents = 'none';
  });

  // 下矢印だけ表示（戻る用）
  arrowBottom.style.opacity = 1;
  arrowBottom.style.pointerEvents = 'auto';

  // 拡大ビュー背景セット
  gameContainer.style.backgroundImage = `url("../img/まっしろ.png")`;

  // ▼▼▼ 戻る処理 ▼▼▼
  const restore = () => {
    arrowBottom.removeEventListener("click", restore);

    // loadItemsFromRoom を呼び直すだけで元に戻る！！
    loadItemsFromRoom(currentArea);

    // 矢印を元に戻す
    sideArrows.forEach(a => {
      a.style.opacity = 1;
      a.style.pointerEvents = 'auto';
    });
    arrowBottom.style.opacity = 0;
    arrowBottom.style.pointerEvents = 'none';
  };

  arrowBottom.addEventListener("click", restore);
}

function attachItemEvents() {
  itemDivs.forEach(div => {
    
    div.addEventListener('click', () => {

      // ★ dataset からアイテム名を取得
      const itemName = div.dataset.item;

      // ★ items からデータオブジェクトを探す（items[index]を使わない！！）
      const clicked = items.find(i => i.item === itemName);
      if (!clicked) return;

      // --- itemActions の処理 ---
      const action = itemActions[clicked.item];
      if (action) action(clicked);
      
      // --- ★ここから分岐処理 ---
      
      if (clicked.branch === "01") {

        const itemp3 = new Audio("../mp3/item.mp3");
        itemp3.load();
        let added = false;

        for (let row = 0; row < inventory.length; row++) {
          for (let col = 0; col < inventory[row].length; col++) {
            if (inventory[row][col] === "") {
              
              // 画面から削除
              div.remove();
              itemp3.play();
              // インベントリ追加
              inventory[row][col] = clicked.item;
              added = true;
              console.log(`スロット[${row}][${col}] に ${clicked.item} を追加しました！`);
              // 保存
              localStorage.setItem("inventory", JSON.stringify(inventory));
              updateView();

              // 拾ったリスト更新
              let collected = JSON.parse(localStorage.getItem("collectedItems")) || [];
              collected.push(clicked.item);
              localStorage.setItem("collectedItems", JSON.stringify(collected));
              
              break;
            }
          }
          if (added) break;
        }

        if (!added) {
          console.log("⚠️ インベントリがいっぱい！");
        }
      }

      else if (clicked.branch === "02") {
        console.log(`メッセージ 表示: ${clicked.item}`);
      }
      else if (clicked.branch === "03") {
        console.log(`アイテム 使用: ${clicked.item}`);
        
      }
      else if (clicked.branch === "04") {
          if (!clicked.zoomId) {
          console.error("zoomId がないよ…(´・ω・｀)");
          return;
        }
        console.log("🔍 拡大画面へ移動：" + clicked.zoomId);

        // 背景とアイテムを全部切り替える
        loadItemsFromRoom(clicked.zoomId);

        // 拡大中は左右矢印を消す
        arrowLeft.style.display = "none";
        arrowRight.style.display = "none";

        // 下矢印（戻る）だけ出す
        arrowBottom.style.display = "block";
        
      }
    });
  });
}

//旧処理を変える
function changeRoomBranch(areaName, itemName, newBranch) {
  let room = box[areaName] || zoomBox[areaName];
  if (!room) return;

  room.items = room.items.map(el => {
    if (el.item === itemName) {
      el.branch = newBranch;
    }
    return el;
  });
}
//03アイテム処理-1
function updateImages() {

  box.north.items.forEach(el => {
    const div = document.querySelector(`.item[data-item='${el.item}']`);
    if (!div) return;

    // 使用済みなら img2 を使う！
    const played = JSON.parse(localStorage.getItem("played_sounds") || "[]");
    if (played.includes(el.item)) {
      if (el.img2) div.src = el.img2;
    } else {
      div.src = el.img;
    }
  });
}
// -----------------------------------------------------
// hone.jsからのコメントアウトコード*/
// -----------------------------------------------------

// 🎒 インベントリは二次元配列を参照して出力
current.data.forEach(el => {
    const line = document.createElement('div');
    line.textContent = el.join(' / '); // 例：["剣", "盾"] → "剣 / 盾"
    linkElem.appendChild(line);
});


//スマホの表示非表示ボタン(旧)
function Smartphone() {
  let phoneVisible = false;

  document.querySelector('.b1').addEventListener('click', () => {
  const phone = document.getElementById('smartphoneUI');
  const b1 = document.querySelector('.b1')
  b1.style.opacity = 0;
  b1.style.top = phoneVisible ? 'calc(100% - 750px)' : 'calc(100% - 70px)';
  phone.style.top = phoneVisible ? '98%' : 'calc(100% - 695px)';
  phoneVisible = !phoneVisible;

    setTimeout(() => {
    b1.style.opacity = 1;
    }, 500); // ← 500ms = 0.5秒    
  });
}

//------------ここの下はロード中…風処理--------------
window.onload = () => {
  const loader = document.getElementById('loader');
  const content = document.getElementById('content');

  loader.style.opacity = 0; // フェードアウト開始

  setTimeout(() => {
    loader.style.display = 'none';
    content.style.opacity = 1; // フェードイン開始
  }, 1000); // 1秒待つ
};

// -----------------------------------------------------
// items.jsからのコメントアウトコード*/
// -----------------------------------------------------

function playSoundOnce2(item) {
  const Key = item;

  if (!localStorage.getItem(Key)) {
    const itemp3 = new Audio("../mp3/pick.mp3");
    itemp3.load();//ずれを減らすために先に読み込んでおくの
    itemp3.play();
    localStorage.setItem(Key, "true");
  }
}
//めもめ ※このmp3は例だぞ

//ループ
const bgm = new Audio("music.mp3");
bgm.load();//ずれを減らすために先に読み込んでおくの
bgm.loop = true; // ここでループON
bgm.volume = 0.5; // 音量調整も可能
bgm.play();

//初回ループ
if (!localStorage.getItem("bgm_played")) {
    const bgm = new Audio("music.mp3");
    bgm.load();//ずれを減らすために先に読み込んでおくの
    bgm.loop = true;
    bgm.play();
    localStorage.setItem("bgm_played", "true");
}
//初回ループ＋JSDoc（ジェイエスドック）
/**
 * 初回だけ鳴らす効果音
 * @param {string} id 識別用ID（"door" など）
 * @param {string} soundPath 効果音のパス
 */
function playEffectOnce(id, soundPath) {
    const played = JSON.parse(localStorage.getItem("played_effects") || "[]");

    if (played.includes(id)) return; // 2回目以降は鳴らさない

    const audio = new Audio(soundPath);
    audio.play();

    played.push(id);
    localStorage.setItem("played_effects", JSON.stringify(played));
}

/**
 * BGM再生（ループあり）
 * @param {string} bgmPath BGMのパス
 * @param {number} volume 音量（0～1）
 * @returns {HTMLAudioElement} Audioオブジェクトを返すので停止や調整に使える
 */
function playBGMLoop(bgmPath, volume = 0.5) {
    const bgm = new Audio(bgmPath);
    bgm.loop = true;
    bgm.volume = volume;
    bgm.play();
    return bgm;
}

function showZoomImage(imgPath) {
  const sideArrows = [arrowLeft, arrowRight];

  // アイテム非表示
  itemDivs.forEach(d => d.style.display = "none");

  // 左右を隠す
  sideArrows.forEach(a => {
    a.style.opacity = 0;
    a.style.pointerEvents = 'none';
  });

  // 下矢印だけ表示（戻る用）
  arrowBottom.style.opacity = 1;
  arrowBottom.style.pointerEvents = 'auto';

  // 拡大画像に差し替え
  gameContainer.style.backgroundImage = `url("${imgPath}")`;

  // 現在の部屋を保存
  const currentArea = directions[currentDirectionIndex];

  // 戻る処理
  const restore = () => {
    arrowBottom.removeEventListener("click", restore);
    loadItemsFromRoom(currentArea);

    sideArrows.forEach(a => {
      a.style.opacity = 1;
      a.style.pointerEvents = 'auto';
    });

    arrowBottom.style.opacity = 0;
    arrowBottom.style.pointerEvents = 'none';
  };

  arrowBottom.addEventListener("click", restore);
}

function enterZoomMode(itemData) {
  // ゲーム画面クリア
  gameContainer.innerHTML = "";

  // 背景を拡大画像に変更
  gameContainer.style.backgroundImage = `url("${itemData.zoomImage}")`;
  gameContainer.style.backgroundSize = "cover";
  gameContainer.style.backgroundPosition = "center";

  // 左右矢印を非表示
  arrowLeft.style.display = "none";
  arrowRight.style.display = "none";
  arrowTop.style.display = "none";

  // 下矢印を表示（戻るボタン）
  arrowBottom.style.display = "block";
  arrowBottom.onclick = exitZoomMode;
}

function exitZoomMode() {
  gameMode = "normal";
  zoomTarget = null;

  // 下矢印を隠す
  arrowBottom.style.display = "none";

  // 左右矢印を戻す
  arrowLeft.style.display = "block";
  arrowRight.style.display = "block";
  arrowTop.style.display = "block";

  // 今いる方向の部屋を再描画
  const areaName = directions[currentDirectionIndex];
  loadItemsFromRoom(currentArea);
}

function renderZoom(clicked) {
  gameMode = "zoom";
  zoomTarget = clicked;

  // 背景画像を変更
  gameContainer.style.backgroundImage = `url("${clicked.zoomImg}")`;

  // アイテム全部消す
  gameContainer.innerHTML = "";

  // 矢印を OFF
  arrowLeft.style.display = "none";
  arrowRight.style.display = "none";
  arrowTop.style.display = "none";

  // 下矢印を ON（戻る）
  arrowBottom.style.display = "block";
}

//ルート分岐に使う子
function hideCollectedItemAndArrows2() {
  // ① 保存済みアイテムを取得
  const savedItem = localStorage.getItem("smartphoneItem");
  if (!savedItem) return; // まだ何も拾ってない場合は終了

  // ② アイテム本体を非表示
  const itemDivs = document.querySelectorAll("[data-item]");
  itemDivs.forEach(d => {
    if (d.dataset.item === savedItem) {
      d.style.display = "none";
    }
  });
}
// ページ読み込み時に呼び出す
window.addEventListener("DOMContentLoaded", hideCollectedItemAndArrows2);


//テンキー
function showTenKeyInput({ correct, onSuccess, onFail }) {

  const ui = document.createElement("div");
  ui.className = "tenkey-overlay";

  ui.innerHTML = `
    <div class="tenkey-window">
      <div class="display" id="tenkey-display"></div>
      <div class="keys">
        ${[1,2,3,4,5,6,7,8,9].map(n => `<button>${n}</button>`).join("")}
        <button>←</button>
        <button>0</button>
        <button>OK</button>
      </div>
    </div>
  `;

  document.body.appendChild(ui);

  let value = "";

  ui.querySelectorAll(".keys button").forEach(btn => {
    btn.onclick = () => {
      const t = btn.textContent;

      if (t === "←") value = value.slice(0, -1);
      else if (t === "OK") {
        ui.remove();
        if (value === correct) onSuccess();
        else onFail();
        return;
      } else {
        value += t;
      }

      ui.querySelector("#tenkey-display").textContent = value;
    };
  });
}