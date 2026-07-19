(function(){
  const C=window.SITE_CONFIG||{};
  const q=(s,p=document)=>p.querySelector(s);
  const qa=(s,p=document)=>[...p.querySelectorAll(s)];
  const normalizeDate=value=>{
    const match=String(value||"").trim().match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
    return match?`${match[1]}-${match[2].padStart(2,"0")}-${match[3].padStart(2,"0")}`:String(value||"").trim()
  };
  const parseCSV=text=>{
    const rows=[];let row=[],cell="",quoted=false;
    for(let i=0;i<text.length;i++){
      const ch=text[i],next=text[i+1];
      if(ch==='"'&&quoted&&next==='"'){cell+='"';i++}
      else if(ch==='"'){quoted=!quoted}
      else if(ch===","&&!quoted){row.push(cell);cell=""}
      else if((ch==="\n"||ch==="\r")&&!quoted){
        if(ch==="\r"&&next==="\n")i++;
        row.push(cell);
        if(row.some(v=>v!==""))rows.push(row);
        row=[];cell=""
      }else cell+=ch
    }
    if(cell!==""||row.length){row.push(cell);rows.push(row)}
    return rows
  };
  const rowsToObjects=text=>{
    const rows=parseCSV(String(text||"").replace(/^\uFEFF/,""));
    if(rows.length<2)return [];
    const headers=rows[0].map(h=>h.trim());
    return rows.slice(1).map(cols=>Object.fromEntries(headers.map((h,i)=>[h,(cols[i]||"").trim()]))).filter(row=>Object.values(row).some(Boolean))
  };

  window.UM={
    q,qa,dataError:"",
    escape:(v="")=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),
    sourceLabel:t=>({provided:"提供音源",youtube:"YouTube紹介","official-site":"公式サイト紹介"}[t]||"紹介"),
    parseCSV,
    async loadTracks(){
      try{
        let csvText=typeof window.TRACKS_CSV==="string"?window.TRACKS_CSV:"";
        if(!csvText){
          let response;
          for(let attempt=0;attempt<5;attempt++){
            try{
              response=await fetch(`data/tracks.csv?v=${encodeURIComponent(C.dataVersion||Date.now())}`,{cache:"no-store"});
              if(response.ok)break;
            }catch{}
            await new Promise(resolve=>setTimeout(resolve,300));
          }
          if(!response||!response.ok){
            window.UM.dataError="楽曲データを読み込めませんでした。ページを再読み込みしてください。";
            return []
          }
          csvText=await response.text();
        }
        return rowsToObjects(csvText).filter(t=>t.id).map(t=>{
          const homeOrder=Number(t.homeOrder)||999;
          const pickOrder=Number(t.pickOrder)||999;
          const sourceType=t.audioURL?"provided":(UM.youtubeId(t.externalURL)?"youtube":(t.externalURL?"official-site":""));
          return {
            ...t,
            publish:Number(t.publish)||0,
            homeDisplay:homeOrder<999?1:0,
            homeOrder,
            pickDisplay:pickOrder<=3?1:0,
            pickOrder,
            sourceType,
            vibeEnergetic:Number(t.vibeEnergetic)||0,
            vibeMelancholy:Number(t.vibeMelancholy)||0,
            vibeCool:Number(t.vibeCool)||0,
            vibeFocus:Number(t.vibeFocus)||0,
            vibeRelax:Number(t.vibeRelax)||0,
            tags:[],
            description:t.studentReview||"",
            reviewHeadline:(t.studentReview||"紹介文を準備中です。").slice(0,120),
            pickStart:normalizeDate(t.pickStart),
            pickEnd:normalizeDate(t.pickEnd),
            publishedAt:normalizeDate(t.publishedAt),
            featured:pickOrder<=3?"student":""
          }
        });
      }catch{
        window.UM.dataError="楽曲データを読み込めませんでした。ローカルサーバーを再起動してください。";
        return []
      }
    },
    async loadArtists(){
      const defaults={
        YUTO:{artist:"YUTO",featureTitle:"YUTOについて",homeIntro:"学生編集部が注目するミュージシャン。",profileBody:"YUTOの活動歴、音楽的な特徴、学生が応援したい理由をここに入力します。",profileImage:"assets/images/pickup-image/YUTO-main01.png"},
        Noel:{artist:"Noel",featureTitle:"Noelについて",homeIntro:"まっすぐな歌声と静かな情景が印象に残るミュージシャン。",profileBody:"Noelの活動歴、音楽的な特徴、学生が応援したい理由をここに入力します。",profileImage:"assets/images/pickup-image/Noel-image1.png"},
        Omega5:{artist:"Omega5",featureTitle:"Omega5について",homeIntro:"疾走感のある音像とギターの表情が印象的なミュージシャン。",profileBody:"Omega5の活動歴、音楽的な特徴、学生が応援したい理由をここに入力します。",profileImage:"assets/images/pickup-image/Omega5-image01.png"}
      };
      try{
        const response=await fetch(`data/artists.csv?v=${encodeURIComponent(C.dataVersion||Date.now())}`,{cache:"no-store"});
        if(!response.ok)return defaults;
        const rows=rowsToObjects(await response.text()).filter(r=>r.artist);
        return rows.reduce((map,row)=>{
          map[row.artist]={...defaults[row.artist],...row};
          return map
        },{...defaults})
      }catch{return defaults}
    },
    youtubeId(url=""){
      try{
        const u=new URL(url);
        if(u.hostname.includes("youtu.be"))return u.pathname.slice(1).split("/")[0];
        if(u.pathname.includes("/embed/"))return u.pathname.split("/embed/")[1].split("/")[0];
        if(u.pathname.includes("/shorts/"))return u.pathname.split("/shorts/")[1].split("/")[0];
        return u.searchParams.get("v")||""
      }catch{return ""}
    },
    showToast(msg){
      const old=q(".toast");if(old)old.remove();
      const el=document.createElement("div");
      el.className="toast";el.setAttribute("role","status");el.textContent=msg;
      document.body.append(el);setTimeout(()=>el.remove(),3000)
    },
    async assetExists(url){if(!url)return false;try{const r=await fetch(url,{method:"HEAD"});return r.ok}catch{return false}}
  };

  qa("[data-site-name]").forEach(el=>el.textContent=C.siteName||"Undiscovered Music Lab");
  qa("[data-tagline]").forEach(el=>el.textContent=C.tagline||"");
  qa("[data-project-description]").forEach(el=>el.textContent=C.projectDescription||"");
  qa("[data-footer-text]").forEach(el=>el.textContent=C.footerText||"");
  qa("[data-trial]").forEach(el=>{el.hidden=!C.showTrialBanner});
  qa("[data-contact]").forEach(el=>{
    if(C.contact){el.textContent=C.contact;if(/^https?:|^mailto:/.test(C.contact))el.href=C.contact}
    else{el.textContent="お問い合わせ窓口は準備中です";el.removeAttribute("href")}
  });
  qa("[data-recommend]").forEach(el=>{
    if(C.formURL){el.href=C.formURL;el.target="_blank";el.rel="noopener noreferrer";el.textContent="推薦フォームを開く →"}
    else{el.removeAttribute("href");el.setAttribute("aria-disabled","true");el.classList.add("disabled");el.textContent="推薦フォームは準備中です"}
  });
  qa("[data-original-form]").forEach(el=>{
    if(C.originalSongFormURL){el.href=C.originalSongFormURL;el.target="_blank";el.rel="noopener noreferrer";el.textContent="オリジナル曲応募フォームを開く →"}
    else{el.removeAttribute("href");el.setAttribute("aria-disabled","true");el.classList.add("disabled");el.textContent="応募フォームは準備中です"}
  });
  const menu=q("#menu-button"),nav=q("#site-nav");
  if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
  qa("[data-unavailable]").forEach(el=>el.addEventListener("click",()=>UM.showToast("現在は試験運用中のため、この機能は利用できません")));
})();
