const box = {
  north: {
    background: "../img/撮影現場.png",
    items: [
      {
      item: "部屋",
      img: "../img/撮影背景.png",
      x: 20,
      y: -10,
      width: 864,
      height: 768,
      branch:"02",

      text: "なにこれ…",

      dolphin: "…？\nこんなのありましたっけ…？",
      },
      {
      item: "紙",
      img: "../img/紙.png",
      x: 40,
      y: 65,
      width: 32,
      height: 32,
      branch:"04",
      zoomId: "tips",
      },
    ],
  },
  east: {
    background: "../img/撮影現場2.png",
    items: [
      {
      item: "ドア2",
      img: "../img/ドア2-しまってる.png",
      x: 40,
      y: 25,
      width: 192,
      height: 388,
      branch:"04",
      zoomId: "work",
      },
    ],
  },
  south: {
    background: "../img/撮影現場4.png",
    items: [
      {
      item:"引き出し",
      img:"../img/引き出し.png",
      img2:"../img/引き出し2.png",
      x: 10,
      y: 50,
      width: 192,
      height: 288,
      branch:"06",
      zoomId: "caster",

      answer: "1230",//番号
      successBranch: "04",//変更後の値

      text: "開いてない…",
      text2: "開いた",

      dolphin: "４桁…ですね…？",
      dolphin2: "開きました！",

      successSound: "../mp3/door_open.mp3",
      },
      {
      item: "ドア1",
      img: "../img/ドア-あいてる-白.png",
      x: 70,
      y: 28,
      width: 192,
      height: 388,
      branch:"05",
      url: "./1.html",
      },
    ],
  },
  west: {
    background: "../img/撮影現場2.png",
    items: [
      {
      item: "ドア2",
      img: "../img/ドア2-しまってる.png",
      img2: "../img/ドア2-あいてる.png",
      x: 40,
      y: 25,
      width: 192,
      height: 388,
      branch:"03",
      url: "../end/end.html",

      needItem: "長めのカギ",//使用できるアイテム
      successBranch: "05",//変わった後の内部番号

      successSound: "../mp3/door_open.mp3",//アイテム使用
      failSound: "../mp3/rock.mp3",//アイテム未所持

      //メッセージ
      text: "開かない…",
      text2: "開いた",

      dolphin: "ここも開いてないですか…？",
      dolphin2: "開きました！",
      },
      {
      item: "部屋",
      img: "../img/EXIT.png",
      x: 44,
      y: 23,
      width: 64,
      height: 32,
      branch:"02",

      text: "出口…？",

      dolphin: "ここです！ここ！",
      },
      {
      item: "リモコン",
      img: "../img/リモコン.png",
      x: 70,
      y: 71,
      width: 32,
      height: 32,
      branch:"01",
      
      text: "リモコンを拾った",
      dolphin: "電池は入ってます…\nすぐに使えます！",
      },
    ],
  },
};

const zoomBox = {
  caster: {
    background: "../img/引き出し背景.png",
    items: [
      {
      item: "長めのカギ",
      img: "../img/カギ.png",
      x: 45,
      y: 55,
      width: 128,
      height: 64,
      branch: "01",

      text: "長めのカギを拾った",

      dolphin: "このカギです！",
      },
    ]
  },
  caster2:{
    background: "../img/引き出し背景.png",
    items: [

    ]
  },
  work: {
    background: "../img/撮影現場4.png",
    items: [
      {
        item: "デスク",
        img: "../img/デスク.png",
        x: 45,
        y: 50,
        width: 416,
        height: 288,
        branch: "04",

        zoomId: "caster2",
      },
      {
        item: "テレビ",
        img: "../img/テレビ.png",
        img2: "../img/テレビ1.png",
        x: 10,
        y: 0,
        width: 416,
        height: 320,
        branch: "03",
        needItem: "リモコン",

        successSound: "../mp3/door_open.mp3",//アイテム使用

        text: "電源に手が届かない…",
        text2: "ついた",

        dolphin: "ついてませんね…",
        dolphin2: "つきました！",

        successSound: "../mp3/door_open.mp3",//アイテム使用
      }
    ]
  },
  tips: {
    background: "../img/ヒント1.png",
    items: [

    ]
  }
};