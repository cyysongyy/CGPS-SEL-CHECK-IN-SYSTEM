/* 「今日一問」：每天一題，想跟老師或家人聊的時候用。不收答案、不存任何資料 */
(function(){
  const Q=['今天有什麼讓你笑了？','今天誰幫了你？你想對他說什麼？','今天有什麼事讓你覺得有點難？','你最近學會了什麼，很想讓別人知道？','今天你幫了誰？','什麼事會讓你覺得安心？',
    '心情不好的時候，你希望別人怎麼陪你？','今天最期待的事是什麼？','你喜歡自己的哪一個地方？','最近有誰讓你覺得溫暖？','如果今天可以重來一次，你想改變什麼？','你最想和家人一起做什麼？',
    '你生氣的時候，什麼方法可以讓你慢慢平靜？','今天你有沒有勇敢一次？','你想謝謝誰？為什麼？','有什麼事你很想被大人聽見？','和朋友在一起時，什麼時候最開心？','今天的天氣像你的心情嗎？',
    '你遇到困難時，可以找誰幫忙？','這個星期你最想記住哪一件事？'];
  const d=new Date(), i=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%Q.length;
  const box=document.createElement('div');
  box.className='card';box.style.textAlign='center';
  box.innerHTML='<div style="font-weight:700;color:var(--pri)">💬 今日一問</div><div style="font-size:21px;margin:8px 0">'+Q[i]+'</div><div style="color:var(--mute);font-size:15px">想一想，找時間和老師或家人聊聊</div><a href="together.html?q='+encodeURIComponent(Q[i])+'" style="display:inline-block;margin-top:10px;font-weight:700;color:var(--pri)">🤝 兩個人一起答 →</a>';
  document.getElementById('formView').appendChild(box);
})();
