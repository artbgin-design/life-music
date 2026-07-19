(function(){
  const e=window.UM.escape;
  const cover=t=>{
    if(t.coverImage)return `<img class="art" src="${e(t.coverImage)}" data-fallback="${e(SITE_CONFIG.placeholderImage)}" alt="${e(t.artist)}「${e(t.title)}」のサムネイル" loading="lazy" width="600" height="600">`;
    const theme=[...String(t.id)].reduce((n,c)=>n+c.charCodeAt(0),0)%4;
    return `<div class="generated-cover cover-${theme}" role="img" aria-label="${e(t.artist)}「${e(t.title)}」の自動カバー"><span>${e((t.title||"M").slice(0,1))}</span><i></i></div>`
  };
  window.trackCard=function(t){
    const detail=`track.html?id=${encodeURIComponent(t.id)}`;
    const isPick=Number(t.pickDisplay)===1;
    let media="";
    if(t.sourceType==="youtube")media=UM.youtubeId(t.externalURL)?`<a class="btn" href="${e(t.externalURL)}" target="_blank" rel="noopener noreferrer">YouTubeで開く ↗</a>`:`<span class="status">YouTubeリンク準備中</span>`;
    else if(t.sourceType==="official-site")media=t.externalURL?`<a class="btn" href="${e(t.externalURL)}" target="_blank" rel="noopener noreferrer">公式サイトで聴く →</a>`:`<span class="status">公式リンク準備中</span>`;
    else media=t.audioURL?`<audio controls preload="none" src="${e(t.audioURL)}" aria-label="${e(t.title)} ${e(t.artist)}"></audio>`:`<span class="status">音源準備中</span>`;
    return `<article class="track-card">
      ${isPick?`<a class="art-link" href="${detail}" aria-label="${e(t.title)}の特集">${cover(t)}</a>`:`<div class="art-link">${cover(t)}</div>`}
      <div class="card-body">
        <div class="meta"><span class="badge">${UM.sourceLabel(t.sourceType)}</span>${t.featured?`<span class="badge accent">Student Pick</span>`:""}</div>
        <p class="artist">${e(t.artist)}</p>
        <h3 class="track-title">${isPick?`<a href="${detail}">${e(t.title)}</a>`:e(t.title)}</h3>
        <div class="meta">${[t.musicOrigin,t.genre,t.vocalType,t.region].filter(Boolean).map(v=>`<span class="tag">${e(v)}</span>`).join("")}</div>
        <p class="review-headline">${e(t.reviewHeadline||"紹介文を準備中です。")}</p>
        <div class="card-actions">${media}${isPick?`<a class="btn secondary" href="${detail}">ミュージシャン特集を読む</a>`:""}</div>
      </div>
    </article>`;
  };
  window.homeTrackCard=function(t){
    const isYoutube=t.sourceType==="youtube";
    const media=isYoutube
      ? (UM.youtubeId(t.externalURL)?`<a class="btn" href="${e(t.externalURL)}" target="_blank" rel="noopener noreferrer">YouTubeで開く ↗</a>`:`<span class="status">YouTubeリンク準備中</span>`)
      : (t.audioURL?`<audio controls preload="none" src="${e(t.audioURL)}" aria-label="${e(t.title)} ${e(t.artist)}"></audio>`:`<span class="status">音源準備中</span>`);
    return `<article class="track-card home-track-card${isYoutube?" youtube-simple-card":""}">
      ${isYoutube?"":`<div class="art-link">${cover(t)}</div>`}
      <div class="card-body">
        <div class="meta"><span class="badge">${UM.sourceLabel(t.sourceType)}</span></div>
        <p class="artist">${e(t.artist)}</p>
        <h3 class="track-title">${e(t.title)}</h3>
        <div class="meta">${[t.musicOrigin,t.genre,t.vocalType,t.region].filter(Boolean).map(v=>`<span class="tag">${e(v)}</span>`).join("")}</div>
        <p class="review-headline">${e(t.reviewHeadline||"紹介文を準備中です。")}</p>
        <div class="card-actions">${media}</div>
      </div>
    </article>`;
  };
  window.hydrateCards=async function(root=document){
    UM.qa("img[data-fallback]",root).forEach(img=>img.addEventListener("error",()=>{if(img.src!==new URL(img.dataset.fallback,location.href).href)img.src=img.dataset.fallback},{once:true}));
    UM.qa("audio",root).forEach(audio=>{
      audio.addEventListener("play",()=>UM.qa("audio").filter(a=>a!==audio).forEach(a=>a.pause()));
      audio.addEventListener("error",()=>{const status=document.createElement("p");status.className="status";status.textContent="音源を読み込めませんでした";audio.replaceWith(status)},{once:true})
    });
  };
})();
