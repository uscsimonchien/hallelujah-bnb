(() => {
  const VERSION = '20261005-0245';

  const photoMap = {
    'Hispeed 單人床墊－含打氣': `assets/images/rental_hispeed_single_hd.png?v=${VERSION}`,
    'Hispeed 雙人床墊－含打氣': `assets/images/rental_hispeed_double_hd.png?v=${VERSION}`,
    '單人奶酪床墊－含打氣': `assets/images/rental_cheese_single_hd.png?v=${VERSION}`,
    '雙人奶酪床墊－含打氣': `assets/images/rental_cheese_double_hd.png?v=${VERSION}`,
    '充氣帳篷': `assets/images/rental_inflatable_tent_hd.png?v=${VERSION}`
  };

  const applyCorrectRentalPhotos = () => {
    document.querySelectorAll('.rental-photo-window img').forEach((img) => {
      const src = photoMap[img.alt];
      if (!src) return;
      img.src = src;
      img.loading = 'eager';
      img.decoding = 'async';
      img.style.imageRendering = 'auto';
    });
  };

  const cardHtml = ({ image, alt, kicker, title, desc, rent, deposit, qty = '1' }) => `
    <article class="activity-card rental-product-card">
      <div class="rental-photo-window">${image?`<img src="${image}" alt="${alt}" loading="eager" decoding="async">`:`<div style="display:grid;place-items:center;height:100%;min-height:120px;color:#66776b">實品照片待補</div>`}</div>
      <div class="body">
        <div class="kicker">${kicker}</div><h3>${title}</h3><p class="desc">${desc}</p>
        <div class="rental-product-meta"><span class="rental-chip">數量：${qty}</span><span class="rental-chip">單日／每晚</span></div>
        <div class="rental-price-row"><div><small>固定租金</small><strong>NT$${rent}</strong></div><div class="rental-deposit">押金<br>NT$${deposit}</div></div>
      </div>
    </article>`;

  const ensureFurnitureStyles = () => {
    if (document.getElementById('furnitureRentalStyle')) return;
    const style = document.createElement('style');
    style.id = 'furnitureRentalStyle';
    style.textContent = `
      .furniture-combo-window{position:relative!important;display:block!important;background:#f8f4ea!important;overflow:hidden}
      .furniture-combo-window .combo-table{position:absolute!important;right:1%!important;bottom:2%!important;width:72%!important;height:72%!important;object-fit:contain!important;background:transparent!important}
      .furniture-combo-window .combo-chair{position:absolute!important;left:1%!important;bottom:4%!important;width:44%!important;height:58%!important;object-fit:contain!important;background:transparent!important;z-index:2}
      .furniture-combo-badge{position:absolute;left:14px;top:14px;z-index:3;padding:8px 12px;border-radius:999px;background:#234f40;color:#fff;font-size:13px;font-weight:900;box-shadow:0 5px 14px rgba(0,0,0,.14)}
    `;
    document.head.appendChild(style);
  };

  const ensureFurnitureCards = () => {
    const grid = document.querySelector('#rentalCardGridV2 .rental-product-grid');
    if (!grid) return;
    ensureFurnitureStyles();

    const items = [
      {
        title:'克米特露營椅', image:`assets/images/rental-kermit-chair.png?v=${VERSION}`, alt:'克米特露營椅',
        kicker:'KERMIT CAMPING CHAIR', desc:'仿木紋鋁合金骨架、高磅數牛津布，含椅腳防滑耐磨保護套。',
        rent:'100', deposit:'300', qty:'4'
      },
      {
        title:'120cm 升降蛋捲桌', image:`assets/images/rental-roll-table.png?v=${VERSION}`, alt:'120cm 升降蛋捲桌',
        kicker:'120CM ADJUSTABLE ROLL TABLE', desc:'20片木紋鋁合金面板，可調高度 55–80cm，附置物網兜與收納袋。',
        rent:'200', deposit:'500', qty:'1'
      }
    ];

    items.forEach((item) => {
      const existing = [...grid.querySelectorAll('.rental-product-card')].find((card) => card.querySelector('h3')?.textContent.trim() === item.title);
      if (!existing) grid.insertAdjacentHTML('beforeend', cardHtml(item));
    });

    const setTitle = '經典桌椅組（1桌4椅）';
    const setExisting = [...grid.querySelectorAll('.rental-product-card')].find((card) => card.querySelector('h3')?.textContent.trim() === setTitle);
    if (!setExisting) {
      grid.insertAdjacentHTML('beforeend', `
        <article class="activity-card rental-product-card">
          <div class="rental-photo-window furniture-combo-window">
            <span class="furniture-combo-badge">1 桌＋4 椅</span>
            <img class="combo-table" src="assets/images/rental-roll-table.png?v=${VERSION}" alt="經典桌椅組蛋捲桌" loading="eager" decoding="async">
            <img class="combo-chair" src="assets/images/rental-kermit-chair.png?v=${VERSION}" alt="經典桌椅組克米特椅" loading="eager" decoding="async">
          </div>
          <div class="body">
            <div class="kicker">CLASSIC TABLE & CHAIR SET</div><h3>${setTitle}</h3>
            <p class="desc">120cm 升降蛋捲桌 × 1＋克米特露營椅 × 4，適合家庭露營、烤肉與戶外聚餐。</p>
            <div class="rental-product-meta"><span class="rental-chip">數量：1 套</span><span class="rental-chip">單日／每晚</span></div>
            <div class="rental-price-row"><div><small>固定租金</small><strong>NT$500</strong></div><div class="rental-deposit">押金<br>NT$1,500</div></div>
          </div>
        </article>`);
    }
  };

  const ensureFurnitureDamageRules = () => {
    if (document.getElementById('furnitureDamageRules')) return;
    const damageBox = document.querySelector('.damage-box');
    if (!damageBox) return;
    damageBox.insertAdjacentHTML('beforebegin', `
      <div id="furnitureDamageRules">
        <div class="fee-title">
          <div><div class="kicker">TABLE & CHAIR DAMAGE / CLEANING</div><h2 class="title" style="font-size:34px">桌椅類「特殊清潔與損壞扣抵」固定收費標準</h2></div>
          <span class="fee-alert">自押金扣抵</span>
        </div>
        <div class="rental-table-wrap"><table class="rental-table">
          <thead><tr><th>狀況項目</th><th>說明與處理工序</th><th>固定扣抵費用（NT$）</th></tr></thead>
          <tbody>
            <tr><td>重度泥濘／醬汁重度油污</td><td>椅面沾附重泥、烤肉醬汁、紅酒等深色液體未清，需專人拆洗刷曬</td><td><strong>NT$100／張（桌／椅同價）</strong></td></tr>
            <tr><td>火星燒破／椅布穿刺</td><td>焚火台火星燙破洞、銳物割破椅布（需更換布套）</td><td><strong>NT$300／張</strong></td></tr>
            <tr><td>配件遺失</td><td>蛋捲桌底層置物網袋、桌子外袋、椅子收納袋遺失</td><td><strong>NT$150／件</strong></td></tr>
            <tr><td>椅腳耐磨套遺失</td><td>黑色椅腳防磨保護套脫落遺失</td><td><strong>NT$50／個</strong></td></tr>
            <tr><td>骨架變形斷裂（嚴重毀損）</td><td>超重乘坐、踩踏導致椅架折斷，或桌板變形無法捲收（整件報廢）</td><td><strong>椅子：NT$600／張<br>蛋捲桌：NT$1,200／張</strong></td></tr>
          </tbody>
        </table></div>
      </div>`);
  };

  const ensureElectricHeaterCard = () => {
    const grid = document.querySelector('#rentalCardGridV2 .rental-product-grid');
    if (!grid || [...grid.querySelectorAll('h3')].some(h => h.textContent.includes('露營電暖爐'))) return;
    const article = document.createElement('article');
    article.className = 'activity-card rental-product-card';
    article.innerHTML = '<div class="rental-photo-window"><img src="assets/images/electric-heater.png?v=20261118" alt="露營電暖爐與攜帶收納包" loading="lazy" decoding="async"></div><div class="body"><div class="kicker">PORTABLE ELECTRIC HEATER</div><h3>露營電暖爐</h3><p class="desc">輕巧便攜，附收納包。須確認營位電力與安全使用條件；使用時保持通風及遠離易燃物。</p><div class="rental-product-meta"><span class="rental-chip">每台每晚</span><span class="rental-chip">可出租 2 台</span></div><div class="rental-price-row"><div><small>租借費</small><strong>NT$200</strong></div><div class="rental-deposit">押金<br>待確認</div></div></div>';
    grid.appendChild(article);
  };
  const ensureLivingTentCard = () => {
    const grid=document.querySelector('#rentalCardGridV2 .rental-product-grid');
    if(!grid||[...grid.querySelectorAll('h3')].some(h=>h.textContent.includes('3×3公尺客廳帳')))return;
    const card=document.createElement('article');
    card.className='activity-card rental-product-card';
    card.innerHTML='<div class="rental-photo-window"><img src="assets/images/living-tent-3x3.png?v=20261118" alt="3×3公尺客廳帳尺寸示意圖" loading="lazy" decoding="async"></div><div class="body"><div class="kicker">LIVING TENT RENTAL</div><h3>3×3公尺客廳帳</h3><p class="desc">長3公尺、寬3公尺、高約2.7公尺；適合露營休憩使用。</p><div class="rental-product-meta"><span class="rental-chip">每晚租借</span><span class="rental-chip">數量：2 組</span></div><div class="rental-price-row"><div><small>每組每晚租金</small><strong>NT$500</strong></div><div class="rental-deposit">押金<br>待確認</div></div></div>';
    grid.appendChild(card);
  };
  const ensureTarpCard = () => {
    const grid=document.querySelector('#rentalCardGridV2 .rental-product-grid');
    if(!grid||[...grid.querySelectorAll('h3')].some(h=>h.textContent.includes('天幕完整套組')))return;
    const card=document.createElement('article');
    card.className='activity-card rental-product-card';
    card.innerHTML='<div class="rental-photo-window"><img src="assets/images/tarp-complete-3x6.png?v=20261118" alt="3×6公尺天幕完整套組實品圖及配件圖" loading="lazy"></div><div class="body"><div class="kicker">TARP COMPLETE KIT</div><h3>3×6公尺天幕完整套組（含地釘、固定器）</h3><p class="desc">天幕布1張、280公分天幕桿2根、4公尺營繩6條、地釘10根、天幕桿固定器2個。</p><div class="rental-product-meta"><span class="rental-chip">可出租 4 組</span><span class="rental-chip">單日／每晚</span></div><div class="rental-price-row"><div><small>每組每晚租金</small><strong>NT$600</strong></div><div class="rental-deposit">押金<br>NT$1,000</div></div><div style="margin-top:10px;padding:13px;border-radius:12px;border:1px solid #c9dfcb;background:#f4faf2"><div style="font-size:14px;font-weight:800;color:#24533c">🛠️ 加購幫忙搭設</div><div style="margin-top:5px;color:#234937;font-weight:800;font-size:20px">NT$1,000 <span style="font-size:12px">／組／次</span></div><p style="margin:6px 0 0;font-size:12px;line-height:1.7">非必選；每組搭設一次收費，租幾晚都不重複計費。預訂時可選擇，最多4組。</p></div></div>';
    grid.appendChild(card);
  };
  const ensureG40Cards = () => {
    const grid = document.querySelector('#rentalCardGridV2 .rental-product-grid');
    if (!grid) return;
    const items = [
      { title:'G40 LED 氣氛燈串', image:`assets/images/g40_string_lights.png?v=${VERSION}`, alt:'G40 LED 氣氛燈串', kicker:'G40 LED STRING LIGHTS', desc:'總長約 7.6 米、25 顆暖黃光 LED 燈泡，附防撞收納袋。適合露營、車宿與戶外聚會營造溫暖氣氛。', rent:'100', deposit:'200', qty:'最多 10 組' },
      { title:'動力延長線組', image:`assets/images/g40_extension_cable.png?v=20261210-extension-original-photo`, alt:'動力延長線組', kicker:'POWER EXTENSION CABLE SET', desc:'5米／10米動力延長線，依現場使用需求提供規格。可單獨租借，不含燈串。', rent:'100', deposit:'300' }
    ];
    items.forEach((item) => {
      const existing = [...grid.querySelectorAll('.rental-product-card')].find((card) => card.querySelector('h3')?.textContent.trim() === item.title);
      if (!existing) { grid.insertAdjacentHTML('beforeend', cardHtml(item)); return; }
      const img = existing.querySelector('.rental-photo-window img');
      if (img) { img.src=item.image; img.alt=item.alt; img.loading='eager'; img.decoding='async'; }
      existing.querySelector('.desc') && (existing.querySelector('.desc').textContent=item.desc);
      if(item.title==='G40 LED 氣氛燈串'){const chip=existing.querySelector('.rental-product-meta .rental-chip');if(chip)chip.textContent='可預約最多 10 組';}
      existing.querySelector('.rental-price-row strong') && (existing.querySelector('.rental-price-row strong').textContent=`NT$${item.rent}`);
      existing.querySelector('.rental-deposit') && (existing.querySelector('.rental-deposit').innerHTML=`押金<br>NT$${item.deposit}`);
    });
  };

  const ensureG40DamageRules = () => {
    if (document.getElementById('g40DamageRules')) return;
    const damageBox = document.querySelector('.damage-box');
    if (!damageBox) return;
    damageBox.insertAdjacentHTML('beforebegin', `
      <div id="g40DamageRules">
        <div class="fee-title"><div><div class="kicker">STRING LIGHT DAMAGE & ORGANIZING</div><h2 class="title" style="font-size:34px">燈串類「損耗與未整理解結扣抵」固定收費標準</h2></div><span class="fee-alert">自押金扣抵</span></div>
        <div class="rental-table-wrap"><table class="rental-table"><thead><tr><th>狀況項目</th><th>說明與處理工序</th><th>固定扣抵費用（NT$）</th></tr></thead><tbody>
          <tr><td>單顆燈泡破裂／缺損</td><td>人為拉扯撞擊破裂或燈泡遺失</td><td><strong>NT$30／顆</strong></td></tr>
          <tr><td>嚴重打結未依序收整</td><td>歸還時揉成一團嚴重打結，需工作人員花時間拆解理線</td><td><strong>NT$50／條</strong></td></tr>
          <tr><td>電線拉扯斷裂／插頭損壞</td><td>燈串導線扯斷、銅線外露或插頭進水變形無法通電（整條報廢）</td><td><strong>NT$200／條（全額扣抵押金）</strong></td></tr>
        </tbody></table></div>
      </div>`);
  };

  const enhanceNavigation = () => {
    if (!document.getElementById('navPillStyle')) {
      const style = document.createElement('style');
      style.id = 'navPillStyle';
      style.textContent = `
        .site-header .nav-links{gap:7px!important;align-items:center}
        .site-header .nav-links a{display:inline-flex;align-items:center;justify-content:center;padding:7px 10px;border-radius:999px;background:rgba(255,255,255,.075);border:1px solid rgba(255,255,255,.16);opacity:1!important;line-height:1.25;transition:background .2s ease,color .2s ease,border-color .2s ease,transform .2s ease}
        .site-header .nav-links a:hover{background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.32);transform:translateY(-1px)}
        .site-header .nav-links a.nav-current{background:#efe4d3;color:#244537;border-color:#efe4d3;box-shadow:0 4px 14px rgba(0,0,0,.16)}
        @media(min-width:1121px) and (max-width:1260px){.site-header .nav-links{gap:5px!important}.site-header .nav-links a{padding:6px 8px;font-size:12.5px}}
      `;
      document.head.appendChild(style);
    }
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('http') && href.split('#')[0] === current) a.classList.add('nav-current');
    });
  };

  const applyAll = () => {
    applyCorrectRentalPhotos();
    ensureG40Cards(); ensureTarpCard(); ensureLivingTentCard(); ensureElectricHeaterCard();
    ensureFurnitureCards();
    ensureFurnitureDamageRules();
    ensureG40DamageRules();
    enhanceNavigation();
  };

  const run = () => { applyAll(); setTimeout(applyAll, 200); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
