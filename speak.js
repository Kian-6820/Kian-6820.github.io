// ===== PHÁT ÂM DÙNG CHUNG (trang chủ, bài giảng, slide) =====
// speak(câu, file): có file ghi âm (trường "audio" trong data/dict.js) thì phát file,
// không có hoặc phát lỗi thì dùng giọng đọc miễn phí của trình duyệt.
// Chọn giọng: giọng đã chọn ở trang voice.html (lưu trên từng máy), nếu chưa chọn thì tự lấy giọng tiếng Anh nghe tốt nhất:
// ưu tiên giọng chất lượng cao (Natural/Neural/Online của Edge, Google của Chrome, Siri/Enhanced của Apple), Anh–Anh trước,
// tránh giọng cài sẵn đời cũ (Microsoft … Desktop, eSpeak) vì nghe rè, đục.
(function(){
 const KEY='kian-voice',S=window.speechSynthesis;let cur=null,VS=[];
 function load(){if(S)VS=S.getVoices()||[]}
 if(S){load();if('onvoiceschanged' in S)S.addEventListener('voiceschanged',load)}
 // Điểm chất lượng của một giọng tiếng Anh (< 0 = giọng cũ, nghe rè)
 function score(v){const n=v.name||'',l=v.lang||'';let s=0;
  if(/en[-_]GB/i.test(l))s+=20;else if(/en[-_](US|AU|IE)/i.test(l))s+=8;else s+=4;
  if(/natural|neural|online|premium|enhanced|siri/i.test(n))s+=40;
  if(/google/i.test(n))s+=30;
  if(/^microsoft/i.test(n)&&!/online|natural|neural/i.test(n))s-=40; // giọng SAPI cài sẵn của Windows
  if(/^(daniel|serena|kate|stephanie|arthur|martha|oliver|jamie)\b/i.test(n))s+=12; // giọng Anh–Anh của Apple
  if(/desktop|espeak|compact|novelty|bad news|bells|boing|bubbles|cellos|whisper|zarvox|trinoids|albert|jester|organ|superstar|wobble/i.test(n))s-=40;
  return s}
 function list(){load();return VS.filter(v=>/^en/i.test(v.lang||'')).sort((a,b)=>score(b)-score(a))}
 function voice(){const want=(()=>{try{return localStorage.getItem(KEY)}catch(e){return null}})();
  if(want){const v=VS.find(x=>x.name===want);if(v)return v}return list()[0]}
 function tts(t,v){try{if(!S||!t)return;S.cancel();const u=new SpeechSynthesisUtterance(t);v=v||voice();
  u.lang=v?v.lang:'en-GB';if(v)u.voice=v;u.rate=.9;S.speak(u)}catch(e){}}
 window.speak=function(text,file){
  try{if(cur){cur.pause();cur=null}if(S)S.cancel()}catch(e){}
  if(file){try{cur=new Audio(file);cur.play().catch(()=>tts(text));return}catch(e){}}
  tts(text)};
 // Cho trang voice.html
 window.speakVoices={list,score,current:()=>voice(),
  set:name=>{try{name?localStorage.setItem(KEY,name):localStorage.removeItem(KEY)}catch(e){}},
  saved:()=>{try{return localStorage.getItem(KEY)}catch(e){return null}},
  test:(t,v)=>tts(t,v)};
})();
