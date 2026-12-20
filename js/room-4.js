const box = {
  north: {
    background: "../img/深海？.png",
    items: [
      {
      item: "イス",
      img: "01",
      x: 80,
      y: 80,
      branch:"02",
      },
      {
      item: "テーブル",
      img: "02",
      x: 60,
      y: 80,
      branch:"02",
      },
    ],
  },
  east: {
    background: "../img/深海？3.png",
    items: [
      {
      item: "お魚",
      img: "03",
      x: 75,
      y: 40,
      branch:"02",
      },
    ],
  },
  south: {
    background: "../img/深海？4.png",
    items: [
      {
      item: "じょうろ",
      img: "04",
      x: 10,
      y: 80,
      branch:"01",
      },
      {
      item: "お花",
      img: "05",
      x: 45,
      y: 85,
      branch:"02",
      },
    ],
  },
  west: {
    background: "../img/深海？2.png",
    items: [
      {
      item: "サンゴ",
      img: "06",
      x: 80,
      y: 80,
      branch:"04",
      zoomId: "mug",
      },
      {
      item: "わかめ",
      img: "07",
      x: 30,
      y: 80,
      branch:"02",
      },
    ],
  }
};

const zoomBox = {
  mug: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "とぶ4",
        img: "kakera01",
        x: 50,
        y: 60,
        branch: "05",
        url: "./5.html",
      }
    ]
  },
  tokeiZoom: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "おこめ",
        img: "kakera01",
        x: 40,
        y: 60,
        branch: "01"
      }
    ]
  }
};