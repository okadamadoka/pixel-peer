/* ------------------------------------------------------------------
   showTenKey(callback, options)
   - callback(result: string|null) : result === null ならキャンセル
   - options:
       length: number (最大桁数, default 4)
       title: string (表示タイトル, default "")
       allowKeyboard: boolean (キーボード入力許可, default true)
 ------------------------------------------------------------------*/
function showTenKey(callback, options = {}) {
  const maxLen = options.length || 4;
  const title = options.title || "";
  const allowKeyboard = options.allowKeyboard !== false;

  // 既にモーダルがあるなら無視
  if (document.getElementById('tenkey-overlay')) return;

  // inject style if missing
  if (!document.getElementById('tenkey-style')) {
    const style = document.createElement('style');
    style.id = 'tenkey-style';
    style.textContent = `
#tenkey-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  -webkit-tap-highlight-color: transparent;
}
#tenkey-panel {
  width: 320px;
  max-width: 90%;
  background: linear-gradient(180deg, #222, #111);
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6);
  color: #fff;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Yu Gothic", sans-serif;
}
#tenkey-title {
  font-size: 16px;
  margin-bottom: 8px;
  text-align: center;
  opacity: 0.9;
}
#tenkey-display {
  height: 44px;
  background: rgba(255,255,255,0.06);
  border-radius: 6px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size: 20px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}
#tenkey-pad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.tenkey-btn {
  background: linear-gradient(180deg, #333, #222);
  border: 1px solid rgba(255,255,255,0.06);
  height: 48px;
  border-radius: 8px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size: 18px;
  cursor: pointer;
  user-select:none;
}
.tenkey-btn:active { transform: translateY(1px); }
.tenkey-row-space {
  height: 8px;
}
#tenkey-actions {
  display:flex;
  gap:8px;
  margin-top:12px;
  justify-content: space-between;
}
.tenkey-action {
  flex:1;
  background: linear-gradient(180deg, #444, #333);
  height:40px;
  border-radius:8px;
  display:flex;
  align-items:center;
  justify-content:center;
  cursor:pointer;
  font-size:14px;
}
.tenkey-action.ok {
  background: linear-gradient(180deg, #2e8b57, #246b44);
}
.tenkey-action.cancel {
  background: linear-gradient(180deg, #7b3f3f, #5a2b2b);
}
`;
    document.head.appendChild(style);
  }

  // state
  let value = "";

  // overlay
  const overlay = document.createElement('div');
  overlay.id = 'tenkey-overlay';
  overlay.tabIndex = -1;

  // panel
  const panel = document.createElement('div');
  panel.id = 'tenkey-panel';

  // title
  const titleElem = document.createElement('div');
  titleElem.id = 'tenkey-title';
  titleElem.textContent = title ? title : '番号を入力';

  // display
  const display = document.createElement('div');
  display.id = 'tenkey-display';
  display.textContent = '—'.repeat(maxLen);

  // pad
  const pad = document.createElement('div');
  pad.id = 'tenkey-pad';

  // helper to update display
  function updateDisplay() {
    let s = value.padEnd(maxLen, '・'); // show dots for empty
    // show filled digits left-aligned
    const shown = value + '・'.repeat(Math.max(0, maxLen - value.length));
    display.textContent = shown;
  }

  // digit button factory
  function makeDigitBtn(d) {
    const b = document.createElement('div');
    b.className = 'tenkey-btn';
    b.textContent = d;
    b.addEventListener('click', () => {
      if (value.length >= maxLen) return;
      value += String(d);
      updateDisplay();
    });
    return b;
  }

  // create 1..9
  for (let i = 1; i <= 9; i++) {
    pad.appendChild(makeDigitBtn(i));
  }

  // add special row: back / 0 / clear
  const backBtn = document.createElement('div');
  backBtn.className = 'tenkey-btn';
  backBtn.textContent = '←';
  backBtn.addEventListener('click', () => {
    value = value.slice(0, -1);
    updateDisplay();
  });

  const zeroBtn = makeDigitBtn(0);

  const clearBtn = document.createElement('div');
  clearBtn.className = 'tenkey-btn';
  clearBtn.textContent = 'C';
  clearBtn.addEventListener('click', () => {
    value = "";
    updateDisplay();
  });

  pad.appendChild(backBtn);
  pad.appendChild(zeroBtn);
  pad.appendChild(clearBtn);

  // actions
  const actions = document.createElement('div');
  actions.id = 'tenkey-actions';

  const cancelBtn = document.createElement('div');
  cancelBtn.className = 'tenkey-action cancel';
  cancelBtn.textContent = 'キャンセル';
  cancelBtn.addEventListener('click', () => {
    cleanup();
    callback(null);
  });

  const okBtn = document.createElement('div');
  okBtn.className = 'tenkey-action ok';
  okBtn.textContent = 'OK';
  okBtn.addEventListener('click', () => {
    cleanup();
    callback(value);
  });

  actions.appendChild(cancelBtn);
  actions.appendChild(okBtn);

  // assemble
  panel.appendChild(titleElem);
  panel.appendChild(display);
  panel.appendChild(pad);
  panel.appendChild(actions);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);

  updateDisplay();

  // focus handling & keyboard
  function onKeydown(e) {
    if (!allowKeyboard) return;
    if (e.key >= '0' && e.key <= '9') {
      if (value.length < maxLen) {
        value += e.key;
        updateDisplay();
      }
      e.preventDefault();
    } else if (e.key === 'Backspace') {
      value = value.slice(0, -1);
      updateDisplay();
      e.preventDefault();
    } else if (e.key === 'Enter') {
      cleanup();
      callback(value);
      e.preventDefault();
    } else if (e.key === 'Escape') {
      cleanup();
      callback(null);
      e.preventDefault();
    }
  }
  if (allowKeyboard) window.addEventListener('keydown', onKeydown);

  // prevent background scrolling / pointer events
  document.body.style.overflow = 'hidden';

  // cleanup
  function cleanup() {
    if (allowKeyboard) window.removeEventListener('keydown', onKeydown);
    document.body.style.overflow = '';
    const el = document.getElementById('tenkey-overlay');
    if (el) el.remove();
  }

  // click outside to cancel (optional)
  overlay.addEventListener('click', (ev) => {
    if (ev.target === overlay) {
      cleanup();
      callback(null);
    }
  });

  // small helper: optional programmatic set (not required but handy)
  return {
    setValue: (s) => { value = String(s).slice(0, maxLen); updateDisplay(); },
    getValue: () => value
  };
}
/*
// itemActions 側（例）
"金庫": (clicked) => {
showTenKey((result) => {
  if (result === null) {
    console.log("テンキーをキャンセルした");
    return;
  }
  if (result === "3942") {
    clicked.branch = "07";
    useItem("金庫");
  } else {
    console.log("間違っている");
    // optional: play error sound
    const s = new Audio("../mp3/rock.mp3");
    s.play();
  }
}, { length: 4, title: "金庫を開ける" });
},
//呼び出し
//showTenKey(callback, {length:4, title:"金庫"});
*/