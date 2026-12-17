(() => {
  "use strict";
  const items = [
    {id:1,name:"溫潤紅泥素燒茶杯",rarity:"N",desc:"以紅泥色澤呈現樸實手感，適合想像一段慢慢喝茶的午後。",comment:"這個杯子不搶戲，卻很適合陪你過日常。",img:"images/pot-1.png"},
    {id:2,name:"復古客家飯勺架",rarity:"N",desc:"把日常廚房小物變成陶作，讓飯桌也有一點工藝風景。",comment:"實用也是一種美，記得讓好設計走進生活。",img:"images/pot-2.png"},
    {id:3,name:"青瓷釉藥咖啡杯",rarity:"R",desc:"青綠釉色帶來清爽氣息，像把山林的顏色留在杯身。",comment:"釉色像天氣一樣會變化，這抹青綠很有精神。",img:"images/pot-3.png"},
    {id:4,name:"外銷裝飾小瓷偶",rarity:"R",desc:"呼應公館早期裝飾陶瓷外銷的產業記憶，造型帶點童趣。",comment:"小小一件，也能說出一段產業故事。",img:"images/pot-4.png"},
    {id:5,name:"自然落灰柴燒茶碗",rarity:"SR",desc:"以柴燒落灰效果為靈感，每一道自然痕跡都像窯火留下的簽名。",comment:"不規則不是失誤，是火與土一起完成的表情。",img:"images/pot-5.png"},
    {id:6,name:"琉璃金斑窯變花器",rarity:"SR",desc:"以窯變色彩與金斑為靈感，想像光線在器物表面流動。",comment:"這件很有主角氣場，放一枝花就足夠迷人。",img:"images/pot-6.png"}
  ];
  const facts = ["陶土含水量會影響塑形手感，太乾或太濕都不好操作。","施釉前通常要先確認坯體狀態，讓釉料能均勻附著。","窯內不同位置的溫度與氣氛可能不同，作品效果也會有差異。","柴燒時木灰可能落在器物表面，形成自然的釉色變化。","陶器完成前需要經過乾燥與燒成，不能只靠陽光曬乾。","陶與瓷的原料、燒成條件與成品特性都有差異。"];
  const $ = id => document.getElementById(id);
  const image = $("kiln-image"), stage = document.querySelector(".kiln-stage"), button = $("draw-pottery");
  const bubble = $("cat-bubble"), cat = document.querySelector(".interactive-cat");
  let busy = false;
  const key = "wuguu-pottery-collection-v1";
  function load(){ try { const a=JSON.parse(localStorage.getItem(key)||"[]"); return Array.isArray(a)?a.filter(n=>items.some(x=>x.id===n)):[]; } catch(e){return [];} }
  function save(a){ try{localStorage.setItem(key,JSON.stringify(a));}catch(e){} }
  function renderCollection(){
    const found=load(), grid=$("collection-grid");
    $("collection-count").textContent=`（${found.length} / 6）`;
    grid.innerHTML=items.map(item=>found.includes(item.id)?`<div class="collection-card"><img src="${item.img}" alt="${item.name}"><small>${item.name}</small></div>`:`<div class="collection-card locked"><span>?</span><small>尚未發現</small></div>`).join("");
    grid.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>img.classList.add("image-failed")));
  }
  function showItem(item){
    const found=load(), fresh=!found.includes(item.id); if(fresh){found.push(item.id);save(found);}
    $("result-art").classList.remove("placeholder-art");
    $("result-art").innerHTML=`<img src="${item.img}" alt="${item.name}">`;
    $("result-rarity").textContent=item.rarity+" 稀有度";
    $("result-rarity").className="rarity "+item.rarity.toLowerCase();
    $("result-name").textContent=item.name;
    $("result-desc").textContent=item.desc;
    $("master-comment").innerHTML=`「${item.comment}」<b>— 阿泥師傅</b>`;
    renderCollection();
    const resultImg=$("result-art").querySelector("img");
    resultImg.addEventListener("error",()=>resultImg.classList.add("image-failed"));
    $("kiln-status").textContent=fresh?"新發現！已加入你的陶器圖鑑。":"再次遇見熟面孔！這件作品已在圖鑑裡。";
  }
  button?.addEventListener("click",()=>{
    if(busy)return; busy=true; button.disabled=true; button.textContent="窯火正在變化…";
    stage.classList.add("firing"); image.src="images/kiln-open.png"; image.alt="復古紅磚柴窯（開窯透出窯火）";
    $("kiln-status").textContent="窯火呼呼作響，阿泥師傅正在查看作品……";
    window.setTimeout(()=>{
      const item=items[Math.floor(Math.random()*items.length)]; showItem(item);
      stage.classList.remove("firing"); image.src="images/kiln-closed.png"; image.alt="復古紅磚柴窯（關閉）";
      button.disabled=false; button.innerHTML='再拉一次窯門 <span>🔥</span>'; busy=false;
    },1250);
  });
  function catReact(){
    if(!cat)return;
    cat.classList.remove("jump"); void cat.offsetWidth; cat.classList.add("jump");
    bubble.textContent="喵！"+facts[Math.floor(Math.random()*facts.length)];
  }
  cat?.addEventListener("click",catReact);
  cat?.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();catReact();}});
  document.addEventListener("pointermove",e=>{
    if(!cat)return; const r=cat.getBoundingClientRect(), dx=(e.clientX-(r.left+r.width/2))/r.width, dy=(e.clientY-(r.top+r.height/2))/r.height;
    cat.style.transform=`translate(${Math.max(-5,Math.min(5,dx*8))}px,${Math.max(-5,Math.min(5,dy*8))}px)`;
  },{passive:true});
  renderCollection();
})();