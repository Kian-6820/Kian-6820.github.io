// ===== PHÁT ÂM DÙNG CHUNG (trang chủ, bài giảng, slide) =====
// speak(câu, file): có file ghi âm (trường "audio" trong data/dict.js) thì phát file,
// không có hoặc phát lỗi thì dùng giọng đọc của máy, ưu tiên giọng Anh–Anh (en-GB).
(function(){
 let cur=null;
 function voice(){const v=window.speechSynthesis?speechSynthesis.getVoices():[];return v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))}
 if(window.speechSynthesis)speechSynthesis.getVoices(); // nạp sẵn danh sách giọng
 function tts(t){try{if(!window.speechSynthesis||!t)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;const v=voice();if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
 window.speak=function(text,file){
  try{if(cur){cur.pause();cur=null}if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
  if(file){try{cur=new Audio(file);cur.play().catch(()=>tts(text));return}catch(e){}}
  tts(text)};
})();
