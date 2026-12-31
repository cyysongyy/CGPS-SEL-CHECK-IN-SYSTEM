/* 「跟著呼吸」小圓球：學生自己想用才點；不讀、不存任何資料，不影響簽到流程 */
(function(){
  const css=document.createElement('style');
  css.textContent=`.br-open{display:block;margin:14px auto;font-family:inherit;font-size:18px;font-weight:700;border:2px solid #cbd5e1;background:#fff;color:#374151;border-radius:999px;padding:10px 22px;cursor:pointer}
.br-wrap{position:fixed;inset:0;z-index:50;background:#f0f7ff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;text-align:center;padding:16px}
.br-orb{width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d1fae5,#2fa86b);transform:scale(.55);transition:transform 4s ease-in-out}
.br-txt{font-size:30px;font-weight:800;color:#1f2937;min-height:44px}`;
  document.head.appendChild(css);
  const btn=document.createElement('button');
  btn.type='button';btn.className='br-open';btn.textContent='🫧 跟著呼吸';
  document.getElementById('formView').appendChild(btn);

  btn.onclick=()=>{
    const w=document.createElement('div');w.className='br-wrap';
    w.innerHTML='<div class="br-txt" aria-live="polite">準備好了嗎？</div><div class="br-orb"></div><button type="button" class="br-open">結束</button>';
    document.body.appendChild(w);
    const txt=w.querySelector('.br-txt'), orb=w.querySelector('.br-orb');
    let timer, step=0;
    const close=()=>{clearTimeout(timer);w.remove()};
    w.querySelector('button').onclick=close;
    const next=()=>{                      // 吸氣 4 秒、吐氣 4 秒，共 3 次，結束後自動關閉
      if(step===6){txt.textContent='做得很好 💛';timer=setTimeout(close,2500);return}
      const inhale=step%2===0;
      txt.textContent=inhale?'吸氣…':'吐氣…';
      orb.style.transform=inhale?'scale(1)':'scale(.55)';
      step++;timer=setTimeout(next,4000);
    };
    timer=setTimeout(next,800);
  };
})();
