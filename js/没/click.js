const divs = document.querySelectorAll('.item');

divs.forEach(div => {
  div.addEventListener('click', () => {
    div.remove();
  });
});

//const directions = ["north", "east", "south", "west"];
let currentDirection = "north"; // 初期向き

divs.forEach((el, index) => {
  el.addEventListener('click', () => {
    const clicked = box.room1[currentDirection].items[index]; // ←向きに応じて変わる
    console.log("クリックしたのは", clicked.item);

    if (clicked.branch === "01") {  // ←ここを修正
      // 🧠 表示はしないで、データにだけ追加
      // たとえば空いてるスロットに順番で入れていく
      
      // 2重ループで空きを探す（「""」を探す）
      let added = false;
      for (let row = 0; row < inventory.length; row++) {
        for (let col = 0; col < inventory[row].length; col++) {
          if (inventory[row][col] === "") {
            inventory[row][col] = clicked.item; // ←ここで「ドア」だけ入れる
            console.log(`スロット[${row}][${col}] に ${clicked.item} を追加しました！`);
            added = true;
            break; // 一箇所入れたら止める
          }
        }
        if (added) break;
      }

      if (!added) {
        console.log("⚠️ インベントリがいっぱい！");
      }

      // 確認用
      console.table(inventory);
    } 
    else if (clicked.branch === "02") {
      console.log("💬 メッセージを表示（あとで作る）");
    } 
    else if (clicked.branch === "03") {
      console.log("🖼 画像を切り替え（あとで作る）");
    }
  });
});