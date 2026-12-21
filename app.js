// 商品データは app.js の PRODUCTS に追加してください。
// affiliateUrl は、本人が利用資格を確認し、提携承認を得た正規のリンクだけを設定します。
// 未承認・未設定のリンクは購入ボタンとして表示されません。
const PRODUCTS = [
  {id:"sample-ebike",category:"ebike",categoryName:"E-BIKE",name:"電動アシスト自転車",description:"通勤・買い物・街乗り向け。航続距離、車体重量、バッテリー、保証を比較しましょう。",icon:"↗",affiliateUrl:""},
  {id:"sample-scooter",category:"scooter",categoryName:"E-SCOOTER",name:"電動キックボード",description:"コンパクトな移動手段。車両区分、必要な免許・装備、走行可能な場所を必ず確認。",icon:"⚡",affiliateUrl:""},
  {id:"sample-care",category:"care",categoryName:"CARE MOBILITY",name:"シニアカー・電動カート",description:"日常の移動を支える選択肢。安定性、操作性、利用環境、販売店のサポートが重要です。",icon:"＋",affiliateUrl:""},
  {id:"sample-compact",category:"compact",categoryName:"COMPACT EV",name:"小型電動モビリティ",description:"新しい小型移動の選択肢。公道利用の可否や車両区分、保管・充電方法を確認。",icon:"◇",affiliateUrl:""}
];

const labels = {ebike:"電動自転車・E-BIKE",scooter:"電動キックボード",care:"シニアカー・電動カート",compact:"小型電動モビリティ"};
const grid = document.getElementById("catalogGrid");
const search = document.getElementById("searchInput");
const filter = document.getElementById("categoryFilter");
const note = document.getElementById("catalogNote");

function renderProducts(){
  const q = (search.value || "").trim().toLowerCase();
  const cat = filter.value;
  const items = PRODUCTS.filter(p => (cat === "all" || p.category === cat) &&
    [p.name,p.description,p.categoryName].join(" ").toLowerCase().includes(q));
  grid.innerHTML = "";
  if(!items.length){
    grid.innerHTML = '<div class="product-card"><h3>該当する商品はありません</h3><p>検索語やカテゴリーを変更してお試しください。</p></div>';
    return;
  }
  items.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";
    const action = p.affiliateUrl
      ? `<a href="${escapeAttr(p.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener">販売ページを見る ↗</a>`
      : `<small>商品情報・提携リンク準備中</small>`;
    card.innerHTML = `<div class="product-top"><span>${escapeHtml(p.categoryName)}</span><span>SELECT / ${String(p.id).slice(-2).toUpperCase()}</span></div>
      <div class="product-icon" aria-hidden="true">${escapeHtml(p.icon || "◇")}</div>
      <h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description)}</p>
      <div class="product-bottom"><small>${p.affiliateUrl ? "広告・アフィリエイトリンク" : "掲載準備中"}</small>${action}</div>`;
    grid.appendChild(card);
  });
  note.textContent = "商品情報は確認後に追加します。提携リンクが未設定の商品には購入リンクを表示しません。";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
search.addEventListener("input",renderProducts);
filter.addEventListener("change",renderProducts);
document.querySelectorAll("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>{
  filter.value = a.dataset.filterLink; renderProducts();
}));
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));
renderProducts();
