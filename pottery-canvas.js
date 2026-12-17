(() => {
  "use strict";
  const canvas=document.getElementById("pottery-canvas"); if(!canvas)return;
  const ctx=canvas.getContext("2d");
  const colors={"#B85D3B":"公館紅泥橘","#5B7A6D":"青瓷綠","#D49A3A":"琥珀黃","#3B556E":"窯燒靛藍","#3A2D27":"炭黑勾線"};
  let color="#B85D3B", size=8, erasing=false, drawing=false, shape="pumpkin", last=null;
  const $=id=>document.getElementById(id);
  function pathForShape(s){
    ctx.beginPath();
    if(s==="pumpkin"){
      // Rounded pumpkin night-lamp body
      ctx.moveTo(450,175);
      ctx.bezierCurveTo(340,135,245,210,245,365);
      ctx.bezierCurveTo(245,520,340,590,450,570);
      ctx.bezierCurveTo(560,590,655,520,655,365);
      ctx.bezierCurveTo(655,210,560,135,450,175);
      ctx.closePath();
    }else{
      ctx.moveTo(280,210);ctx.lineTo(620,210);ctx.lineTo(590,560);
      ctx.quadraticCurveTo(450,610,310,560);ctx.closePath();
    }
  }
  function drawBase(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // backdrop and paper grain
    ctx.fillStyle="#F4EEE6";ctx.fillRect(0,0,900,700);
    ctx.fillStyle="#e5d9cb";ctx.font="18px sans-serif";ctx.fillText("阿泥師傅的素胚練習桌",28,42);
    ctx.save();ctx.shadowColor="rgba(58,45,39,.18)";ctx.shadowBlur=22;ctx.shadowOffsetY=12;
    pathForShape(shape);ctx.fillStyle="#fffdf8";ctx.fill();ctx.restore();
    ctx.save();pathForShape(shape);ctx.strokeStyle="#cbb9a7";ctx.lineWidth=8;ctx.lineJoin="round";ctx.stroke();ctx.clip();
    // subtle ceramic speckles
    for(let i=0;i<90;i++){const x=270+Math.random()*360,y=190+Math.random()*390;ctx.fillStyle="rgba(174,151,129,.10)";ctx.beginPath();ctx.arc(x,y,Math.random()*1.8+.4,0,Math.PI*2);ctx.fill();}
    ctx.restore();
    if(shape==="pumpkin"){
      ctx.fillStyle="#e9dfd3";ctx.beginPath();ctx.ellipse(450,180,55,22,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#8b9a7c";ctx.beginPath();ctx.moveTo(430,170);ctx.quadraticCurveTo(440,115,470,120);ctx.quadraticCurveTo(470,158,450,180);ctx.fill();
      ctx.strokeStyle="#d9c9b8";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(450,200);ctx.bezierCurveTo(390,280,400,470,450,555);ctx.bezierCurveTo(500,470,510,280,450,200);ctx.stroke();
    }else{
      ctx.strokeStyle="#cbb9a7";ctx.lineWidth=25;ctx.beginPath();ctx.arc(620,365,90,-Math.PI/2,Math.PI/2);ctx.stroke();
      ctx.strokeStyle="#fffdf8";ctx.lineWidth=10;ctx.beginPath();ctx.arc(620,365,90,-Math.PI/2,Math.PI/2);ctx.stroke();
      ctx.fillStyle="#e7ded4";ctx.fillRect(320,220,260,18);
    }
    ctx.fillStyle="#a18d7b";ctx.font="14px sans-serif";ctx.fillText(shape==="pumpkin"?"南瓜夜燈素胚":"卡布奇諾馬克杯素胚",28,665);
  }
  function point(e){
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};
  }
  function inside(p){
    ctx.save();pathForShape(shape);const ok=ctx.isPointInPath(p.x,p.y);ctx.restore();return ok;
  }
  function down(e){const p=point(e);if(!inside(p))return;drawing=true;last=p;canvas.setPointerCapture?.(e.pointerId);ctx.beginPath();ctx.arc(p.x,p.y,size/2,0,Math.PI*2);ctx.fillStyle=erasing?"#fffdf8":color;ctx.fill();}
  function move(e){if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle=erasing?"#fffdf8":color;ctx.lineWidth=size;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();last=p;}
  function up(){drawing=false;last=null;}
  canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);canvas.addEventListener("lostpointercapture",up);
  document.querySelectorAll(".swatch").forEach(btn=>btn.addEventListener("click",()=>{color=btn.dataset.color;erasing=false;document.querySelectorAll(".swatch").forEach(x=>x.classList.toggle("active",x===btn));$("swatch-label").textContent=colors[color]+" · "+color; $("eraser").classList.remove("active");}));
  document.querySelectorAll(".shape-btn").forEach(btn=>btn.addEventListener("click",()=>{shape=btn.dataset.shape;document.querySelectorAll(".shape-btn").forEach(x=>x.classList.toggle("active",x===btn));drawBase();}));
  $("brush-size").addEventListener("input",e=>{size=Number(e.target.value);$("brush-size-value").textContent=size+" px";});
  $("eraser").addEventListener("click",()=>{erasing=!erasing;$("eraser").classList.toggle("active",erasing);});
  $("clear-canvas").addEventListener("click",drawBase);
  $("download-png").addEventListener("click",()=>{
    const a=document.createElement("a");a.download=shape==="pumpkin"?"我的南瓜夜燈素胚.png":"我的卡布奇諾馬克杯素胚.png";a.href=canvas.toDataURL("image/png");a.click();
  });
  drawBase();
  // Mobile navigation
  const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
  nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");}));
  // Graceful fallback for missing image files
  document.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>img.classList.add("image-failed")));
})();