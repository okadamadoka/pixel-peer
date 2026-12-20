const box = {
  north: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "あじ",
      img: "04",
      x: 20,
      y: 40,
      branch:"04",
      zoomId: "azi",
      },
      {
      item: "とぶ3",
      img: "02",
      x: 60,
      y: 80,
      branch:"05",
      url: "./4.html",
      },
    ],
  },
  east: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "かしす",
      img: "03",
      x: 80,
      y: 50,
      branch:"04",
      zoomId: "kasisu",
      },
    ],
  },
  south: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "おもち",
      img: "04",
      x: 10,
      y: 40,
      branch:"03",
      },
      {
      item: "むぎ",
      img: "05",
      x: 30,
      y: 20,
      branch:"04",
      },
    ],
  },
  west: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "からあげ",
      img: "06",
      x: 80,
      y: 10,
      branch:"02",
      },
      {
      item: "きなこ",
      img: "07",
      x: 30,
      y: 60,
      branch:"01",
      },
    ],
  },
};

const zoomBox = {
  azi: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "水のかけら",
        img: "kakera01",
        x: 50,
        y: 60,
        branch: "01"
      }
    ]
  },
  kasisu: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "おこめ",
        img: "kakera01",
        x: 40,
        y: 60,
        branch: "01",
      }
    ]
  }
};