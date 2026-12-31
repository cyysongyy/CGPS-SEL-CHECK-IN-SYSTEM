/* 全班心情月曆（teacher.html 使用）：只讀既有的 history 資料，不需要改 Code.gs */
(function(){
  const HEX={red:'#e5484d',blue:'#3b82f6',yellow:'#f5b301',green:'#2fa86b'};
  const ZH={red:'生氣',blue:'沮喪',yellow:'焦慮',green:'平和'};
  const WD='日一二三四五六';
  const p2=n=>String(n).padStart(2,'0');
  const ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());

  const css=document.createElement('style');
  css.textContent=`.cal-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
.cal-scroll{overflow-x:auto;background:#fff;border-radius:14px;padding:8px;box-shadow:0 1px 5px rgba(0,0,0,.07)}
.cal{border-collapse:collapse;font-size:13px}
.cal th,.cal td{padding:3px;text-align:center;min-width:28px}
.cal th{color:#6b7280;font-weight:600;line-height:1.3}
.cal .who{position:sticky;left:0;background:#fff;text-align:left;white-space:nowrap;padding-right:10px;cursor:pointer;font-weight:700}
.cal tr.flag .who,.cal tr.flag td{background:#fef2f2}
.cal i{display:inline-block;width:22px;height:22px;border-radius:50%;background:#eef0f4;vertical-align:middle}`;
  document.head.appendChild(css);

  /* 同時最多 4 個請求，避免 Apps Script 被塞爆 */
  async function pool(items,fn){
    const out=new Array(items.length);let next=0;
    await Promise.all([0,1,2,3].map(async()=>{while(next<items.length){const i=next++;out[i]=await fn(items[i])}}));
    return out;
  }

  /* month：'YYYY-MM'；fetchHistory(seat,days) 回傳 {ok,history} */
  async function load(month,roster,fetchHistory){
    const [y,m]=month.split('-').map(Number), first=new Date(y,m-1,1), now=new Date();
    const last=new Date(Math.min(new Date(y,m,0).getTime(),new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime()));
    const days=Math.round((new Date(now.getFullYear(),now.getMonth(),now.getDate())-first)/86400000)+1;
    const rows=await pool(roster.slice().sort((a,b)=>a.seat-b.seat),async s=>{
      try{
        const r=await fetchHistory(s.seat,days);
        if(!r.ok) throw 0;
        const byDay={};
        (r.history||[]).forEach(x=>{if(String(x.date).startsWith(month)) (byDay[x.date]=byDay[x.date]||[]).push(x)});
        Object.values(byDay).forEach(l=>l.sort((a,b)=>String(a.time).localeCompare(String(b.time))));
        return {...s,byDay};
      }catch(e){return {...s,byDay:{},failed:true}}
    });
    const dates=[];
    for(let d=new Date(first);d<=last;d.setDate(d.getDate()+1)){
      const k=ymd(d), wd=d.getDay();
      if((wd>0&&wd<6)||rows.some(r=>r.byDay[k])) dates.push({k,d:d.getDate(),wd});   // 週末只在有簽到（補課）時顯示
    }
    return {rows,dates};
  }

  /* 最近連續幾個「有簽到的日子」不是綠色 */
  function streak(byDay){
    let n=0;
    const ks=Object.keys(byDay).sort().reverse();
    for(const k of ks){if(byDay[k][byDay[k].length-1].color==='green')break;n++}
    return n;
  }

  function html(data,esc,label){
    const flagged=data.rows.filter(r=>streak(r.byDay)>=3), failed=data.rows.filter(r=>r.failed);
    let h='';
    if(failed.length) h+=`<div class="alert">⚠️ 這些座號載入失敗，空白不代表沒簽到：${failed.map(r=>r.seat+'號').join('、')}。請按「重新整理」。</div>`;
    if(flagged.length) h+=`<div class="alert">🚨 <b>最近連續 3 天以上非綠色：</b>${flagged.map(r=>esc(label(r))+'（'+streak(r.byDay)+' 天）').join('、')}</div>`;
    if(!data.dates.length) return h+'<div class="mute">這個月還沒有可顯示的日期。</div>';
    h+='<div class="cal-scroll"><table class="cal"><tr><th class="who">座號</th>'+data.dates.map(x=>`<th>${x.d}<br>${WD[x.wd]}</th>`).join('')+'</tr>';
    h+=data.rows.map(r=>`<tr class="${streak(r.byDay)>=3?'flag':''}" data-seat="${r.seat}"><td class="who">${esc(label(r))}</td>`+data.dates.map(x=>{
      const l=r.byDay[x.k];
      if(!l) return `<td><i title="${x.k} ${r.failed?'載入失敗':'未簽到'}">${r.failed?'?':''}</i></td>`;
      const c=l[l.length-1].color, tip=x.k+' '+l.map(v=>(ZH[v.color]||'')+(v.emotion?'・'+v.emotion:'')).join(' → ');
      return `<td><i style="background:${HEX[c]||'#cbd5e1'}" title="${esc(tip)}"></i></td>`;
    }).join('')+'</tr>').join('');
    return h+'</table></div><div class="mute" style="margin-top:8px">每一格是當天最後一次簽到的顏色（紅生氣・藍沮喪・黃焦慮・綠平和・灰未簽到）。點座號看詳情與新增處遇紀錄。</div>';
  }

  window.SELCalendar={load,html,streak};
})();
