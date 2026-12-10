/* 哈雷露亞民宿共用加購清單：住宿與露營同一份品項。 */
(()=>{
"use strict";
const CATALOG=[
  {
    "id": "electric_heater",
    "name": "露營電暖爐",
    "price": 200,
    "deposit": 0,
    "max": 2,
    "mode": "night",
    "category": "保暖設備",
    "unit": "台",
    "image": "assets/images/electric-heater.svg",
    "desc": "輕巧便攜電暖爐，附收納包；租金每台每晚NT$200，押金待確認；可出租2台，使用須確認供電並遵守安全規範"
  },
  {
    "id": "cassette_stove",
    "name": "卡式爐",
    "price": 200,
    "deposit": 0,
    "max": 1,
    "mode": "night",
    "category": "烤肉用品",
    "unit": "台",
    "image": "assets/images/cassette-stove.svg",
    "desc": "卡式爐本體租借每晚NT$200，瓦斯罐另購每瓶NT$80；押金待確認"
  },
  {
    "id": "butane_can_1pc",
    "name": "卡式瓦斯罐（丁烷）",
    "price": 80,
    "deposit": 0,
    "max": 10,
    "mode": "once",
    "category": "烤肉用品",
    "unit": "瓶",
    "image": "assets/images/butane-canister.png",
    "desc": "瓦斯罐每瓶NT$80，屬耗材商品，售出不退；卡式爐租金不含瓦斯罐"
  },
  {
    "id": "living_tent_3x3",
    "name": "3×3公尺客廳帳",
    "price": 500,
    "deposit": 0,
    "max": 2,
    "mode": "night",
    "category": "天幕設備",
    "unit": "組",
    "image": "assets/images/living-tent-3x3.svg",
    "desc": "尺寸3×3公尺，高約2.7公尺；租金每組每晚NT$500，共2組，押金另行確認"
  },
  {
    "id": "tail_tent_standard",
    "name": "車尾帳（一般款）",
    "price": 500,
    "deposit": 1000,
    "max": 1,
    "mode": "night",
    "category": "車宿裝備",
    "unit": "頂",
    "image": "assets/images/tailtent-standard-blue-20261203.jpeg",
    "desc": "每頂每晚 NT$500；押金 NT$1,000（另收、可退），實際借用與車輛搭配以營主確認為準"
  },
  {
    "id": "tail_tent_aladdin",
    "name": "阿拉丁車尾帳",
    "price": 1000,
    "deposit": 2000,
    "max": 1,
    "mode": "night",
    "category": "車宿裝備",
    "unit": "頂",
    "image": "assets/images/tailtent-aladdin-white-20261203.jpeg",
    "desc": "每頂每晚 NT$1,000；押金 NT$2,000（另收、可退），實際借用與車輛搭配以營主確認為準"
  },
  {
    "id": "tarp_complete_3x6",
    "name": "3×6公尺天幕完整套組",
    "price": 600,
    "deposit": 1000,
    "max": 4,
    "mode": "night",
    "category": "天幕設備",
    "unit": "組",
    "image": "assets/images/tarp-complete-3x6.svg",
    "desc": "3×6公尺天幕布1張、280公分天幕桿2根、4公尺營繩6條、地釘10根、天幕桿固定器2個"
  },
  {
    "id": "tarp_setup_3x6",
    "name": "3×6公尺天幕完整套組－幫忙搭設",
    "price": 1000,
    "deposit": 0,
    "max": 4,
    "mode": "once",
    "category": "天幕設備",
    "unit": "組",
    "image": "assets/images/tarp-complete-3x6.svg",
    "desc": "限租借3×6公尺天幕完整套組者加購；每組代搭設一次NT$1,000，不隨入住晚數重複計價"
  },
  {
    "id": "bbq_grill",
    "name": "大型美式帶蓋烤肉爐",
    "price": 1000,
    "deposit": 1000,
    "max": 1,
    "mode": "night",
    "category": "烤肉用品",
    "unit": "台",
    "image": "assets/images/bbq-grill-520.png",
    "desc": "烤爐主體與固定炭槽；不含炭精"
  },
  {
    "id": "bbq_bundle",
    "name": "BBQ 懶人套裝組",
    "price": 1500,
    "deposit": 1000,
    "max": 1,
    "mode": "night",
    "category": "烤肉用品",
    "unit": "組",
    "image": "assets/images/bbq-bundle-fireblanket-20261204.webp",
    "desc": "烤爐、炭精 2kg、烤肉夾 2 支、噴槍／火種、全新烤網 1～2 片、防火布 1 張（80×80cm），並協助生火；防火布已包含，不需另行加購"
  },
  {
    "id": "charcoal_2kg",
    "name": "炭精 2 公斤",
    "price": 150,
    "deposit": 0,
    "max": 10,
    "mode": "once",
    "category": "烤肉用品",
    "unit": "袋",
    "image": "assets/images/bbq-charcoal-420.png",
    "desc": "耗材購買，售出不退"
  },
  {
    "id": "kermit_chair",
    "name": "克米特露營椅",
    "price": 100,
    "deposit": 300,
    "max": 4,
    "mode": "night",
    "category": "桌椅與燈串",
    "unit": "張",
    "image": "assets/images/rental-kermit-chair.png",
    "desc": "現場共 4 張"
  },
  {
    "id": "roll_table",
    "name": "120cm 升降蛋捲桌",
    "price": 200,
    "deposit": 500,
    "max": 1,
    "mode": "night",
    "category": "桌椅與燈串",
    "unit": "張",
    "image": "assets/images/rental-roll-table.png",
    "desc": "現場共 1 張"
  },
  {
    "id": "table_chair_set",
    "name": "經典桌椅組（1桌4椅）",
    "price": 500,
    "deposit": 1500,
    "max": 1,
    "mode": "night",
    "category": "桌椅與燈串",
    "unit": "套",
    "image": "assets/images/rental-roll-table.png",
    "image2": "assets/images/rental-kermit-chair.png",
    "desc": "含升降蛋捲桌 1 張＋露營椅 4 張"
  },
  {
    "id": "fire_blanket_m",
    "name": "防火布（M號 80×80cm）",
    "price": 100,
    "deposit": 200,
    "max": 4,
    "mode": "night",
    "category": "烤肉用品",
    "unit": "張",
    "image": "assets/images/fire-blanket-m.png",
    "desc": "80×80公分防火布，附收納袋；租金每晚100元，押金200元"
  },
  {
    "id": "g40_lights",
    "name": "G40 LED 氣氛燈串",
    "price": 100,
    "deposit": 200,
    "max": 10,
    "mode": "night",
    "category": "桌椅與燈串",
    "unit": "組",
    "image": "assets/images/g40_string_lights.png",
    "desc": "7.6 公尺、25 顆暖黃光燈泡"
  },
  {
    "id": "g40_extension",
    "name": "動力延長線組",
    "price": 100,
    "deposit": 300,
    "max": 1,
    "mode": "night",
    "category": "桌椅與燈串",
    "unit": "組",
    "image": "assets/images/g40_extension_cable.png",
    "desc": "5／10 米動力延長線，可單獨租借，不含燈串"
  },
  {
    "id": "hispeed_single",
    "name": "Hispeed 單人床墊－含打氣",
    "price": 150,
    "deposit": 300,
    "max": 10,
    "mode": "night",
    "category": "床墊",
    "unit": "張",
    "image": "assets/images/rental_hispeed_single_hd.png",
    "desc": "輕便好收納；租金包含打氣及洩氣服務"
  },
  {
    "id": "hispeed_double",
    "name": "Hispeed 雙人床墊－含打氣",
    "price": 200,
    "deposit": 500,
    "max": 10,
    "mode": "night",
    "category": "床墊",
    "unit": "張",
    "image": "assets/images/rental_hispeed_double_hd.png",
    "desc": "雙人用、快速充氣；租金包含打氣及洩氣服務"
  },
  {
    "id": "cheese_single",
    "name": "單人奶酪床墊－含打氣",
    "price": 300,
    "deposit": 500,
    "max": 10,
    "mode": "night",
    "category": "床墊",
    "unit": "張",
    "image": "assets/images/rental_cheese_single_hd.png",
    "desc": "厚實舒適；租金包含打氣及洩氣服務"
  },
  {
    "id": "cheese_double",
    "name": "雙人奶酪床墊－含打氣",
    "price": 450,
    "deposit": 1000,
    "max": 10,
    "mode": "night",
    "category": "床墊",
    "unit": "張",
    "image": "assets/images/rental_cheese_double_hd.png",
    "desc": "雙人加大；租金包含打氣及洩氣服務"
  },
  {
    "id": "projector_4k",
    "name": "4K 投影機＋布幕（3小時）",
    "price": 1000,
    "deposit": 0,
    "max": 1,
    "mode": "once",
    "category": "休閒設備",
    "unit": "次",
    "image": "assets/images/projector4k.jpg",
    "desc": "每次 3 小時，須確認時段"
  },
  {
    "id": "kids_pool",
    "name": "兒童泳池",
    "price": 1000,
    "deposit": 0,
    "max": 1,
    "mode": "once",
    "category": "休閒設備",
    "unit": "次",
    "image": "assets/images/kids_pool.jpg",
    "desc": "依天候與現場設施狀況開放"
  }
];
const money=n=>"NT$"+Number(n||0).toLocaleString("zh-TW");
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CONFLICTS=[["bbq_grill","bbq_bundle"],["table_chair_set","kermit_chair"],["table_chair_set","roll_table"]];
const styles=`
.hb-extra-wrap{margin:18px 0 8px}.hb-extra-wrap h3{color:#234937;margin:0 0 10px;font-size:21px}.hb-extra-section{margin:18px 0}.hb-extra-section h4{font-size:16px;color:#254b3d;margin:10px 0}.hb-extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.hb-extra-item{display:flex;gap:10px;border:1px solid #e4e9e2;border-radius:12px;padding:10px;background:#fff;min-width:0;align-items:center}.hb-extra-item:has(select:not([value="0"])){} .hb-extra-thumb{width:78px;height:86px;flex-shrink:0;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;background:#faf9f4;border-radius:9px}.hb-extra-thumb img{max-width:100%;width:100%;height:100%;object-fit:contain}.hb-extra-thumb img.hb-second{position:absolute;width:48%;height:58%;left:0;bottom:0}.hb-extra-info{min-width:0;flex:1}.hb-extra-name{font-weight:800;font-size:14px;color:#1d3e32;line-height:1.4}.hb-extra-desc{font-size:12px;color:#66776b;line-height:1.45;margin-top:3px}.hb-extra-price{color:#1c684c;font-weight:800;font-size:14px;margin:3px 0}.hb-extra-deposit{font-size:12px;color:#846433}.hb-extra-item select{display:block;width:100%;max-width:140px;min-height:34px;margin-top:6px;padding:5px 7px;border:1px solid #b9cdbd;border-radius:8px;background:#fff;font:inherit;font-size:13px;color:#294e3c}.hb-extra-note{font-size:12px;color:#6d746d;line-height:1.75;margin:12px 0}.hb-extra-warning{font-size:13px;font-weight:700;color:#8c4d16;min-height:1.5em;margin:5px 0}.hb-extra-deposit-due{font-size:13px;color:#86602d;line-height:1.6;white-space:pre-line}
/* 住宿／露營共用加購實景卡片 */
.hb-feature-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:14px 0}
.hb-feature-grid.hb-feature-one{grid-template-columns:1fr}
.hb-photo-product{background:#fff;border:1px solid #dce6dc;border-radius:16px;box-shadow:0 6px 20px rgba(25,63,42,.06);overflow:hidden;min-width:0}
.hb-photo-product-media{position:relative;overflow:hidden;aspect-ratio:16/10;background:#f2f1ec}
.hb-photo-product-media img{display:none;width:100%;height:100%;object-fit:cover;object-position:center}
.hb-photo-product-media img[data-active="true"]{display:block}
.hb-photo-product-media img[data-fit="contain"]{object-fit:contain;background:#f6f5f0}
.hb-photo-product-media .hb-photo-caption{position:absolute;left:12px;bottom:12px;max-width:calc(100% - 102px);padding:7px 10px;color:white;background:rgba(20,47,35,.82);border-radius:9px;font-size:12px;font-weight:700;line-height:1.4}
.hb-photo-product-media .hb-gallery-controls{position:absolute;bottom:11px;right:10px;display:flex;gap:5px}
.hb-photo-product-media .hb-gallery-controls button{width:34px;height:34px;min-height:0;min-width:0;border:1px solid rgba(255,255,255,.65);border-radius:50%;display:grid;place-items:center;background:rgba(18,54,39,.85);color:#fff;font-size:21px;line-height:1;padding:0;cursor:pointer}
.hb-photo-product-media .hb-gallery-controls button:hover{background:#235a40}
.hb-photo-product-details{padding:16px 17px 18px}
.hb-photo-product-details h4{font-size:18px;font-weight:800;color:#1c4434;line-height:1.45;margin:0 0 5px}
.hb-photo-product-details .hb-feature-price{font-size:19px;font-weight:800;color:#226446;margin:7px 0}
.hb-photo-product-details .hb-feature-desc{color:#64756b;font-size:13px;line-height:1.65;margin:0 0 12px}
.hb-photo-product-details label{display:block;font-size:14px;font-weight:700;color:#264d38;margin:10px 0 7px}
.hb-photo-product-details select{display:block;width:100%;max-width:100%;min-height:44px;border-radius:9px;border:1px solid #b7cbbd;background:white;padding:8px 11px;font:inherit;color:#214332}
.hb-photo-product-details .hb-feature-note{font-size:12px;line-height:1.7;margin:10px 0 0;color:#6b786e}
.hb-photo-product-details .hb-feature-deposit{font-size:12px;color:#86602d;font-weight:700;margin:5px 0}
.hb-feature-one .hb-photo-product{display:grid;grid-template-columns:minmax(0,40%) minmax(0,60%)}
.hb-feature-one .hb-photo-product-media{height:100%;min-height:250px;aspect-ratio:auto}
@media(max-width:760px){.hb-feature-grid{grid-template-columns:1fr}.hb-feature-one .hb-photo-product{grid-template-columns:1fr}.hb-feature-one .hb-photo-product-media{min-height:0;aspect-ratio:16/10}.hb-photo-product-details{padding:13px 14px 16px}.hb-photo-product-details h4{font-size:17px}}

@media(max-width:700px){.hb-extra-grid{grid-template-columns:1fr}.hb-extra-thumb{width:78px;height:80px}.hb-extra-wrap{margin:12px 0}.hb-extra-item{padding:9px}}
`;
function calculate(qty={},nights=1){
 const n=Number(nights)>0?Number(nights):1;let total=0,securityDeposit=0;const items=[];
 for(const it of CATALOG){const q=Number(qty[it.id]||0);if(!Number.isInteger(q)||q<0||q>it.max)throw Error("加購數量錯誤："+it.name);if(!q)continue;const rentTotal=q*it.price*(it.mode==="night"?n:1),deposit=q*it.deposit;total+=rentTotal;securityDeposit+=deposit;items.push({...it,qty:q,rentTotal,depositTotal:deposit})}
 for(const [a,b] of CONFLICTS){if(qty[a]>0&&qty[b]>0)throw Error("「"+CATALOG.find(x=>x.id===a).name+"」與「"+CATALOG.find(x=>x.id===b).name+"」使用同一組設備，請擇一")}
 if(Number(qty.tarp_setup_3x6||0)>Number(qty.tarp_complete_3x6||0))throw Error("天幕幫忙搭設組數不可超過已租借的3×6公尺天幕完整套組數量");
 return {total,securityDeposit,items};
}
function initPhotoGalleries(){
 document.querySelectorAll('[data-hb-photo-gallery]').forEach(gallery=>{
  if(gallery.dataset.galleryReady==='true')return;
  gallery.dataset.galleryReady='true';
  const slides=[...gallery.querySelectorAll('img[data-hb-slide]')];
  const caption=gallery.querySelector('.hb-photo-caption');
  const buttons=[...gallery.querySelectorAll('.hb-gallery-controls button')];
  if(!slides.length)return;
  let active=Math.max(0,slides.findIndex(x=>x.dataset.active==='true'));
  const render=()=>{
   slides.forEach((img,i)=>{img.dataset.active=String(i===active);img.setAttribute('aria-hidden',String(i!==active))});
   if(caption)caption.textContent=(slides[active].dataset.caption||slides[active].alt||'實景照片')+' · '+(active+1)+'／'+slides.length;
   buttons.forEach(button=>button.disabled=slides.length<2);
  };
  buttons.forEach(button=>button.addEventListener('click',()=>{active=(active+(button.dataset.direction==='prev'?-1:1)+slides.length)%slides.length;render()}));
  render();
 });
}
function mount(el,change){
 if(!el)throw Error("加購容器不存在");
 if(!document.getElementById("hbExtrasStyles")){const st=document.createElement("style");st.id="hbExtrasStyles";st.textContent=styles;document.head.appendChild(st)}
 initPhotoGalleries();
 const cats=[...new Set(CATALOG.map(x=>x.category))];
 el.innerHTML='<div class="hb-extra-wrap"><h3>其他用品與活動加購（選填）</h3>'+cats.map(cat=>'<section class="hb-extra-section"><h4>'+escape(cat)+'</h4><div class="hb-extra-grid">'+CATALOG.filter(x=>x.category===cat).map(it=>{
 const thumb=(it.image?'<img src="'+escape(it.image)+'" alt="'+escape(it.name)+'" loading="lazy">':'<span style="font-size:12px;text-align:center;color:#66776b">實品照片待補</span>')+(it.image2?'<img class="hb-second" src="'+escape(it.image2)+'" alt="" loading="lazy">':'');
 return '<div class="hb-extra-item"><div class="hb-extra-thumb">'+thumb+'</div><div class="hb-extra-info"><div class="hb-extra-name">'+escape(it.name)+'</div><div class="hb-extra-price">'+money(it.price)+(it.id==='tarp_setup_3x6'?'／組／次':it.mode==="night"?'／晚':'／次或份')+'</div><div class="hb-extra-deposit">'+(it.deposit?'器材押金 '+money(it.deposit)+'／'+it.unit:(['electric_heater','cassette_stove','living_tent_3x3'].includes(it.id)?'器材押金待確認（未列入線上預訂金額）':'免器材押金'))+'</div><div class="hb-extra-desc">'+escape(it.desc)+'</div><select data-extra-id="'+it.id+'" aria-label="'+escape(it.name)+'數量">'+Array.from({length:it.max+1},(_,i)=>'<option value="'+i+'">'+(i===0?'不加購':i+' '+it.unit)+'</option>').join('')+'</select></div></div>'
 }).join('')+'</div></section>').join('')+'<p class="hb-extra-note">設備租金以住宿晚數／露營晚數計算；炭精、泳池、投影機與代客搭設依次計費；天幕搭設需搭配3×6公尺天幕完整套組，且每組僅收一次。器材押金為可退押金，<strong>不計入訂單租金或 30% 預訂訂金</strong>，由現場另外收取，點交後依規定退還。標示「器材押金待確認」者，金額需營主另行告知，尚未包含在本頁的租金與押金試算。數量、時段、天候與實際庫存以營主確認為準。</p><p class="hb-extra-warning" role="status"></p></div>';
 const qty=()=>Object.fromEntries([...el.querySelectorAll("select[data-extra-id]")].map(x=>[x.dataset.extraId,Number(x.value)]).filter(x=>x[1]>0));
 const warn=el.querySelector(".hb-extra-warning");
 const selects=[...el.querySelectorAll("select[data-extra-id]")];
 const syncTarpSetup = () => {
  const rented=el.querySelector('select[data-extra-id="tarp_complete_3x6"]');
  const setup=el.querySelector('select[data-extra-id="tarp_setup_3x6"]');
  if(!rented||!setup)return;
  const limit=Number(rented.value)||0;
  for(const option of setup.options)option.disabled=Number(option.value)>limit;
  if(Number(setup.value)>limit)setup.value=String(limit);
  setup.disabled=limit===0;
 };
 syncTarpSetup();
 selects.forEach(select=>select.addEventListener("change",()=>{
  syncTarpSetup();
  const selected=qty();
  for(const [a,b] of CONFLICTS){if(selected[a]>0&&selected[b]>0){select.value="0";warn.textContent="同一組器材不可重複租借（烤爐或桌椅套組），已取消後選的項目。";change?.();return}}
  warn.textContent="";change?.();
 }));
 return {quantities:qty,calculate:n=>calculate(qty(),n),reset:()=>{selects.forEach(s=>s.value="0");syncTarpSetup();warn.textContent=""}};
}
window.HallelujahBookingExtras={catalog:CATALOG,calculate,mount,money};
})();