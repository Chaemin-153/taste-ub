// src/lib/marker.ts
export function injectMarkerStyles() {
  if (document.getElementById('custom-marker-style')) return;
  const style = document.createElement('style');
  style.id = 'custom-marker-style';
  style.textContent = `
    .dc-marker {
      display: flex;
      align-items: center;
      position: relative;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      cursor: pointer;
      transform: translateY(-6px);
    }

    .dc-pin::after {
      content: "";
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 0;
      border-left: 12px solid transparent;
      border-right: 12px solid transparent;
      border-top: 18px solid #1e64d1;
    }

    .dc-label {
      position: absolute;
      top: -40px;
      left: -24px;
      background: #fff;
      border: 2px solid #1e64d1;
      border-radius: 24px;
      margin-left: 6px;
      padding: 4px 12px;
      display: flex;
      flex-direction: column;
      line-height: 1.3;
      box-shadow: 0 1px 3px rgba(0,0,0,0.15);
      white-space: nowrap;
    }

    .dc-label-name {
      font-size: 13px;
      font-weight: 700;
      color: #111;
    }

    .dc-label-tags {
      font-size: 11px;
      color: #666;
    }

    .dc-marker.--hover .dc-pin {
      background: #245fe5;
    }

    .dc-marker.--selected .dc-label {
      border-color: #1e64d1;
      background: #f0f6ff;
    }
  `;
  document.head.appendChild(style);
}

export function createMarkerElement(
  rank: number,
  name: string,
  tags?: string[]
) {
  const wrap = document.createElement('div');
  wrap.className = 'dc-marker';

  const pin = document.createElement('div');
  pin.className = 'dc-pin';

  const label = document.createElement('div');
  label.className = 'dc-label';
  label.innerHTML = `
    <span class="dc-label-name">${rank} ${name}</span>
    ${tags ? `<span class="dc-label-tags">${tags}</span>` : ''}
  `;

  wrap.appendChild(pin);
  wrap.appendChild(label);

  return wrap;
}
