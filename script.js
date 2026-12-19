let learned = 0;
let quizScore = 0;

// PROVINCES DATA
let provinces = {
  punjab: [
    {ur:"Dar-ul-Hakumat: Lahore", en:"Capital: Lahore - Dil walon ka shehar"},
    {ur:"Mashhoor Cheez: Badshahi Masjid, Minar-e-Pakistan", en:"Famous: Badshahi Masjid, Minar-e-Pakistan"},
    {ur:"Zuban: Punjabi, Urdu", en:"Language: Punjabi, Urdu"},
    {ur:"Khana: Sarson da Saag, Lassi", en:"Food: Sarson Saag, Lassi"},
    {ur:"Log: Mehmaan Nawaz, Zinda Dil", en:"People: Hospitable, Lively"}
  ],
  sindh: [
    {ur:"Dar-ul-Hakumat: Karachi", en:"Capital: Karachi - Shehar-e-Quaid"},
    {ur:"Mashhoor Cheez: Mazar-e-Quaid, Mohenjo Daro", en:"Famous: Mazar-e-Quaid, Mohenjo Daro"},
    {ur:"Zuban: Sindhi, Urdu", en:"Language: Sindhi, Urdu"},
    {ur:"Khana: Sindhi Biryani, Sajji", en:"Food: Sindhi Biryani"},
    {ur:"Samandar: Clifton Beach, Hawksbay", en:"Sea: Clifton Beach"}
  ],
  kpk: [
    {ur:"Dar-ul-Hakumat: Peshawar", en:"Capital: Peshawar - Sab se purana shehar"},
    {ur:"Mashhoor Cheez: Swat, Hunza Valley", en:"Famous: Swat, Hunza Valley"},
    {ur:"Zuban: Pashto, Urdu", en:"Language: Pashto, Urdu"},
    {ur:"Khana: Chapli Kabab, Kahwa", en:"Food: Chapli Kabab, Kahwa"},
    {ur:"Pehar: K2 ka rasta, Khubsurat wadyaan", en:"Mountains: Beautiful Valleys"}
  ],
  balochistan: [
    {ur:"Dar-ul-Hakumat: Quetta", en:"Capital: Quetta"},
    {ur:"Mashhoor Cheez: Gwadar Port, Hingol Park", en:"Famous: Gwadar Port"},
    {ur:"Zuban: Balochi, Brahui, Pashto", en:"Language: Balochi, Brahui"},
    {ur:"Khana: Sajji, Rosh", en:"Food: Sajji, Rosh"},
    {ur:"Rakba: Pakistan ka sab se bara suba", en:"Area: Biggest Province of Pakistan"}
  ]
};

let facts = [
  {ur:"Pakistan 14 August 1947 ko azaad hua.", en:"Pakistan got independence on 14 August 1947."},
  {ur:"Pakistan ka qaumi janwar Markhor hai.", en:"National animal of Pakistan is Markhor."},
  {ur:"K2 duniya ki dusri sab se unchi choti hai, Pakistan me hai.", en:"K2 is the 2nd highest mountain in the world, in Pakistan."},
  {ur:"Pakistan ka qaumi khel Hockey hai.", en:"National game of Pakistan is Hockey."},
  {ur:"Mohenjo Daro 5000 saal purani tehzeeb hai.", en:"Mohenjo Daro is a 5000 years old civilization."},
  {ur:"Pakistan me duniya ka sab se bara nehari nizam hai.", en:"Pakistan has the world's largest canal system."}
];
let fIndex = 0;
function nextFact(){
  fIndex = (fIndex+1) % facts.length;
  document.getElementById('todayUrdu').innerText = facts[fIndex].ur;
  document.getElementById('todayEng').innerText = facts[fIndex].en;
  learned++; document.getElementById('learnedCount').innerText = learned;
}

function showCategory(cat){
  document.querySelectorAll('.cat').forEach(b=>b.classList.remove('active'));
  document.getElementById('btn-'+cat).classList.add('active');
  let list = document.getElementById('provinceList');
  list.innerHTML = '';
  provinces[cat].forEach(item=>{
    let div = document.createElement('div');
    div.className = 'sentence';
    div.innerHTML = `<span><b>${item.ur}</b><br>${item.en}</span><button onclick="speakText('${item.en}')">🔊</button>`;
    list.appendChild(div);
  });
}

// FAMOUS PLACES
let places = [
  {name:"Badshahi Masjid", city:"Lahore, Punjab", desc:"Mughal Badshah Aurangzeb ne 1673 me banwai, Pakistan ki sab se bari masjidon me se ek hai."},
  {name:"Mazar-e-Quaid", city:"Karachi, Sindh", desc:"Quaid-e-Azam Muhammad Ali Jinnah ka mazar, Pakistan ki pehchan."},
  {name:"Faisal Masjid", city:"Islamabad", desc:"Duniya ki sab se bari masjidon me se ek, Margalla Hills ke paas."},
  {name:"Hunza Valley", city:"Gilgit Baltistan", desc:"Duniya ki sab se khubsurat wadi, log 100 saal tak jeete hain."},
  {name:"Mohenjo Daro", city:"Larkana, Sindh", desc:"5000 saal purani tehzeeb, duniya ki sab se purani shehron me se ek."},
  {name:"Swat Valley", city:"KPK", desc:"Pakistan ka Switzerland kehte hain, itna khubsurat hai."}
];
let pIndex = 0;
function nextPlace(){
  pIndex = (pIndex+1) % places.length;
  document.getElementById('placeName').innerText = places[pIndex].name;
  document.getElementById('placeCity').innerText = places[pIndex].city;
  document.getElementById('placeDesc').innerText = places[pIndex].desc;
}

// LEADERS
let leaders = [
  {ur:"Quaid-e-Azam Muhammad Ali Jinnah - Pakistan ke Bani", en:"Founder of Pakistan"},
  {ur:"Allama Iqbal - Shair-e-Mashriq, Pakistan ka khwab dekha", en:"Poet of the East, Dreamed of Pakistan"},
  {ur:"Liaquat Ali Khan - Pehle Wazir-e-Azam", en:"First Prime Minister"},
  {ur:"Abdul Sattar Edhi - Gareebon ka Masiha", en:"Angel of the Poor"}
];
function loadLeaders(){
  let box = document.getElementById('leaderList');
  leaders.forEach(l=>{
    let div = document.createElement('div');
    div.className = 'sentence';
    div.innerHTML = `<span><b>${l.ur}</b><br>${l.en}</span>`;
    box.appendChild(div);
  });
}

// QUIZ
let quiz = [
  {q:"Pakistan ka qaumi janwar konsa hai?", opts:["Sher","Markhor","Hiran","Bhalu"], ans:1},
  {q:"Pakistan kab azaad hua?", opts:["15 Aug 1947","14 Aug 1947","23 March 1940","25 Dec 1876"], ans:1},
  {q:"Pakistan ka dar-ul-hakumat konsa hai?", opts:["Lahore","Karachi","Islamabad","Quetta"], ans:2},
  {q:"Pakistan ka qaumi khel konsa hai?", opts:["Cricket","Football","Hockey","Kabbadi"], ans:2},
  {q:"K2 kahan hai?", opts:["Nepal","Pakistan","India","China"], ans:1}
];
let qIndex = 0;
function loadQuiz(){
  document.getElementById('quizQ').innerText = quiz[qIndex].q;
  document.getElementById('quizResult').innerText = '';
  let box = document.getElementById('quizOptions');
  box.innerHTML = '';
  quiz[qIndex].opts.forEach((opt,i)=>{
    let btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.innerText = opt;
    btn.onclick = ()=>{
      if(i===quiz[qIndex].ans){
        document.getElementById('quizResult').innerText = '🎉 Bilkul Sahi! Pakistan Zindabad!';
        quizScore+=10;
        document.getElementById('quizScore').innerText = quizScore;
      } else {
        document.getElementById('quizResult').innerText = '❌ Ghalat! Sahi jawab: '+quiz[qIndex].opts[quiz[qIndex].ans];
      }
    };
    box.appendChild(btn);
  });
}
function nextQuiz(){ qIndex = (qIndex+1) % quiz.length; loadQuiz(); }

function speakText(text){
  let msg = new SpeechSynthesisUtterance(text);
  msg.lang = 'en-US'; msg.rate = 0.8;
  window.speechSynthesis.speak(msg);
}

// REAL TRANSLATOR - KOI BHI JUMLA
let localDict = {
  "mujhe pakistan se pyaar hai":"I love Pakistan.",
  "pakistan zindabad":"Long live Pakistan.",
  "mera mulk pakistan hai":"My country is Pakistan.",
  "mujhe bhook lagi hai":"I am hungry."
};
async function translateMy(){
  let input = document.getElementById('myUrdu').value.trim();
  let resultEl = document.getElementById('myResult');
  if(!input){ alert('Pehle koi jumla likho!'); return; }
  resultEl.innerText = 'Translating... ⏳';
  let lower = input.toLowerCase();
  if(localDict[lower]){ resultEl.innerText = localDict[lower]; speakText(localDict[lower]); return; }
  try{
    let res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(input)}&langpair=auto|en`);
    let data = await res.json();
    resultEl.innerText = data.responseData.translatedText;
    speakText(data.responseData.translatedText);
  }catch(e){
    resultEl.innerText = 'Internet on karo, phir translate hoga!';
  }
}

showCategory('punjab');
loadLeaders();
loadQuiz();