const box = {
  north: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "ドア",
      img: "01",
      x: 20,
      y: 40,
      branch:"03",
      zoomId: "doa",
      },
      {
      item: "？",
      img: "02",
      x: 60,
      y: 80,
      branch:"02",
      },
    ],
  },
  east: {
    background: "../img/まっしろ.png",
    items: [
      {
      item: "もちもち",
      img: "03",
      x: 80,
      y: 50,
      branch:"02",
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
      zoomId: "omoti",
      },
      {
      item: "むぎ",
      img: "05",
      x: 30,
      y: 20,
      branch:"04",
      zoomId: "mug",
      },
    ],
  },
  west: {
    background: "../img/まっしろ.png",
    items: [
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
  doa: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "かにかま",
        img: "kakera01",
        x: 50,
        y: 60,
        branch: "01",
      }
    ]
  },
  omoti: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "カギ",
        img: "kakera01",
        x: 50,
        y: 60,
        branch: "01",
      }
    ]
  },
  mug: {
    background: "../img/まっしろ.png",
    items: [
      {
        item: "さくらもち",
        img: "kakera01",
        x: 40,
        y: 60,
        branch: "01",
      }
    ]
  }
};