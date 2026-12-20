const box = {
  north: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "ドア",
      img: "../img/ドア-しまってる.png",
      img2: "../img/ドア-あいてる-黒.png",
      x: 20,
      y: 22,
      width: 192,
      height: 388,
      branch:"03",
      url: "./2.html",

      needItem: "カギ",//使用できるアイテム
      successBranch: "05",//変わった後の内部番号

      successSound: "../mp3/door_open.mp3",//アイテム使用
      failSound: "../mp3/rock.mp3",//アイテム未所持
      
      //メッセージ
      text: "開かない…",
      text2: "開いた",

      dolphin: "開いていませんね…？\n…カギを探しましょうか",
      dolphin2: "開きました！",
      },
      {
      item: "スマホ",
      img: "../img/スマホアイテム.png",
      x: 70,
      y: 90,
      width: 128,
      height: 64,
      branch:"00",
      text: "スマホを拾った"
      },
    ],
  },
  east: {
    background: "../img/まっしろ.png",
    items: [
    
    ],
  },
  south: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "あな？",
      img: "../img/カーソル-あな.png",
      img2: "../img/カーソル-くろ.png",
      x: 50,
      y: 40,
      width: 32,
      height: 64,
      branch:"03",

      needItem: "カーソル",
      successBranch: "03",

      successSound: "../mp3/door_open.mp3",//アイテム使用
      revealItem: "カギ",//出てくるアイテム

      text: "変な穴…",
      text2: "ピッタリはまってる…",

      dolphin: "あな…ですね？",
      dolphin2: "ピッタリです！",
      },
      {
        item: "カギ",
        img: "../img/カギ.png",
        x: 20,
        y: 75,
        width: 64,
        height: 32,
        branch: "01",
        hidden: true,//見えないときに使う

        text: "カギを拾った",

        dolphin: "カギです！カギ！",
      }
    ],
  },
  west: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "カーソル",
      img: "../img/カーソル-おちてる.png",
      x: 80,
      y: 80,
      width: 64,
      height: 32,
      branch:"01",

      text: "なんだろこれ…",

      dolphin: "カーソル…ですかね？",
      },
    ],
  },
};