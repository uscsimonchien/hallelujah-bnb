/* Pure equipment rental on inquiry.html; intentionally independent of lodging booking-v2.js. */
(()=>{
'use strict';
const root=document.getElementById('rentalOnlyPanel');
if(!root||!window.HallelujahBookingExtras)return;
const $=id=>document.getElementById(id);
const api='https://hkrttulwietizshbfigq.supabase.co/functions/v1/camping-api';
const pickup=$('rentalPickup'),returns=$('rentalReturn'),submit=$('rentalOnlySubmit'),summary=$('rentalOnlySummary'),notice=$('rentalOnlyStatus'),result=$('rentalOnlyResult');
const today=()=>{const now=new Date(Date.now()+8*3600000);return now.toISOString().slice(0,10);};
const fmt=x=>'NT$'+Number(x||0).toLocaleString('zh-TW');
const nightCount=()=>{
  if(!pickup.value||!returns.value)return 0;
  const n=(Date.parse(checkoutDate()+'T00:00:00Z')-Date.parse(pickup.value+'T00:00:00Z'))/86400000;
  return Number.isInteger(n)?n:0;
};
let busy=false, feedback='';
const venue=$('rentalVenueOptions');
const isVenue=()=>!!document.querySelector('input[name="inquiryBookingMode"][value="venue"]:checked');
const venueItems=()=>[['lodging_lounge_day','交誼廳租用','rentalLounge'],['lodging_kitchen_day','廚房租用','rentalKitchen']].filter(x=>$(x[2])?.checked).map(([id,name])=>({id,name,qty:1}));
const pricedOrder=n=>isVenue()?{items:venueItems(),total:venueItems().length*1000*n,securityDeposit:0}:extras.calculate(n);
const checkoutDate=()=>returns.value;
function refresh(){
 const n=nightCount();
 try{
  const priced=pricedOrder(n);
  const valid=n>=1&&n<=30&&pickup.value>=today()&&priced.items.length>0;
  if(valid){
   const down=Math.round(priced.total*.3);
   summary.textContent=(isVenue()?'租用天數：'+n+' 天\n場地租金 ':'設備租金 ')+fmt(priced.total)+'｜訂金 30% '+fmt(down)+'\n'+(isVenue()?'現場尾款 ':'取件尾款 ')+fmt(priced.total-down)+(isVenue()?'':'｜器材押金（另收、可退） '+fmt(priced.securityDeposit));
   notice.textContent=isVenue()?'不占用房間或營位；入住日 15:00 起至退房日 11:00 止，期間每天 22:00 關閉、07:00 開放。請於建立訂單後 2 小時內完成訂金匯款，逾時由營主人工確認是否取消。':'不需訂房或選營位；送出後請與營主確認設備庫存、取還時間及訂金。';
  }else{
   summary.textContent=isVenue()?'請選擇入住與退房日期（相差 1–30 天），並選擇至少一項場地。每住宿晚數計為 1 個租用日。':'請選擇有效取件與歸還日期（1–30 晚），並至少選購一項設備。';
   notice.textContent=isVenue()?'場地獨立租借不占用房間或營位，使用時段須由民宿確認。':'純設備租借不占用房間或營位，租借數量依營主庫存確認。';
  }
  submit.disabled=busy||!valid;
  if(feedback)notice.textContent=feedback;
 }catch(err){
  summary.textContent=String(err.message||'請檢查租借品項');
  submit.disabled=true;
 }
}
const extras=window.HallelujahBookingExtras.mount($('rentalOnlyExtras'),refresh);
pickup.min=today();
const next=s=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10);};
returns.min=next(today());
pickup.addEventListener('change',()=>{
 feedback='';
 if(pickup.value){
  returns.min=next(pickup.value);
  if(returns.value&&returns.value<returns.min)returns.value='';
 }
 refresh();
});
returns.addEventListener('change',()=>{feedback='';refresh();});
const modes=[...document.querySelectorAll('input[name="inquiryBookingMode"]')];
const switchMode=()=>{
 feedback='';
 const v=isVenue(), rental=v||modes.some(x=>x.checked&&x.value==='rental');
 if(venue){venue.hidden=!v; $('rentalOnlyExtras').hidden=v; $('rentalPanelTitle').textContent=v?'🏡 場地獨立預訂，不需要訂房':'🧰 只租設備，不需要訂房'; $('rentalPanelLead').textContent=v?'交誼廳及廚房各 NT$1,000／天，按住宿晚數計費（例如 1/9 至 1/10 為 1 天）。入住日 15:00 起至退房日 11:00 止，期間每天 22:00 關閉、07:00 開放。':'選擇取件及歸還日期、租借用品與數量，送出後由營主確認庫存和取還方式。租金訂金為 30%，可退器材押金另計。'; $('rentalPickupLabel').textContent=v?'入住日期（15:00 起）':'設備取件日期'; $('rentalReturnLabel').textContent=v?'退房日期（11:00 前）':'設備歸還日期'; submit.textContent=v?'送出場地獨立預訂':'送出純設備租借申請'; $('rentalNote').placeholder=v?'例如：預計抵達時間、場地使用需求等':'例如：預計取件時間、需要協助搭設天幕等'; returns.min=next(pickup.value||today()); if(returns.value&&returns.value<returns.min)returns.value=''; result.hidden=true;}
 $('lodgingBookingShell').hidden=rental;
 root.hidden=!rental;
 document.querySelector('.booking-rates').hidden=rental;
 $('inquiryBookingModeHint').textContent=v?'只租交誼廳或廚房，不須選房間或營位。':rental?'不須選房間或營位；只需選擇設備、數量、取件及歸還日期。':'依照空房月曆訂房，也可以切換成只租設備或場地。';
 refresh();
};
modes.forEach(x=>x.addEventListener('change',switchMode));
const qs=new URLSearchParams(location.search);
if(['rental','venue'].includes(qs.get('mode'))){
 const option=modes.find(x=>x.value===qs.get('mode'));
 if(option)option.checked=true;
}
switchMode();
venue?.addEventListener('change',()=>{feedback='';refresh();});
$('rentalOnlyForm').addEventListener('submit',async event=>{
 event.preventDefault();
 if(busy||submit.disabled)return;
 feedback='';busy=true;modes.forEach(x=>x.disabled=true);refresh();notice.textContent=isVenue()?'正在建立場地預訂…':'正在建立純設備租借申請…';
 try{
  const n=nightCount(),priced=pricedOrder(n),v=isVenue();
  if(!priced.items.length||n<1||n>30||pickup.value<today())throw Error('請選擇日期與至少一項設備');
  const name=$('rentalName').value.trim(),phone=$('rentalPhone').value.trim();
  if(!name||!phone)throw Error('請填寫姓名及聯絡電話');
  const body={name,phone,checkin:pickup.value,checkout:checkoutDate(),note:(v?'場地獨立租用：'+pickup.value+' 15:00 至 '+returns.value+' 11:00，共 '+n+' 天；每日 22:00 關閉、07:00 開放。\n':'')+$('rentalNote').value.trim(),
   extras:v?venueItems().map(({id,qty})=>({id,qty})):Object.entries(extras.quantities()).map(([id,qty])=>({id,qty}))};
  const response=await fetch(api+'?action=rental-bookings',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  let parsed={};try{parsed=await response.json()}catch{}
  if(!response.ok)throw Error(parsed.error==='equipment_unavailable'?'選擇日期內部分設備或場地已被預訂，請調整品項或日期':parsed.error==='invalid_rental_order'?'品項或數量不符合租借規定，請重新檢查':parsed.error||'建立訂單失敗，請與營主聯絡');
  const order=parsed.booking;
  const lines=[v?'🏡 場地獨立預訂已建立':'🧰 純設備租借訂單已建立','訂單編號：'+order.code,(v?'入住：'+order.checkin+' 15:00':'取件：'+order.checkin),(v?'退房：'+order.checkout+' 11:00':'歸還：'+order.checkout),...(v?['租用天數：'+n+' 天','每日 22:00 關閉、07:00 開放']:[]),
   '房間／營位：無（純租借）',(v?'場地：':'設備：')+(order.extras||[]).map(x=>x.name+' × '+x.qty+(x.unit||'')).join('、'),
   '總租金：'+fmt(order.total),'應付訂金：'+fmt(order.deposit_due),(v?'現場尾款：':'取件尾款：')+fmt(order.balance),
   ...(v?[]:['器材押金（另收、可退）：'+fmt(order.equipment_deposit_due)]),
   v?'請於建立訂單後 2 小時內完成訂金匯款，並透過官方 LINE 確認使用安排。':'請透過官方 LINE 聯絡營主，確認庫存、付款及取件方式。'];
  result.textContent=lines.join('\n');result.hidden=false;
  feedback=v?'場地預訂申請建立成功，請保存訂單編號。':'設備租借申請建立成功，請保存訂單編號。';
  $('rentalOnlyForm').reset();extras.reset();
  pickup.value='';returns.value='';
  result.scrollIntoView({behavior:'smooth',block:'center'});
 }catch(err){feedback='預訂未成功：'+String(err.message||err);}
 finally{busy=false;modes.forEach(x=>x.disabled=false);refresh();}
});
refresh();
})();
