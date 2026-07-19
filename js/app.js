(async function(){
  const allTracks=await UM.loadTracks();
  const artistProfiles=await UM.loadArtists();
  const tracks=allTracks.filter(t=>Number(t.publish)===1);
  const isHome=document.body.dataset.page==="home";
  const list=UM.q("#track-list"),localList=UM.q("#local-track-list"),youtubeList=UM.q("#youtube-track-list"),picks=UM.q("#student-picks-list");
  const state={origin:"",vocal:"",featured:false};
  const pickImageByArtist={
    YUTO:"assets/images/pickup-image/YUTO-main01.png",
    Noel:"assets/images/pickup-image/Noel-image1.png",
    Omega5:"assets/images/pickup-image/Omega5-image01.png"
  };
  const artistBags=new Map();

  function matches(t){
    return (!state.origin||t.musicOrigin===state.origin)&&
      (!state.vocal||t.vocalType===state.vocal)&&
      (!state.featured||Number(t.pickDisplay)===1)
  }
  function shuffled(items){
    const copy=[...items];
    for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
    return copy
  }
  function nextFromBag(key,items){
    if(!items.length)return null;
    let bag=artistBags.get(key)||[];
    if(!bag.length)bag=shuffled(items);
    const selected=bag.pop();
    artistBags.set(key,bag);
    return selected||null
  }
  function profileFor(artist){return artistProfiles[artist]||{artist,homeIntro:"ミュージシャン紹介文を準備中です。",profileBody:"ミュージシャンの経歴、特徴、推薦の言葉を準備中です。"}}
  function pickupImage(t){
    const profile=profileFor(t.artist);
    return profile.profileImage||t.pickupImage||t.artistImage||pickImageByArtist[t.artist]||t.coverImage||SITE_CONFIG.placeholderImage
  }
  function playableByArtist(artist){
    return tracks.filter(t=>t.artist===artist&&t.sourceType==="provided"&&t.audioURL)
  }
  function playArtistPick(card,artist){
    const target=UM.q("[data-pick-player]",card);
    const songs=playableByArtist(artist);
    if(!target)return;
    const song=nextFromBag(`artist:${artist}`,songs);
    if(!song){target.innerHTML=`<p class="status">このミュージシャンの再生できる曲を準備中です。</p>`;return}
    target.innerHTML=`<p class="now-playing">再生中：${UM.escape(song.title)}</p>`;
    const audio=document.createElement("audio");
    audio.controls=true;
    audio.preload="none";
    audio.src=song.audioURL;
    audio.setAttribute("aria-label",`${song.title} ${song.artist}`);
    audio.addEventListener("play",()=>UM.qa("audio").filter(a=>a!==audio).forEach(a=>a.pause()));
    audio.addEventListener("ended",()=>playArtistPick(card,artist),{once:true});
    audio.addEventListener("error",()=>{target.innerHTML=`<p class="status">音源を読み込めませんでした。</p>`},{once:true});
    target.append(audio);
    audio.play().catch(()=>UM.showToast("プレイヤーの再生ボタンを押してください"))
  }
  function renderPicks(){
    if(!picks)return;
    const today=new Date().toISOString().slice(0,10);
    const active=tracks.filter(t=>Number(t.pickDisplay)===1&&(!t.pickStart||t.pickStart<=today)&&(!t.pickEnd||t.pickEnd>=today)).sort((a,b)=>a.pickOrder-b.pickOrder).slice(0,3);
    picks.innerHTML=active.length?active.map(t=>{
      const profile=profileFor(t.artist);
      return `<article class="pick-card pickup-musician-card" data-pick-artist="${UM.escape(t.artist)}">
        <p class="feature-label">Student Pick</p>
        <h3 class="pickup-artist">${UM.escape(t.artist)}</h3>
        <img class="pickup-image" src="${UM.escape(pickupImage(t))}" data-fallback="${UM.escape(SITE_CONFIG.placeholderImage)}" alt="${UM.escape(t.artist)}の紹介画像" loading="lazy" width="640" height="420">
        <p class="pickup-song">特集曲：${UM.escape(t.title)}</p>
        <p>${UM.escape(profile.homeIntro||"ミュージシャン紹介文を準備中です。")}</p>
        <div class="pickup-actions">
          <button class="btn" type="button" data-pick-play>このミュージシャンの曲を聴く</button>
          <a class="btn secondary" href="track.html?id=${encodeURIComponent(t.id)}">ミュージシャン特集を読む →</a>
        </div>
        <div class="pickup-player" data-pick-player></div>
        <p class="pick-period">特集期間：${UM.escape(t.pickStart||"準備中")}〜${UM.escape(t.pickEnd||"")}</p>
      </article>`
    }).join(""):`<div class="empty">次のStudent Pickを準備中です。</div>`;
    hydrateCards(picks);
    UM.qa("[data-pick-play]",picks).forEach(button=>button.addEventListener("click",()=>{
      const card=button.closest("[data-pick-artist]");
      playArtistPick(card,card.dataset.pickArtist)
    }))
  }
  function render(){
    if(isHome){
      const source=tracks.filter(t=>Number(t.homeDisplay)===1).sort((a,b)=>a.homeOrder-b.homeOrder).slice(0,15);
      const local=source.filter(t=>t.sourceType==="provided").slice(0,6);
      const youtube=source.filter(t=>t.sourceType==="youtube").slice(0,9);
      localList.innerHTML=local.length?local.map(homeTrackCard).join(""):`<div class="empty">${UM.escape(UM.dataError||"サイト内音源を準備中です。")}</div>`;
      youtubeList.innerHTML=youtube.length?youtube.map(homeTrackCard).join(""):`<div class="empty">${UM.escape(UM.dataError||"YouTube紹介を準備中です。")}</div>`;
      hydrateCards(localList);hydrateCards(youtubeList);
      return
    }
    if(!list)return;
    const source=tracks.filter(matches);
    list.innerHTML=source.length?source.map(trackCard).join(""):`<div class="empty">${UM.escape(UM.dataError||"条件に合う楽曲がありません。条件を変えてお試しください。")}</div>`;
    const summary=UM.q("#results-summary");if(summary)summary.textContent=`${source.length}件の楽曲を表示`;
    const chips=UM.q("#active-filters");
    if(chips){
      const vals=[state.origin,state.vocal,state.featured&&"Student Pick"].filter(Boolean);
      chips.innerHTML=vals.map(v=>`<span class="chip">${UM.escape(v)}</span>`).join("")
    }
    UM.qa("[data-filter-value]").forEach(button=>{
      const key=button.dataset.filterKey;
      button.classList.toggle("active",state[key]===button.dataset.filterValue)
    });
    hydrateCards(list)
  }

  renderPicks();
  UM.qa("[data-filter-value]").forEach(button=>button.addEventListener("click",()=>{
    const key=button.dataset.filterKey,value=button.dataset.filterValue;
    state[key]=state[key]===value?"":value;
    render()
  }));
  const featuredOnly=UM.q("#featured-only");
  if(featuredOnly)featuredOnly.addEventListener("change",()=>{state.featured=featuredOnly.checked;render()});
  const reset=UM.q("#reset");
  if(reset)reset.addEventListener("click",()=>{state.origin="";state.vocal="";state.featured=false;if(featuredOnly)featuredOnly.checked=false;render()});

  const result=UM.q("#discovery-result");
  const shuffleBags={japanese:[],global:[],youtube:[]};
  const lastPlayed={japanese:"",global:"",youtube:""};
  function candidatesFor(kind){
    if(kind==="japanese")return tracks.filter(t=>t.sourceType==="provided"&&t.audioURL&&t.musicOrigin==="邦楽");
    if(kind==="global")return tracks.filter(t=>t.sourceType==="provided"&&t.audioURL&&t.musicOrigin==="洋楽");
    return tracks.filter(t=>t.sourceType==="youtube"&&UM.youtubeId(t.externalURL))
  }
  function nextRandom(kind){
    if(!shuffleBags[kind].length){
      shuffleBags[kind]=shuffled(candidatesFor(kind));
      if(shuffleBags[kind].length>1&&shuffleBags[kind][shuffleBags[kind].length-1].id===lastPlayed[kind])shuffleBags[kind].unshift(shuffleBags[kind].pop())
    }
    const selected=shuffleBags[kind].pop();if(selected)lastPlayed[kind]=selected.id;return selected
  }
  function showDiscovery(kind){
    if(!result)return;
    const t=nextRandom(kind);
    if(!t){result.innerHTML=`<p class="status">この入口の楽曲は現在準備中です。</p>`;return}
    const label={japanese:"邦楽",global:"洋楽",youtube:"YouTube"}[kind];
    result.innerHTML=`<p class="kicker">${label}からランダム選曲</p><div class="discovery-now"><div><strong>${UM.escape(t.title)}</strong><span>${UM.escape(t.artist)}</span></div><button class="btn secondary" data-next-discovery="${kind}">別の一曲を選ぶ</button></div><p>${UM.escape(t.reviewHeadline||t.studentReview||"")}</p><div id="discovery-player"></div>`;
    const player=UM.q("#discovery-player",result);
    if(t.sourceType==="provided"&&t.audioURL){
      const audio=document.createElement("audio");
      audio.controls=true;
      audio.src=t.audioURL;
      audio.addEventListener("play",()=>UM.qa("audio").filter(a=>a!==audio).forEach(a=>a.pause()));
      audio.addEventListener("ended",()=>showDiscovery(kind),{once:true});
      audio.addEventListener("error",()=>{player.innerHTML=`<p class="status">音源を読み込めませんでした。</p>`});
      player.append(audio);
      audio.play().catch(()=>UM.showToast("プレイヤーの再生ボタンを押してください"))
    }else if(t.sourceType==="youtube"&&UM.youtubeId(t.externalURL)){
      player.innerHTML=`<a class="btn" href="${UM.escape(t.externalURL)}" target="_blank" rel="noopener noreferrer">YouTubeで開く ↗</a>`
    }else player.innerHTML=`<p class="status">再生リンクを準備中です。</p>`;
    const next=UM.q("[data-next-discovery]",result);if(next)next.addEventListener("click",()=>showDiscovery(kind))
  }
  UM.qa("[data-discovery]").forEach(button=>button.addEventListener("click",()=>showDiscovery(button.dataset.discovery)));
  render()
})();
