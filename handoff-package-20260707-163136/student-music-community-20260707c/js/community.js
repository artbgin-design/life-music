(function(){
  const list=UM.q("#community-list");if(!list)return;
  list.innerHTML=(window.COMMUNITY_POSTS||[]).map(p=>`<article class="post-card"><span class="badge">${UM.escape(p.category)}</span><h2><a href="community-post.html?id=${encodeURIComponent(p.id)}">${UM.escape(p.title)}</a></h2><p>${UM.escape(p.excerpt)}</p><div class="post-meta"><span>${UM.escape(p.author)}</span><time>${UM.escape(p.date)}</time><span>返信 ${p.replies}</span><span>${UM.escape(p.state)}</span></div><div class="tags">${p.tags.map(t=>`<span class="tag">#${UM.escape(t)}</span>`).join("")}</div><p><a class="btn secondary" href="community-post.html?id=${encodeURIComponent(p.id)}">詳細を見る</a></p></article>`).join("");
})();
