/**
 * app.js — 分子ペアリング・ラボ メインアプリケーション
 */

(function () {
  'use strict';

  // ─── DOM 参照 ─────────────────────────────────────────
  const input       = document.getElementById('ingredient-input');
  const datalist    = document.getElementById('ingredient-list');
  const analyzeBtn  = document.getElementById('analyze-btn');
  const chips       = document.querySelectorAll('.chip');
  const scanBar     = document.getElementById('scan-bar');
  const welcome     = document.getElementById('welcome');
  const freeResults = document.getElementById('free-results');
  const resultTitle = document.getElementById('result-title');
  const cardsGrid   = document.getElementById('cards-grid');
  const premGate    = document.getElementById('premium-gate');
  const michelinPre = document.getElementById('michelin-preview');
  const errorMsg    = document.getElementById('error-msg');
  const consultLink = document.getElementById('consult-link');
  const canvas      = document.getElementById('bg-canvas');
  const ctx         = canvas ? canvas.getContext('2d') : null;

  // ─── datalist に食材一覧を登録 ────────────────────────
  function populateDatelist() {
    const db = window.IngredientDB;
    if (!db) return;
    for (const name of Object.keys(db)) {
      const opt = document.createElement('option');
      opt.value = name;
      datalist.appendChild(opt);
    }
  }

  // ─── Canvas 背景 粒子エフェクト ──────────────────────
  const particles = [];
  const MAX_DIST  = 120;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles.length = 0;
    const count = Math.min(55, Math.floor((canvas.width * canvas.height) / 18000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r:  Math.random() * 2 + 1,
      });
    }
  }

  function drawParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width)  p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(201,168,76,0.5)';
      ctx.fill();
    }

    // 近い粒子同士を線で結ぶ
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(201,168,76,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawParticles);
  }

  // ─── 分析実行 ─────────────────────────────────────────
  function analyze(ingredientName) {
    const name = ingredientName.trim();

    hideError();

    if (!name) {
      showError('食材名を入力してください。');
      return;
    }

    if (!window.IngredientDB[name]) {
      showError(`「${name}」はデータベースに登録されていません。`);
      return;
    }

    // スキャンライン表示
    welcome.classList.add('hidden');
    freeResults.classList.add('hidden');
    premGate.classList.add('hidden');
    scanBar.classList.remove('hidden');
    analyzeBtn.disabled = true;

    setTimeout(() => {
      scanBar.classList.add('hidden');
      analyzeBtn.disabled = false;

      const pairings = window.PairingEngine.topPairings(name, 10);
      renderResults(name, pairings);
    }, 600);
  }

  // ─── 結果レンダリング ─────────────────────────────────
  function renderResults(name, pairings) {
    const top3 = pairings.slice(0, 3);

    // タイトル
    resultTitle.textContent = `${name} のペアリング候補`;

    // カード生成
    cardsGrid.innerHTML = '';
    top3.forEach((p, i) => {
      const card = buildCard(p, i + 1);
      cardsGrid.appendChild(card);
    });

    freeResults.classList.remove('hidden');

    // スコアバーをアニメーション
    requestAnimationFrame(() => {
      cardsGrid.querySelectorAll('.score-fill').forEach(el => {
        el.style.width = el.dataset.score + '%';
      });
    });

    // プレミアムプレビュー生成
    renderPremium(name, pairings);
    freeResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function buildCard(pairing, rank) {
    const card = document.createElement('article');
    card.className = 'pair-card';

    const gradeLabel = window.PairingEngine.grade(pairing.score);
    const scorePercent = Math.min(pairing.score * 2, 100); // 50点満点→100%換算

    const aromaHTML = pairing.shared.slice(0, 4).map(a =>
      `<span class="aroma-tag">${a}</span>`
    ).join('');

    card.innerHTML = `
      <div class="card-rank">RANK #${rank} · MCS</div>
      <div class="card-name">${pairing.name}</div>
      <div class="score-bar-wrap">
        <div class="score-label">
          <span class="score-key">架橋分子スコア — ${gradeLabel}</span>
          <span class="score-val">${pairing.score}</span>
        </div>
        <div class="score-track">
          <div class="score-fill" data-score="${scorePercent}" style="width:0%"></div>
        </div>
      </div>
      <div class="aroma-tags">${aromaHTML || '<span class="aroma-tag">共通成分なし</span>'}</div>
    `;

    return card;
  }

  // ─── プレミアムプレビュー ─────────────────────────────
  function renderPremium(name, pairings) {
    const top = pairings[0];
    const grade = top ? window.PairingEngine.grade(top.score) : '—';
    const sharedStr = top && top.shared.length > 0
      ? top.shared.slice(0, 3).join('、')
      : '共通成分なし';

    const preview = `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  分子ペアリング完全レポート — ${name}
  Molecular Compatibility Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ■ エグゼクティブサマリー

  ${name}の揮発性香気成分（VOC）プロファイルを解析した結果、
  「${top ? top.name : '—'}」との架橋分子スコアが最高値を記録。
  共通成分: ${sharedStr}

  相性グレード: ${grade}

  ■ トップ10完全ランキング

${pairings.map((p, i) =>
  `  ${String(i + 1).padStart(2, ' ')}. ${p.name.padEnd(8, '　')} MCS ${String(p.score).padStart(3, ' ')}  [${p.shared.slice(0, 2).join(' / ') || '—'}]`
).join('\n')}

  ■ ミシュランスタイル料理提案

  ${name} × ${top ? top.name : '—'}

  共通する ${sharedStr} が生み出すアロマブリッジを活かし、
  シンプルな調理法で香気の共鳴を最大化する一皿。

  ■ シェフへの推奨事項

  · 調理温度は70℃以下を推奨（揮発成分の保持）
  · 提供直前に${name}を加えることで香気の頂点を演出
  · ペアリングワイン: アロマ型の白ワインまたは純米吟醸

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Bernard Lahousse フードペアリング理論準拠
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    michelinPre.textContent = preview;

    // メールリンクに食材名を埋め込む
    if (consultLink) {
      const subject = encodeURIComponent(`個別診断申込: ${name}`);
      const body    = encodeURIComponent(`食材名: ${name}\n\n【ご要望など】\n`);
      consultLink.href = `mailto:spiderclimb04@gmail.com?subject=${subject}&body=${body}`;
    }

    premGate.classList.remove('hidden');
  }

  // ─── エラー表示 ────────────────────────────────────────
  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
  }

  function hideError() {
    errorMsg.classList.add('hidden');
    errorMsg.textContent = '';
  }

  // ─── イベント ──────────────────────────────────────────
  analyzeBtn.addEventListener('click', () => analyze(input.value));

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') analyze(input.value);
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const name = chip.dataset.ingredient;
      input.value = name;
      analyze(name);
    });
  });

  // ─── 初期化 ───────────────────────────────────────────
  function init() {
    populateDatelist();

    if (canvas && ctx) {
      resizeCanvas();
      initParticles();
      drawParticles();
      window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
