/*
let collected = JSON.parse(localStorage.getItem("collectedItems")) || [];

const directions = ["north", "east", "south", "west"];
let currentDirectionIndex = 0;
// ---------------------------
// 現在表示中のエリア管理（貼るだけでOK）
// ---------------------------

// currentArea に「今見てるキー」を保存する
// 例: "north", "east", "doa"（拡大画面の id をそのままキーにする想定）
let currentArea = directions[0];
// 表示モードのフラグ（通常: "room", 拡大: "zoom"）
let currentMode = "room";

// getAreaName() は currentArea を返す。null のときは directions から fallback
/**
 * 今の部屋番号を聞きに行く関数
 */
/*
function getAreaName() {
  if (currentArea) return currentArea;

  // 既存の directions を使っているなら fallback を返す（今まではこれだけだった）
  if (typeof directions !== "undefined" && Array.isArray(directions)) {
    return directions[currentDirectionIndex] || directions[0];
  }

  return null;
}

// 「通常の部屋」に入る（呼ぶだけで currentArea が更新され、items 再描画）
function enterArea(areaKey) {
  currentMode = "room";
  currentArea = areaKey;
  console.log("[enterArea] 現在のエリアを更新:", currentArea, "mode:", currentMode);
  loadItemsFromRoom(getAreaName());
}

// 「拡大（zoom）」に入る（zoom の key をセット。zoomBox のキーと一致させる）
function enterZoom(zoomKey) {
  currentMode = "zoom";
  currentArea = zoomKey;
  console.log("[enterZoom] 拡大表示へ:", currentArea, "mode:", currentMode);
  loadItemsFromRoom(getAreaName());
}

// 通常の部屋やズームを閉じて「場所不定」にする（必要なら）
function clearArea() {
  currentArea = null;
  currentMode = "room";
  console.log("[clearArea] currentArea をクリアしました");
}
*/
// ---------------------------
// ヒント：既存コードの修正点（メモ）
// ---------------------------
// - 既に `const areaName = getAreaName();` のように一度だけ取得している書き方がある場合は削除。
//   代わりに必要なタイミングで `getAreaName()` を直接呼ぶ形にする。
// - 部屋移動やズームを行う関数（ボタン・クリックハンドラ等）では
//   enterArea("north") / enterZoom("doa") を呼ぶようにする。
// - loadItemsFromRoom(getAreaName()) を呼ぶと、現在の currentArea を元に描画するようになる。
// ---------------------------

window.itemActions = {
  // エリア1----------------------------------------------------------------------------------
  "ドア": (clicked) => {
  },
  "スマホ": (clicked) => {
    collected.push("スマホ");
  }, 
  "あな？": (clicked) => {
  },
  "カギ": (clicked) => {
    collected.push("カギ");
  },
    "カーソル": (clicked) => {
    collected.push("カーソル");
  },
  // zoomエリア1------------------------------------------------------------------------------
  
  // エリア2----------------------------------------------------------------------------------
  "あじ": clicked => {
    console.log("……なにこれ？");
  },
  "金庫": (clicked) => {
    // 金庫ごとの答え
    //clicked.answer = "1230";

    // 開いた時の処理（branch07）の関数
    /*clicked.onOpen = () => {
      clicked.branch = "04";
    };
    */
  },
  // エリア3----------------------------------------------------------------------------------

  // エリア4----------------------------------------------------------------------------------
  "イス": clicked => {
    console.log("固定されてる、持っていくのは出来そうにない…");
  },
  "テーブル": clicked => {
    console.log("石を削られて作られてる…");
  },
  "お魚": clicked => {
    console.log("映像だった…");
  },
  "じょうろ": (clicked) => {
    collected.push("じょうろ");
    console.log("じょうろを拾った");
  },
  "お花": clicked => {
    console.log("なんでこんなところに？");
  },
  "サンゴ": clicked => {
    console.log("作りものだ…");
  },
  /*
  "とぶ4": clicked => {
    window.location.replace(clicked.url);
  },
  */
  // エリア5----------------------------------------------------------------------------------

  // エリア404----------------------------------------------------------------------------------
  "？": clicked => {
    console.log("ごみ…ばこ？");
  },
  "もちもち": clicked => {
    console.log("もちもちしてる…なにこれ？");
  },
  "おもち": (clicked) => {
  },

  "むぎ": clicked => {
    console.log("💬 むぎが生えてる…なんで？");
  },

  "かにかま": clicked => {
    collected.push("かにかま");
    console.log("かにかまを拾った");
  },

  "きなこ": (clicked) => {
    collected.push("きなこ");
    console.log("きなこを拾った");
  },
};