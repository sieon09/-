/* =====================================================
   ChemLab - Chemistry Reaction App + Periodic Table
   Full JavaScript Logic
   ===================================================== */

// ─── Particle Background ───────────────────────────────
(function initParticles() {
  const container = document.getElementById('bgParticles');
  const colors = ['#00e5ff', '#7c3aed', '#10b981', '#3b82f6', '#ff6b6b', '#ffa94d'];
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color};
      left:${Math.random() * 100}%;
      top:${110 + Math.random() * 20}%;
      animation-duration:${12 + Math.random() * 22}s;
      animation-delay:${Math.random() * 18}s;
    `;
    container.appendChild(p);
  }
})();

// ─── Tab Navigation ───────────────────────────────────
document.querySelectorAll('.nav-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + target).classList.add('active');
  });
});

// ═══════════════════════════════════════════════════════
// PERIODIC TABLE
// ═══════════════════════════════════════════════════════

// ── Grid position calculator ──────────────────────────
function getGridPos(el) {
  // Lanthanides (57-71) and Actinides (89-103) get special rows
  if (el.z >= 57 && el.z <= 71) {
    return { row: 9, col: el.z - 57 + 3 };
  }
  if (el.z >= 89 && el.z <= 103) {
    return { row: 10, col: el.z - 89 + 3 };
  }
  return { row: el.period, col: el.group };
}

function buildPeriodicTable() {
  const table = document.getElementById('periodicTable');
  table.innerHTML = '';

  // Period labels
  for (let p = 1; p <= 7; p++) {
    const label = document.createElement('div');
    label.className = 'pt-period-label';
    label.textContent = p;
    label.style.gridRow = p;
    label.style.gridColumn = 1;
    table.appendChild(label);
  }
  // Lanthanide/Actinide row labels
  const lnLabel = document.createElement('div');
  lnLabel.className = 'pt-period-label lantact-label';
  lnLabel.innerHTML = 'Ln';
  lnLabel.style.gridRow = 9; lnLabel.style.gridColumn = 1;
  table.appendChild(lnLabel);
  const acLabel = document.createElement('div');
  acLabel.className = 'pt-period-label lantact-label';
  acLabel.innerHTML = 'Ac';
  acLabel.style.gridRow = 10; acLabel.style.gridColumn = 1;
  table.appendChild(acLabel);

  // Group labels
  for (let g = 1; g <= 18; g++) {
    const label = document.createElement('div');
    label.className = 'pt-group-label';
    label.textContent = g;
    label.style.gridRow = 0;
    label.style.gridColumn = g + 1;
    table.appendChild(label);
  }

  // Placeholder indicators for lanthanide/actinide positions
  const lnPlaceholder = document.createElement('div');
  lnPlaceholder.className = 'pt-placeholder lanthanide-ph';
  lnPlaceholder.innerHTML = '57-71';
  lnPlaceholder.style.gridRow = 6; lnPlaceholder.style.gridColumn = 4;
  table.appendChild(lnPlaceholder);

  const acPlaceholder = document.createElement('div');
  acPlaceholder.className = 'pt-placeholder actinide-ph';
  acPlaceholder.innerHTML = '89-103';
  acPlaceholder.style.gridRow = 7; acPlaceholder.style.gridColumn = 4;
  table.appendChild(acPlaceholder);

  // Element cells
  ELEMENTS.forEach(el => {
    const pos = getGridPos(el);
    const cell = document.createElement('div');
    cell.className = `pt-cell cat-${el.cat}`;
    cell.dataset.z = el.z;
    cell.dataset.sym = el.sym;
    cell.dataset.cat = el.cat;
    cell.style.gridRow = pos.row;
    cell.style.gridColumn = pos.col + 1; // +1 for period label column

    const catColor = CAT_COLORS[el.cat];
    cell.style.setProperty('--cat-bg', catColor.bg);
    cell.style.setProperty('--cat-border', catColor.border);
    cell.style.setProperty('--cat-text', catColor.text);
    cell.style.setProperty('--cat-solid', catColor.solid);

    cell.innerHTML = `
      <span class="pt-z">${el.z}</span>
      <span class="pt-sym">${el.sym}</span>
      <span class="pt-name">${el.name}</span>
      <span class="pt-mass">${typeof el.mass === 'number' ? el.mass.toFixed(el.mass < 100 ? 3 : 2) : el.mass}</span>
    `;

    cell.addEventListener('click', () => showElementDetail(el));
    table.appendChild(cell);
  });
}

// ── Element Detail Modal ──────────────────────────────
function showElementDetail(el) {
  const overlay = document.getElementById('elementDetailOverlay');
  overlay.classList.remove('hidden');

  const catColor = CAT_COLORS[el.cat];
  const box = document.getElementById('detailSymbolBox');
  box.style.background = catColor.bg;
  box.style.borderColor = catColor.border;

  document.getElementById('detailNumber').textContent = el.z;
  document.getElementById('detailSymbol').textContent = el.sym;
  document.getElementById('detailSymbol').style.color = catColor.text;
  document.getElementById('detailName').textContent = `${el.name} (${el.nameEn})`;
  document.getElementById('detailMass').textContent = `${el.mass} u`;

  const infoGrid = document.getElementById('detailInfoGrid');
  const catLabel = CAT_LABELS_KR[el.cat] || el.cat;
  const infos = [
    { label: '분류', value: catLabel, color: catColor.text },
    { label: '전자 배치', value: el.econfig },
    { label: '전기음성도', value: el.eneg !== null ? el.eneg : '-' },
    { label: '밀도 (g/cm³)', value: el.density !== null ? el.density : '-' },
    { label: '녹는점 (°C)', value: el.mp !== null ? el.mp : '-' },
    { label: '끓는점 (°C)', value: el.bp !== null ? el.bp : '-' },
    { label: '주기', value: el.period },
    { label: '족', value: el.group },
    { label: '블록', value: el.block.toUpperCase() },
    { label: '발견 년도', value: el.discovered < 0 ? `BC ${Math.abs(el.discovered)}` : el.discovered },
  ];
  infoGrid.innerHTML = infos.map(info => `
    <div class="detail-info-item">
      <span class="detail-info-label">${info.label}</span>
      <span class="detail-info-value" ${info.color ? `style="color:${info.color}"` : ''}>${info.value}</span>
    </div>
  `).join('');

  // Electron shell visualization
  const electronDiv = document.getElementById('detailElectron');
  electronDiv.innerHTML = renderElectronShells(el.z);

  // Action button handlers
  document.getElementById('useInBalancer').onclick = () => {
    overlay.classList.add('hidden');
    document.getElementById('tab-balancer').click();
    const firstEmpty = document.querySelector('.reactant-input');
    if (firstEmpty && !firstEmpty.value) {
      firstEmpty.value = el.sym;
      firstEmpty.focus();
    }
  };
  document.getElementById('useInMolar').onclick = () => {
    overlay.classList.add('hidden');
    document.getElementById('tab-molar').click();
    document.getElementById('molarFormula').value = el.sym;
    document.getElementById('calcMWBtn').click();
  };
}

function renderElectronShells(z) {
  const shellConfig = getElectronShells(z);
  const maxR = 68;
  const minR = 16;
  const n = shellConfig.length;

  let svgContent = '';
  shellConfig.forEach((electrons, i) => {
    const r = n === 1 ? 30 : minR + (maxR - minR) * (i / (n - 1));
    // Shell circle
    svgContent += `<circle cx="80" cy="80" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
    // Electrons on shell
    for (let e = 0; e < electrons; e++) {
      const angle = (2 * Math.PI * e / electrons) - Math.PI / 2;
      const ex = 80 + r * Math.cos(angle);
      const ey = 80 + r * Math.sin(angle);
      svgContent += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="3" fill="#00e5ff" opacity="0.9">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="${1.5 + i*0.3}s" repeatCount="indefinite"/>
      </circle>`;
    }
  });

  const shellText = shellConfig.join(' - ');
  return `
    <div class="electron-shell-wrap">
      <svg viewBox="0 0 160 160" class="electron-svg">
        <circle cx="80" cy="80" r="10" fill="rgba(0,229,255,0.2)" stroke="rgba(0,229,255,0.4)" stroke-width="1"/>
        <text x="80" y="84" text-anchor="middle" fill="#00e5ff" font-size="9" font-weight="700">${z <= 99 ? z : ''}</text>
        ${svgContent}
      </svg>
      <div class="electron-shell-text">전자 껍질: ${shellText}</div>
    </div>
  `;
}

function getElectronShells(z) {
  const maxPerShell = [2, 8, 18, 32, 32, 18, 8];
  const shells = [];
  let remaining = z;
  for (let i = 0; i < maxPerShell.length && remaining > 0; i++) {
    const inShell = Math.min(remaining, maxPerShell[i]);
    shells.push(inShell);
    remaining -= inShell;
  }
  return shells;
}

// Close detail
document.getElementById('detailClose').addEventListener('click', () => {
  document.getElementById('elementDetailOverlay').classList.add('hidden');
});
document.getElementById('elementDetailOverlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.add('hidden');
  }
});

// ── Filter by category ────────────────────────────────
document.querySelectorAll('.legend-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.legend-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const filter = chip.dataset.filter;
    document.querySelectorAll('.pt-cell').forEach(cell => {
      if (filter === 'all' || cell.dataset.cat === filter) {
        cell.classList.remove('dimmed');
      } else {
        cell.classList.add('dimmed');
      }
    });
  });
});

// ── Search ────────────────────────────────────────────
document.getElementById('ptSearch').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) {
    document.querySelectorAll('.pt-cell').forEach(c => c.classList.remove('dimmed', 'highlighted'));
    return;
  }
  document.querySelectorAll('.pt-cell').forEach(cell => {
    const el = ELEMENTS.find(e => e.z === parseInt(cell.dataset.z));
    if (!el) return;
    const match = el.sym.toLowerCase().includes(q) ||
                  el.name.includes(q) ||
                  el.nameEn.toLowerCase().includes(q) ||
                  String(el.z) === q;
    cell.classList.toggle('dimmed', !match);
    cell.classList.toggle('highlighted', match);
  });
});

// Build table on load
buildPeriodicTable();


// ═══════════════════════════════════════════════════════
// CHEMISTRY ENGINE
// ═══════════════════════════════════════════════════════

// Build ATOMIC_WEIGHTS from ELEMENTS data
const ATOMIC_WEIGHTS = {};
ELEMENTS.forEach(el => { ATOMIC_WEIGHTS[el.sym] = el.mass; });

// ── Parse Formula ──────────────────────────────────────
function parseFormula(formula) {
  formula = formula.trim().replace(/\s/g, '');
  function parse(str) {
    let stack = [[{}]];
    const top = () => stack[stack.length - 1];
    let i = 0;
    while (i < str.length) {
      if (str[i] === '(') {
        stack.push([{}]);
        i++;
      } else if (str[i] === ')') {
        i++;
        let numStr = '';
        while (i < str.length && /\d/.test(str[i])) { numStr += str[i]; i++; }
        const num = numStr ? parseInt(numStr) : 1;
        const layer = stack.pop();
        const merged = {};
        for (const obj of layer) for (const [el, cnt] of Object.entries(obj)) merged[el] = (merged[el] || 0) + cnt;
        const scaled = {};
        for (const [el, cnt] of Object.entries(merged)) scaled[el] = cnt * num;
        top().push(scaled);
      } else if (/[A-Z]/.test(str[i])) {
        let el = str[i]; i++;
        if (i < str.length && /[a-z]/.test(str[i])) { el += str[i]; i++; }
        let numStr = '';
        while (i < str.length && /\d/.test(str[i])) { numStr += str[i]; i++; }
        const num = numStr ? parseInt(numStr) : 1;
        if (!ATOMIC_WEIGHTS[el]) throw new Error(`알 수 없는 원소: ${el}`);
        top().push({ [el]: num });
      } else {
        throw new Error(`잘못된 문자: ${str[i]}`);
      }
    }
    const result = {};
    for (const layer of stack) for (const obj of layer) for (const [el, cnt] of Object.entries(obj)) result[el] = (result[el] || 0) + cnt;
    return result;
  }
  return parse(formula);
}

function calcMW(formula) {
  const elems = parseFormula(formula);
  let mw = 0;
  for (const [el, cnt] of Object.entries(elems)) mw += ATOMIC_WEIGHTS[el] * cnt;
  return mw;
}

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function gcdArray(arr) { return arr.reduce((a, b) => gcd(Math.abs(a), Math.abs(b))); }

// ── Balance Equation (Gaussian elimination) ────────────
function balanceEquation(reactants, products) {
  const allFormulas = [...reactants, ...products];
  const allParsed = allFormulas.map(f => parseFormula(f));
  const elementSet = new Set();
  allParsed.forEach(p => Object.keys(p).forEach(e => elementSet.add(e)));
  const elements = [...elementSet];

  const n = allFormulas.length;
  const m = elements.length;

  const matrix = [];
  for (let i = 0; i < m; i++) {
    const row = [];
    for (let j = 0; j < n; j++) {
      const sign = j < reactants.length ? 1 : -1;
      row.push(sign * (allParsed[j][elements[i]] || 0));
    }
    matrix.push(row);
  }

  const A = matrix.map(row => [...row.slice(0, n - 1), -row[n - 1]]);

  let pivotRow = 0;
  const pivotCols = [];
  for (let col = 0; col < n - 1 && pivotRow < m; col++) {
    let maxRow = pivotRow;
    for (let r = pivotRow + 1; r < m; r++) if (Math.abs(A[r][col]) > Math.abs(A[maxRow][col])) maxRow = r;
    if (Math.abs(A[maxRow][col]) < 1e-10) continue;
    [A[pivotRow], A[maxRow]] = [A[maxRow], A[pivotRow]];
    const piv = A[pivotRow][col];
    for (let c = 0; c < n; c++) A[pivotRow][c] /= piv;
    for (let r = 0; r < m; r++) {
      if (r === pivotRow) continue;
      const factor = A[r][col];
      for (let c = 0; c < n; c++) A[r][c] -= factor * A[pivotRow][c];
    }
    pivotCols.push(col);
    pivotRow++;
  }

  const x = new Array(n).fill(0);
  x[n - 1] = 1;
  for (let i = pivotCols.length - 1; i >= 0; i--) {
    const col = pivotCols[i];
    let val = A[i][n - 1];
    for (let j = col + 1; j < n - 1; j++) val -= A[i][j] * x[j];
    x[col] = val;
  }

  const scale = 10000;
  let intX = x.map(v => Math.round(v * scale));
  const g = gcdArray(intX.map(Math.abs));
  intX = intX.map(v => v / g);

  if (intX.some(v => v <= 0)) {
    throw new Error('균형을 맞추기 어려운 반응식입니다. 반응물/생성물을 확인해주세요.');
  }

  for (let i = 0; i < m; i++) {
    let sum = 0;
    for (let j = 0; j < n; j++) {
      const sign = j < reactants.length ? 1 : -1;
      sum += sign * intX[j] * (allParsed[j][elements[i]] || 0);
    }
    if (Math.abs(sum) > 0.5) throw new Error('원소 보존 법칙을 만족할 수 없습니다. 반응식을 확인해주세요.');
  }

  return { coefficients: intX, elements, parsed: allParsed };
}

function renderEquation(reactants, products, coefficients) {
  const rParts = reactants.map((f, i) => {
    const c = coefficients[i];
    return `${c > 1 ? `<span class="coeff">${c}</span>` : ''}${formatFormula(f)}`;
  });
  const pStart = reactants.length;
  const pParts = products.map((f, i) => {
    const c = coefficients[pStart + i];
    return `${c > 1 ? `<span class="coeff">${c}</span>` : ''}${formatFormula(f)}`;
  });
  return rParts.join('<span class="plus"> + </span>') +
    '<span class="arrow"> → </span>' +
    pParts.join('<span class="plus"> + </span>');
}

function formatFormula(f) {
  return f.replace(/(\d+)/g, '<sub>$1</sub>');
}

function detectReactionType(reactants, products) {
  const tags = [];
  const all = [...reactants, ...products];

  if (products.some(p => /H2O/.test(p)) && reactants.some(r => /O2/.test(r))) tags.push({ label: '연소 반응', cls: 'blue' });
  if (reactants.length === 1 && products.length >= 2) tags.push({ label: '분해 반응', cls: 'green' });
  if (reactants.length >= 2 && products.length === 1) tags.push({ label: '합성 반응', cls: 'green' });
  if (all.some(f => /HCl|H2SO4|HNO3|NaOH|KOH|Ca\(OH\)2/.test(f))) tags.push({ label: '산염기 반응', cls: '' });

  const elements = all.flatMap(f => { try { return Object.keys(parseFormula(f)); } catch { return []; } });
  if (new Set(elements.filter(e => ['Fe','Cu','Zn','Al','Na','K','Mg','Mn','Ag'].includes(e))).size > 0 && reactants.some(r => /O2/.test(r)))
    tags.push({ label: '산화환원', cls: '' });

  if (tags.length === 0) tags.push({ label: '일반 반응', cls: 'blue' });
  return tags;
}


// ═══════════════════════════════════════════════════════
// BALANCER TAB
// ═══════════════════════════════════════════════════════

let reactantCount = 1;
let productCount  = 1;

function createCompoundInput(groupId, cls, idPrefix, idx) {
  const wrap = document.createElement('div');
  wrap.className = 'compound-input-wrap';
  wrap.innerHTML = `
    <span class="separator-plus" ${idx === 0 ? 'style="display:none"' : ''}>+</span>
    <input type="text" class="compound-input ${cls}" placeholder="화학식" id="${idPrefix}${idx}" />
  `;
  return wrap;
}

document.getElementById('addReactant').addEventListener('click', () => {
  const group = document.getElementById('reactantsGroup');
  const wrap = createCompoundInput('reactantsGroup', 'reactant-input', 'r', reactantCount);
  group.appendChild(wrap);
  reactantCount++;
  wrap.querySelector('input').focus();
});

document.getElementById('addProduct').addEventListener('click', () => {
  const group = document.getElementById('productsGroup');
  const wrap = createCompoundInput('productsGroup', 'product-input', 'p', productCount);
  group.appendChild(wrap);
  productCount++;
  wrap.querySelector('input').focus();
});

function getInputValues(selector) {
  return [...document.querySelectorAll(selector)]
    .map(el => el.value.trim())
    .filter(v => v.length > 0);
}

function showResult(reactants, products, coefficients) {
  const resultCard = document.getElementById('resultCard');
  const errorCard  = document.getElementById('errorCard');
  resultCard.classList.remove('hidden');
  errorCard.classList.add('hidden');

  document.getElementById('balancedEquation').innerHTML = renderEquation(reactants, products, coefficients);

  const tags = detectReactionType(reactants, products);
  document.getElementById('reactionMeta').innerHTML = tags.map(t =>
    `<span class="meta-badge ${t.cls}">${t.label}</span>`).join('');

  const tbody = document.getElementById('coeffTableBody');
  tbody.innerHTML = '';
  const all = [...reactants, ...products];
  all.forEach((f, i) => {
    const role = i < reactants.length ? '반응물' : '생성물';
    const roleCls = i < reactants.length ? 'role-reactant' : 'role-product';
    let mw = '-';
    try { mw = calcMW(f).toFixed(2); } catch {}
    tbody.innerHTML += `
      <tr>
        <td><span style="font-family:var(--mono)">${formatFormula(f)}</span></td>
        <td><span class="${roleCls}">${role}</span></td>
        <td><span class="coeff-num">${coefficients[i]}</span></td>
        <td>${mw}</td>
      </tr>`;
  });

  // Show elements used with links back to periodic table
  const usedElements = new Set();
  all.forEach(f => {
    try {
      Object.keys(parseFormula(f)).forEach(e => usedElements.add(e));
    } catch {}
  });
  const elemBadges = [...usedElements].map(sym => {
    const el = ELEMENTS.find(e => e.sym === sym);
    if (!el) return '';
    const catColor = CAT_COLORS[el.cat];
    return `<span class="element-used-badge" style="background:${catColor.bg};border-color:${catColor.border};color:${catColor.text}" data-z="${el.z}" title="${el.name} (${el.nameEn}) - 클릭하면 상세정보">${el.sym} <small>${el.name}</small></span>`;
  }).join('');
  document.getElementById('resultElementsUsed').innerHTML = elemBadges
    ? `<div class="used-elements-section"><span class="used-el-label">관련 원소:</span>${elemBadges}</div>`
    : '';

  // Add click handlers to element badges
  document.querySelectorAll('.element-used-badge').forEach(badge => {
    badge.addEventListener('click', () => {
      const el = ELEMENTS.find(e => e.z === parseInt(badge.dataset.z));
      if (el) showElementDetail(el);
    });
  });
}

function showError(msg) {
  document.getElementById('resultCard').classList.add('hidden');
  const errorCard = document.getElementById('errorCard');
  errorCard.classList.remove('hidden');
  document.getElementById('errorMsg').textContent = msg;
}

document.getElementById('balanceBtn').addEventListener('click', () => {
  const reactants = getInputValues('.reactant-input');
  const products  = getInputValues('.product-input');
  if (reactants.length === 0 || products.length === 0) {
    showError('반응물과 생성물을 모두 입력해주세요.');
    return;
  }
  try {
    const { coefficients } = balanceEquation(reactants, products);
    showResult(reactants, products, coefficients);
  } catch (e) {
    showError(e.message);
  }
});

document.getElementById('clearBtn').addEventListener('click', () => {
  document.getElementById('reactantsGroup').innerHTML = '<div class="compound-input-wrap"><input type="text" class="compound-input reactant-input" placeholder="예: H2" id="r0" /></div>';
  document.getElementById('productsGroup').innerHTML  = '<div class="compound-input-wrap"><input type="text" class="compound-input product-input"  placeholder="예: H2O" id="p0" /></div>';
  reactantCount = 1; productCount = 1;
  document.getElementById('resultCard').classList.add('hidden');
  document.getElementById('errorCard').classList.add('hidden');
});

// Quick examples
document.querySelectorAll('.quick-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const [rPart, pPart] = chip.dataset.eq.split('|');
    const rs = rPart.split(',');
    const ps = pPart.split(',');
    document.getElementById('clearBtn').click();
    rs.forEach((f, i) => {
      if (i > 0) document.getElementById('addReactant').click();
      document.querySelector(`#r${i}`) && (document.querySelector(`#r${i}`).value = f);
    });
    ps.forEach((f, i) => {
      if (i > 0) document.getElementById('addProduct').click();
      document.querySelector(`#p${i}`) && (document.querySelector(`#p${i}`).value = f);
    });
    document.getElementById('balanceBtn').click();
  });
});


// ═══════════════════════════════════════════════════════
// MOLAR TAB
// ═══════════════════════════════════════════════════════

let currentMW = null;

document.getElementById('calcMWBtn').addEventListener('click', () => {
  const formula = document.getElementById('molarFormula').value.trim();
  if (!formula) return;
  try {
    const mw = calcMW(formula);
    currentMW = mw;
    document.getElementById('mwValue').textContent = mw.toFixed(3);

    // Show composition breakdown
    const parsed = parseFormula(formula);
    const compDiv = document.getElementById('mwComposition');
    compDiv.classList.remove('hidden');
    let compHTML = '<div class="comp-title">원소 구성</div><div class="comp-bars">';
    const entries = Object.entries(parsed);
    entries.forEach(([sym, cnt]) => {
      const w = ATOMIC_WEIGHTS[sym] * cnt;
      const pct = (w / mw * 100).toFixed(1);
      const el = ELEMENTS.find(e => e.sym === sym);
      const catColor = el ? CAT_COLORS[el.cat] : { solid: '#00e5ff' };
      compHTML += `
        <div class="comp-bar-row" data-z="${el ? el.z : 0}">
          <span class="comp-sym" style="color:${catColor.text || catColor.solid}">${sym}</span>
          <div class="comp-bar-track">
            <div class="comp-bar-fill" style="width:${pct}%;background:${catColor.solid}"></div>
          </div>
          <span class="comp-pct">${pct}%</span>
        </div>`;
    });
    compHTML += '</div>';
    compDiv.innerHTML = compHTML;

    // Click on composition rows to see element detail
    compDiv.querySelectorAll('.comp-bar-row').forEach(row => {
      row.style.cursor = 'pointer';
      row.addEventListener('click', () => {
        const el = ELEMENTS.find(e => e.z === parseInt(row.dataset.z));
        if (el) showElementDetail(el);
      });
    });
  } catch (e) {
    document.getElementById('mwValue').textContent = '오류';
    currentMW = null;
    document.getElementById('mwComposition').classList.add('hidden');
  }
});

document.getElementById('massToMol').addEventListener('click', () => {
  if (!currentMW) { alert('먼저 분자량을 계산해주세요!'); return; }
  const mass = parseFloat(document.getElementById('massInput').value);
  if (isNaN(mass)) { alert('질량을 입력해주세요!'); return; }
  document.getElementById('molInput').value = (mass / currentMW).toFixed(4);
});

document.getElementById('molToMass').addEventListener('click', () => {
  if (!currentMW) { alert('먼저 분자량을 계산해주세요!'); return; }
  const mol = parseFloat(document.getElementById('molInput').value);
  if (isNaN(mol)) { alert('몰수를 입력해주세요!'); return; }
  document.getElementById('massInput').value = (mol * currentMW).toFixed(4);
});

document.getElementById('calcMolecules').addEventListener('click', () => {
  const mol = parseFloat(document.getElementById('molForMolecule').value);
  if (isNaN(mol)) { document.getElementById('avValue').textContent = '-'; return; }
  const n = mol * 6.022e23;
  document.getElementById('avValue').textContent = toSci(n);
});

document.getElementById('calcVolume').addEventListener('click', () => {
  const mol = parseFloat(document.getElementById('molForVolume').value);
  if (isNaN(mol)) { document.getElementById('volValue').textContent = '-'; return; }
  document.getElementById('volValue').textContent = (mol * 22.4).toFixed(3);
});

function toSci(n) {
  if (n === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(n)));
  const mantissa = (n / Math.pow(10, exp)).toFixed(3);
  return `${mantissa} × 10^${exp}`;
}


// ═══════════════════════════════════════════════════════
// EXAMPLES TAB
// ═══════════════════════════════════════════════════════

const EXAMPLES = [
  { cat:'combustion',    name:'수소 연소',           eq:'2H₂ + O₂ → 2H₂O',                raw:'H2,O2|H2O',             desc:'수소가 산소와 반응하여 물을 생성. 연료전지의 핵심 반응' },
  { cat:'combustion',    name:'메테인 연소',         eq:'CH₄ + 2O₂ → CO₂ + 2H₂O',         raw:'CH4,O2|CO2,H2O',        desc:'천연가스의 주성분인 메테인의 완전 연소' },
  { cat:'combustion',    name:'프로페인 연소',       eq:'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O',       raw:'C3H8,O2|CO2,H2O',       desc:'LPG의 주성분 프로페인의 완전 연소' },
  { cat:'combustion',    name:'탄소 연소',           eq:'C + O₂ → CO₂',                    raw:'C,O2|CO2',              desc:'탄소의 완전 연소. 불완전 연소 시 CO 생성' },
  { cat:'synthesis',     name:'암모니아 합성 (하버법)', eq:'N₂ + 3H₂ → 2NH₃',              raw:'N2,H2|NH3',             desc:'질소와 수소로 암모니아를 합성. 비료 산업의 핵심' },
  { cat:'synthesis',     name:'철 산화',             eq:'4Fe + 3O₂ → 2Fe₂O₃',              raw:'Fe,O2|Fe2O3',           desc:'철이 공기 중 산소와 반응하여 산화철(녹) 생성' },
  { cat:'synthesis',     name:'알루미늄 산화',       eq:'4Al + 3O₂ → 2Al₂O₃',              raw:'Al,O2|Al2O3',           desc:'알루미늄이 산소와 반응. 알루마이트 표면처리에 응용' },
  { cat:'synthesis',     name:'염화나트륨 생성',     eq:'2Na + Cl₂ → 2NaCl',               raw:'Na,Cl2|NaCl',           desc:'나트륨과 염소가 반응하여 소금(NaCl) 생성' },
  { cat:'decomposition', name:'물 전기분해',         eq:'2H₂O → 2H₂ + O₂',                raw:'H2O|H2,O2',             desc:'전기에너지를 이용해 물을 수소와 산소로 분해' },
  { cat:'decomposition', name:'탄산칼슘 분해',       eq:'CaCO₃ → CaO + CO₂',               raw:'CaCO3|CaO,CO2',         desc:'석회석 가열 시 분해. 시멘트 제조의 핵심 반응' },
  { cat:'decomposition', name:'과산화수소 분해',     eq:'2H₂O₂ → 2H₂O + O₂',              raw:'H2O2|H2O,O2',           desc:'과산화수소가 물과 산소로 분해. 촉매로 MnO₂ 사용' },
  { cat:'acidbase',      name:'염산 + 수산화나트륨', eq:'HCl + NaOH → NaCl + H₂O',         raw:'HCl,NaOH|NaCl,H2O',    desc:'강산 + 강염기 중화 반응. 이온 반응: H⁺ + OH⁻ → H₂O' },
  { cat:'acidbase',      name:'황산 + 수산화나트륨', eq:'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O',  raw:'H2SO4,NaOH|Na2SO4,H2O',desc:'황산(이양성자산)과 수산화나트륨의 중화 반응' },
  { cat:'acidbase',      name:'이산화탄소 + 물',     eq:'CO₂ + H₂O → H₂CO₃',               raw:'CO2,H2O|H2CO3',         desc:'탄산 생성 반응. 탄산음료, 빗물의 약산성 원인' },
  { cat:'redox',         name:'아연 + 염산',         eq:'Zn + 2HCl → ZnCl₂ + H₂',          raw:'Zn,HCl|ZnCl2,H2',      desc:'아연이 산화되고 수소 이온이 환원되는 산화환원 반응' },
  { cat:'redox',         name:'아이오딘화 칼륨 + 염소', eq:'2KI + Cl₂ → 2KCl + I₂',        raw:'KI,Cl2|KCl,I2',         desc:'염소가 아이오딘화 이온을 산화시켜 아이오딘 생성' },
  { cat:'precipitation', name:'황산바륨 침전',       eq:'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl', raw:'BaCl2,Na2SO4|BaSO4,NaCl',desc:'바륨 이온과 황산 이온이 반응하여 흰색 침전 생성' },
  { cat:'precipitation', name:'염화은 침전',         eq:'AgNO₃ + NaCl → AgCl↓ + NaNO₃',    raw:'AgNO3,NaCl|AgCl,NaNO3', desc:'은 이온과 염화 이온의 반응. 할로겐화은 생성 반응' },
];

const CAT_EX_LABELS = {
  combustion:'연소', synthesis:'합성', decomposition:'분해',
  acidbase:'산염기', redox:'산화환원', precipitation:'침전'
};
const CAT_EX_LINES = {
  combustion:'#ef4444', synthesis:'#10b981', decomposition:'#f59e0b',
  acidbase:'#00e5ff', redox:'#7c3aed', precipitation:'#3b82f6'
};

function renderExamples(cat) {
  const grid = document.getElementById('examplesGrid');
  const filtered = cat === 'all' ? EXAMPLES : EXAMPLES.filter(e => e.cat === cat);
  grid.innerHTML = filtered.map(ex => `
    <div class="example-card" style="--accent-line:${CAT_EX_LINES[ex.cat]}" data-raw="${ex.raw}">
      <span class="ex-cat cat-ex-${ex.cat}">${CAT_EX_LABELS[ex.cat]}</span>
      <div class="ex-name">${ex.name}</div>
      <div class="ex-equation">${ex.eq}</div>
      <div class="ex-desc">${ex.desc}</div>
      <div class="ex-load-btn">⚖️ 균형맞추기 탭에서 열기 →</div>
    </div>
  `).join('');

  grid.querySelectorAll('.example-card').forEach(card => {
    card.addEventListener('click', () => {
      const raw = card.dataset.raw;
      document.getElementById('tab-balancer').click();
      const chip = document.querySelector(`.quick-chip[data-eq="${raw}"]`);
      if (chip) {
        chip.click();
      } else {
        const [rPart, pPart] = raw.split('|');
        const rs = rPart.split(',');
        const ps = pPart.split(',');
        document.getElementById('clearBtn').click();
        rs.forEach((f, i) => {
          if (i > 0) document.getElementById('addReactant').click();
          const inp = document.querySelector(`#r${i}`);
          if (inp) inp.value = f;
        });
        ps.forEach((f, i) => {
          if (i > 0) document.getElementById('addProduct').click();
          const inp = document.querySelector(`#p${i}`);
          if (inp) inp.value = f;
        });
        document.getElementById('balanceBtn').click();
      }
    });
  });
}

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderExamples(chip.dataset.cat);
  });
});

renderExamples('all');
