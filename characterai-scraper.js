(() => {
  const oldPanel = document.getElementById('kai-copy-panel');
  if (oldPanel) oldPanel.remove();

  const oldBox = document.getElementById('kai-output-box');
  if (oldBox) oldBox.remove();

  const container = document.querySelector('#chat-messages');
  if (!container) {
    console.log('Could not find #chat-messages');
    return;
  }

  const blocks = [...container.children].reverse();
  const selected = new Set();

  const cleanMessage = (text) => {
    if (!text) return '';

    let lines = text
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean);

    lines = lines.filter(line => {
      if (/^c\.ai$/i.test(line)) return false;
      if (/^\(edited\)$/i.test(line)) return false;
      if (/^\d+$/.test(line)) return false;
      if (/^\d+\s*\/\s*\d+$/.test(line)) return false; // 2 / 30
      if (/^story writer$/i.test(line)) return false;
      if (/^(reply|edit|delete|copy)$/i.test(line)) return false;
      return true;
    });

    // remove header-like first line (names, labels)
    if (lines.length > 1 && lines[0].length < 40) {
      lines.shift();
    }

    return lines.join('\n').trim();
  };

  blocks.forEach((el, i) => {
    el.style.cursor = 'pointer';
    el.dataset.kaiSelectable = 'true';

    el.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (selected.has(i)) {
        selected.delete(i);
        el.style.outline = '';
      } else {
        selected.add(i);
        el.style.outline = '3px solid hotpink';
      }

      refreshCount();
    };
  });

  const panel = document.createElement('div');
  panel.id = 'kai-copy-panel';

  Object.assign(panel.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    zIndex: 999999,
    background: 'white',
    color: 'black',
    border: '1px solid #ccc',
    borderRadius: '10px',
    padding: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    fontFamily: 'sans-serif'
  });

  const count = document.createElement('div');

  const refreshCount = () => {
    count.textContent = `${selected.size} selected`;
  };

  const makeButton = (label, fn) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.style.display = 'block';
    btn.style.marginBottom = '6px';
    btn.style.width = '100%';
    btn.onclick = fn;
    return btn;
  };

  const copyBtn = makeButton('Open selected text', () => {
    const output = [...selected]
      .sort((a, b) => a - b)
      .map(i => cleanMessage(blocks[i].innerText))
      .filter(Boolean)
      .join('\n\n');

    const ta = document.createElement('textarea');
    ta.value = output;

    Object.assign(ta.style, {
      position: 'fixed',
      top: '80px',
      left: '20px',
      width: '700px',
      height: '450px',
      zIndex: 1000000
    });

    document.body.appendChild(ta);
    ta.select();
  });

  const clearBtn = makeButton('Clear', () => {
    selected.clear();
    blocks.forEach(el => el.style.outline = '');
    refreshCount();
  });

  const closeBtn = makeButton('Close', () => {
    panel.remove();
    blocks.forEach(el => {
      el.style.outline = '';
      el.onclick = null;
    });
  });

  panel.appendChild(count);
  panel.appendChild(copyBtn);
  panel.appendChild(clearBtn);
  panel.appendChild(closeBtn);
  document.body.appendChild(panel);

  refreshCount();
})();
