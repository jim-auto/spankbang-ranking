const items = [
  {title:'夜ふかしトレンド — 今週の注目クリップ', meta:'TREND · 12:48', genre:'trend', change:'+12.4%', color:'linear-gradient(135deg,#722c53,#d46a79)', url:'https://jp.spankbang.com/'},
  {title:'Japanese Collection / Vol. 08', meta:'JAPANESE · 18:22', genre:'jp', change:'+8.7%', color:'linear-gradient(135deg,#132b4c,#36a8a1)', url:'https://jp.spankbang.com/'},
  {title:'新着ピックアップ：Friday Session', meta:'NEW · 09:31', genre:'new', change:'+6.2%', color:'linear-gradient(135deg,#4b245f,#e16cdb)', url:'https://jp.spankbang.com/'},
  {title:'Long Play — 深夜のベストセレクション', meta:'LONG PLAY · 42:10', genre:'long', change:'+4.9%', color:'linear-gradient(135deg,#293c21,#a9bf51)', url:'https://jp.spankbang.com/'},
  {title:'4K / HD — クリアな映像で楽しむ', meta:'4K / HD · 15:05', genre:'4k', change:'+3.8%', color:'linear-gradient(135deg,#253846,#6b9ed3)', url:'https://jp.spankbang.com/'},
  {title:'週末に見たい、静かな一本', meta:'JAPANESE · 21:16', genre:'jp', change:'+2.1%', color:'linear-gradient(135deg,#4e3024,#c79058)', url:'https://jp.spankbang.com/'}
];
const list = document.querySelector('#rankingList');
const search = document.querySelector('#searchInput');
const select = document.querySelector('#genreSelect');
const resultCount = document.querySelector('#resultCount');
let activeRange = 'daily';

function render(){
  const query = search.value.trim().toLowerCase();
  const genre = select.value;
  const shown = items.filter(item => (!query || `${item.title} ${item.meta}`.toLowerCase().includes(query)) && (genre === 'all' || item.genre === genre));
  list.innerHTML = shown.map((item, i) => `<a class="rank-item" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="${item.title}を開く"><div class="rank-no ${i<3?'top':''}">${String(i+1).padStart(2,'0')}</div><div class="thumb" style="--c:${item.color}"><span>${activeRange.toUpperCase()}</span></div><div><div class="rank-title">${item.title}</div><div class="rank-meta">${item.meta}</div></div><div class="trend">${item.change}</div><div class="arrow">↗</div></a>`).join('') || '<div class="empty">該当するランキングがありません。</div>';
  resultCount.textContent = `${String(shown.length).padStart(2,'0')} ITEMS / UPDATED 09:00 JST`;
}
search.addEventListener('input', render); select.addEventListener('change', render);
document.querySelectorAll('[data-range]').forEach(button => button.addEventListener('click', () => {document.querySelectorAll('[data-range]').forEach(b=>b.classList.remove('selected'));button.classList.add('selected');activeRange=button.dataset.range;render()}));
document.querySelectorAll('[data-genre]').forEach(button => button.addEventListener('click', () => {select.value=button.dataset.genre;document.querySelector('#ranking').scrollIntoView({behavior:'smooth'});render()}));
document.querySelector('#searchToggle').addEventListener('click',()=>{search.focus();document.querySelector('#searchWrap').scrollIntoView({behavior:'smooth',block:'center'})});
document.querySelector('#loadMore').addEventListener('click',()=>{document.querySelector('#loadMore').textContent='最新のデータです ✓';});
render();
