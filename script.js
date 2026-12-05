document.addEventListener("DOMContentLoaded",()=>{
  const opening=document.getElementById("opening");
  const site=document.getElementById("site");
  const openBtn=document.getElementById("openBtn");

  openBtn.addEventListener("click",()=>{
    opening.style.transition="opacity .8s ease, transform .8s ease";
    opening.style.opacity="0"; opening.style.transform="scale(1.03)";
    setTimeout(()=>{opening.remove();site.classList.remove("hidden");initSite();window.scrollTo(0,0)},800);
  });

  function initSite(){
    createParticles();
    observeReveals();
    createStars();
    startCountdown();
    initReasons();
    initLetter();
    initCursor();
    initNav();
  }

  function observeReveals(){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}
      })
    },{threshold:.1});
    document.querySelectorAll(".reveal").forEach((el,i)=>{
      el.style.transitionDelay=(Math.min(i%4,3)*70)+"ms";
      observer.observe(el);
    });
  }

  function createParticles(){
    const wrap=document.getElementById("particles");
    for(let i=0;i<28;i++){
      const p=document.createElement("i");
      p.className="particle";
      p.style.left=Math.random()*100+"%";
      p.style.setProperty("--t",(12+Math.random()*18)+"s");
      p.style.animationDelay=(-Math.random()*20)+"s";
      wrap.appendChild(p);
    }
  }

  function initCursor(){
    if(matchMedia("(pointer:fine)").matches){
      const glow=document.getElementById("cursorGlow");
      glow.style.display="block";
      window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
    }
  }

  function initNav(){
    document.querySelectorAll(".nav-links a").forEach(a=>{
      a.addEventListener("click",()=>document.querySelector(".nav-links a.active")?.classList.remove("active"));
    });
  }

  const toast=document.getElementById("toast");
  function showToast(text){
    toast.textContent=text;toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer=setTimeout(()=>toast.classList.remove("show"),4200);
  }

  function initReasons(){
    document.querySelectorAll(".reason-card").forEach(card=>{
      card.addEventListener("click",()=>{
        document.querySelectorAll(".reason-card.active").forEach(x=>x.classList.remove("active"));
        card.classList.add("active");
        showToast(card.dataset.title+" — "+card.dataset.message);
      });
    });
  }

  function initLetter(){
    const modal=document.getElementById("letterModal"), btn=document.getElementById("letterBtn");
    const close=document.getElementById("closeLetter"), textEl=document.getElementById("letterText");
    btn.addEventListener("click",()=>modal.style.display="block");
    close.addEventListener("click",()=>modal.style.display="none");
    const letter=`শুভ জন্মদিন, আমার গ্র্যাজুয়েট বউ! ❤️

শুভ জন্মদিন আমার প্রিয় লোপা। ❤️

আজকের দিনটা আমার কাছেও ভীষণ বিশেষ। কারণ এই দিনেই পৃথিবীতে এসেছিল এমন একজন মানুষ, যাকে ঘিরে আজ আমার কত শত স্বপ্ন, কত শত কল্পনা আর বেঁচে থাকার কত সুন্দর সুন্দর ইচ্ছা।

জন্মদিনের অনেক অনেক শুভেচ্ছা, আমার গ্র্যাজুয়েট বউ। তোমার জন্য রইল মন থেকে অনেক অনেক দোয়া, ভালোবাসা আর অফুরন্ত শুভকামনা। আল্লাহ যেন তোমার জীবনের প্রতিটা পদক্ষেপ সহজ করে দেন, তোমার প্রতিটা স্বপ্ন পূরণ করেন এবং তোমার সামনের পথচলাটা অনেক বেশি সুন্দর করে দেন। আর একটা ছোট্ট চাওয়া আছে, তোমার এই সুন্দর পথচলাটা যেন আমার হাত ধরেই হয়। জীবনের প্রতিটা নতুন অধ্যায়ে যেন আমি তোমার পাশে থাকতে পারি।

জানো, আমার সবচেয়ে বড় চাওয়া কী? আল্লাহর কাছে দোয়া করি, আজকের জন্মদিনটাই যেন তোমার জীবনের একমাত্র জন্মদিন হয়, যেটা আমাদের একসঙ্গে কাটানো হলো না। সামনের জন্মদিনগুলোতে যেন তোমার পাশে থাকতে পারি। শুধু পাশে থাকাই নয়, তোমার জন্মদিনের সকালটা যেন শুরু হয় এই বলদটার মুখ দেখে। সবার আগে যেন আমিই তোমাকে জন্মদিনের শুভেচ্ছা জানাতে পারি, তোমার মুখের হাসিটা দেখতে পারি। তোমার প্রতিটা বিশেষ দিনে তোমার সবচেয়ে কাছের মানুষ হয়ে থাকতে চাই। তোমার আনন্দের কারণ হতে চাই, মন খারাপের সময় ভরসার জায়গা হতে চাই।

আর হ্যাঁ, একটা কথা! টেনশন একটু কম করেন, ম্যাডাম। এত টেনশন করলে তো একদিন সত্যিই ফুটুস করে মরে যাবেন! তখন এই বলদটার কী হবে বলেন তো? আপনার সঙ্গে দেখা এত এত স্বপ্ন, একসঙ্গে কাটানোর এত পরিকল্পনা, এতগুলো ইচ্ছা, সবকিছু কার সঙ্গে পূরণ করব? তাই প্লিজ, নিজের একটু যত্ন নেবেন। সবকিছু নিয়ে এত চিন্তা করবেন না। মন খারাপ হলে মনে রাখবেন, সবকিছু একদিন ঠিক হয়ে যাবে, ইনশাআল্লাহ। বেশি বেশি দোয়া করবেন। আল্লাহর ওপর ভরসা রাখবেন। আমি বিশ্বাস করি, আমাদের জন্যও নিশ্চয়ই অনেক সুন্দর কিছু অপেক্ষা করছে।

আর আমার জন্যও একটু দোয়া করবেন। যেন জীবনের সব বাধা পেরিয়ে তোমার পাশে গিয়ে দাঁড়াতে পারি। যেন শুধু কিছুদিনের জন্য নয়, সারাজীবনের জন্য তোমার মানুষ হয়ে থাকতে পারি। তোমার ভালো-মন্দ, হাসি-কান্না, অভিমান, রাগ সবকিছুর সঙ্গী হতে পারি। জীবনের শেষ বয়সেও যেন তোমার হাতটা ধরে বলতে পারি, "দেখো, কতটা পথ একসঙ্গে পেরিয়ে এলাম!"

আমি জানি না ভবিষ্যৎ আমাদের জন্য ঠিক কী লিখে রেখেছে। তবে আমি মন থেকে চাই, সেই ভবিষ্যতের প্রতিটা সুন্দর গল্পে তুমি আর আমি যেন একসঙ্গেই থাকি।

তোমাকে নিয়ে আমার স্বপ্নগুলো খুব সাধারণ, অথচ আমার কাছে ভীষণ মূল্যবান। একসঙ্গে একটা সুন্দর সকাল দেখা, ছোট ছোট বিষয়ে ঝগড়া করা, আবার একটু পরেই সব ভুলে যাওয়া, তোমার পছন্দের জিনিসগুলো মনে রাখা, তোমার মন খারাপের দিনে পাশে বসে থাকা। এমন হাজারো ছোট ছোট মুহূর্তে তোমার সঙ্গে একটা পুরো জীবন কাটাতে চাই।

শুভ জন্মদিন, আমার প্রিয় লোপা।

তুমি ভালো থেকো, হাসিখুশি থেকো, নিজের স্বপ্নগুলো পূরণ করো। তোমার জীবনের প্রতিটা দিন যেন আজকের দিনের চেয়েও সুন্দর হয়। আর তোমার জীবনের সেই সুন্দর দিনগুলোর প্রতিটাতে যেন আমার একটু হলেও জায়গা থাকে।

অনেক ভালোবাসি আপনাকে, আমার গ্র্যাজুয়েট বউ। আজ, আগামীকাল এবং জীবনের প্রতিটা আগামীতে। ❤️`;

    btn.addEventListener("click",()=>{
      modal.classList.add("open");modal.setAttribute("aria-hidden","false");
      textEl.textContent="";let i=0;clearInterval(window.letterTimer);
      window.letterTimer=setInterval(()=>{textEl.textContent+=letter[i++];if(i>=letter.length)clearInterval(window.letterTimer)},14);
    });
    function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
    close.addEventListener("click",closeModal);modal.querySelector(".modal-backdrop").addEventListener("click",closeModal);
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
  }

  function createStars(){
    const sky=document.getElementById("sky");
    const wishes=[
      "তোমার সব সুন্দর স্বপ্ন একদিন সত্যি হোক। ✨",
      "তোমার প্রতিটা সকাল নতুন আনন্দ নিয়ে আসুক। 🌷",
      "তুমি যেন সবসময় নিজের মতো করে হাসতে পারো। ❤️",
      "তোমার পথটা আলোয় ভরে উঠুক। 🌙",
      "জীবন তোমাকে তোমার প্রাপ্য সুন্দর মুহূর্তগুলো দিক। ✨",
      "তোমার আগামী বছরটা হোক আগের চেয়ে আরও সুন্দর। 💫"
    ];
    for(let i=0;i<95;i++){
      const s=document.createElement("button");s.className="star"+(Math.random()>.88?" big":"");
      s.style.left=(Math.random()*98+1)+"%";s.style.top=(Math.random()*90+2)+"%";
      s.style.setProperty("--d",(1.2+Math.random()*3.5)+"s");s.style.animationDelay=(-Math.random()*3)+"s";
      s.addEventListener("click",()=>{
        document.getElementById("wishBox").textContent=wishes[Math.floor(Math.random()*wishes.length)];
        document.getElementById("wishBox").classList.add("active");
        s.style.boxShadow="0 0 25px 7px rgba(255,180,210,.9)";
        setTimeout(()=>s.style.boxShadow="",800);
      });
      sky.appendChild(s);
    }
  }

  function startCountdown(){
    function update(){
      const now=new Date();let year=now.getFullYear();
      let target=new Date(year,11,10,0,0,0);
      if(now>=target)target=new Date(year+1,11,10,0,0,0);
      const diff=target-now;
      const day=Math.floor(diff/86400000),hour=Math.floor(diff/3600000)%24,min=Math.floor(diff/60000)%60,sec=Math.floor(diff/1000)%60;
      document.getElementById("days").textContent=String(day).padStart(2,"0");
      document.getElementById("hours").textContent=String(hour).padStart(2,"0");
      document.getElementById("minutes").textContent=String(min).padStart(2,"0");
      document.getElementById("seconds").textContent=String(sec).padStart(2,"0");
      document.getElementById("countdownTitle").textContent=(now.getMonth()===11&&now.getDate()===10)?"আজ তোমার বিশেষ দিন ❤️":"পরের জন্মদিন আসতে";
    }
    update();setInterval(update,1000);
  }

  // Optional local music: put assets/music.mp3 in the folder.
  const musicBtn=document.getElementById("musicBtn");
  let audio=null,playing=false;
  musicBtn.addEventListener("click",()=>{
    if(!audio)audio=new Audio("assets/music.mp3");
    if(!playing){audio.play().then(()=>{playing=true;musicBtn.textContent="Ⅱ";musicBtn.style.background="rgba(255,113,159,.14)"}).catch(()=>showToast("assets/music.mp3 ফাইলটি রাখলে এখানে গান চালু হবে।"))}
    else{audio.pause();playing=false;musicBtn.textContent="♪";musicBtn.style.background=""}
  });
});