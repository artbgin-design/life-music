(function(){
  const root=UM.q("#post-detail"),id=new URLSearchParams(location.search).get("id"),p=(window.COMMUNITY_POSTS||[]).find(x=>x.id===id);if(!root)return;
  if(!p){root.innerHTML=`<div class="empty"><h1>投稿が見つかりません</h1><a class="btn" href="community.html">掲示板へ戻る</a></div>`;return}
  document.title=`${p.title} | ${SITE_CONFIG.siteName}`;
  root.innerHTML=`<article class="prose"><span class="badge">${UM.escape(p.category)}</span><h1 class="page-title">${UM.escape(p.title)}</h1><div class="post-meta"><span>${UM.escape(p.author)}</span><time>${UM.escape(p.date)}</time><span>返信 ${p.replies}</span><span>${UM.escape(p.state)}</span></div><p class="review-full">${UM.escape(p.body)}</p><div class="tags">${p.tags.map(t=>`<span class="tag">#${UM.escape(t)}</span>`).join("")}</div><div class="actions"><button class="btn" data-unavailable>返信する（見本）</button><a class="btn secondary" href="community.html">掲示板へ戻る</a></div></article>`;
  UM.q("[data-unavailable]",root).addEventListener("click",()=>UM.showToast("現在は試験運用中のため、この機能は利用できません"));
})();
