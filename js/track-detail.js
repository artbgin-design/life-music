(async function(){
  const root=UM.q("#track-detail"),id=new URLSearchParams(location.search).get("id");
  const tracks=(await UM.loadTracks()).filter(t=>Number(t.publish)===1);
  const artistProfiles=await UM.loadArtists();
  const t=tracks.find(x=>x.id===id);
  const pickImageByArtist={
    YUTO:"assets/images/pickup-image/YUTO-main01.png",
    Noel:"assets/images/pickup-image/Noel-image1.png",
    Omega5:"assets/images/pickup-image/Omega5-image01.png"
  };
  if(!root)return;
  if(!t){
    root.innerHTML=`<div class="empty"><h1>特集が見つかりません</h1><p>URLが正しくないか、現在は公開されていません。</p><a class="btn" href="index.html#student-picks">Student Picksへ戻る</a></div>`;
    return
  }
  const profile={artist:t.artist,featureTitle:`${t.artist}について`,profileBody:"ミュージシャンの経歴、特徴、推薦の言葉を準備中です。",...(artistProfiles[t.artist]||{})};
  document.title=`${t.artist} 特集 | ${SITE_CONFIG.siteName}`;
  const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=profile.profileBody||t.reviewHeadline;
  let media="";
  if(t.sourceType==="youtube")media=UM.youtubeId(t.externalURL)?`<a class="btn" href="${UM.escape(t.externalURL)}" target="_blank" rel="noopener noreferrer">YouTubeで開く ↗</a>`:`<span class="status">YouTubeリンク準備中</span>`;
  else if(t.sourceType==="official-site")media=t.externalURL?`<a class="btn" href="${UM.escape(t.externalURL)}" target="_blank" rel="noopener noreferrer">公式サイトで聴く →</a>`:`<span class="status">公式リンク準備中</span>`;
  else media=t.audioURL?`<audio class="feature-audio" controls preload="none" src="${UM.escape(t.audioURL)}" aria-label="${UM.escape(t.title)} ${UM.escape(t.artist)}"></audio>`:`<span class="status">音源準備中</span>`;
  const theme=[...String(t.id)].reduce((n,c)=>n+c.charCodeAt(0),0)%4;
  const art=t.coverImage?`<img class="detail-art" src="${UM.escape(t.coverImage)}" data-fallback="${UM.escape(SITE_CONFIG.placeholderImage)}" alt="${UM.escape(t.artist)}「${UM.escape(t.title)}」のサムネイル" width="700" height="700">`:`<div class="detail-art generated-cover cover-${theme}" role="img" aria-label="${UM.escape(t.title)}の自動カバー"><span>${UM.escape(t.title.slice(0,1))}</span><i></i></div>`;
  const artistImage=profile.profileImage||t.pickupImage||t.artistImage||pickImageByArtist[t.artist]||"";
  const sameArtist=tracks.filter(x=>x.id!==t.id&&x.artist===t.artist);
  root.innerHTML=`<article class="detail feature-detail">
      ${art}
      <div>
        <div class="meta"><span class="badge">${UM.sourceLabel(t.sourceType)}</span>${t.pickDisplay?`<span class="badge accent">Student Pick</span>`:""}</div>
        <p class="artist">${UM.escape(t.artist)}</p>
        <h1>${UM.escape(t.title)}</h1>
        <div class="meta">${[t.musicOrigin,t.genre,t.vocalType,t.region].filter(Boolean).map(v=>`<span class="tag">${UM.escape(v)}</span>`).join("")}</div>
        <p class="lead">${UM.escape(t.reviewHeadline)}</p>
        ${media}
        <div class="detail-links top-detail-links">
          <a class="btn secondary" href="index.html#student-picks">ホームのStudent Picksへ戻る</a>
          ${t.officialSiteURL?`<a class="btn secondary" href="${UM.escape(t.officialSiteURL)}" target="_blank" rel="noopener noreferrer">公式サイト →</a>`:""}
          ${t.socialURL?`<a class="btn secondary" href="${UM.escape(t.socialURL)}" target="_blank" rel="noopener noreferrer">公式SNS →</a>`:""}
        </div>
      </div>
    </article>
    <section class="artist-profile">
      <div>
        <p class="kicker">Artist Feature</p>
        <h2>${UM.escape(profile.featureTitle||`${t.artist}について`)}</h2>
        <p class="review-full">${UM.escape(profile.profileBody||"ミュージシャンの経歴、特徴、推薦の言葉を準備中です。")}</p>
        <p><strong>紹介：</strong>${UM.escape(t.recommendedBy||"学生編集部")} ／ ${UM.escape(t.studentCategory||"ミュージシャン紹介")}<br><strong>掲載日：</strong>${UM.escape(t.publishedAt||"準備中")}</p>
      </div>
      ${artistImage?`<img class="artist-profile-image" src="${UM.escape(artistImage)}" data-fallback="${UM.escape(SITE_CONFIG.placeholderImage)}" alt="${UM.escape(t.artist)}の紹介画像" loading="lazy" width="520" height="360">`:""}
    </section>
    <section class="related">
      <div class="section-head"><h2>${UM.escape(t.artist)}のほかの楽曲</h2></div>
      <div class="grid tracks">${sameArtist.slice(0,6).map(trackCard).join("")||`<p class="empty">同じミュージシャンの追加楽曲は、現在準備中です。</p>`}</div>
    </section>`;
  hydrateCards(root)
})();
