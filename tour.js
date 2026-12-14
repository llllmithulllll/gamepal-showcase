// Set this to a hosted release URL to override the local APK.
const apkUrl = ''
const $ = selector => document.querySelector(selector)
function enableDownload(url){
  document.querySelectorAll('.get').forEach(link=>{
    link.href=url
    link.download='GamePal.apk'
  })
  $('#availability').textContent='Download the APK on your Android phone and open it to start installation.'
}
if(apkUrl) enableDownload(apkUrl)
else if(location.protocol.startsWith('http')){
  fetch('GamePal.apk',{method:'HEAD',cache:'no-store'}).then(response=>{
    if(response.ok && !response.headers.get('content-type')?.includes('text/html')) enableDownload('GamePal.apk')
  }).catch(()=>{})
}
document.addEventListener('click',event=>{
  if(event.target.closest('[href="#apk"]')){
    event.preventDefault()
    $('dialog').showModal()
  }
})

const paths={
  Home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  Giveaways:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C1 9 6-3 12 8c6-11 11 1 0 0',
  Deals:'M3 3h10l9 9-10 10-9-9ZM8 8h.2',
  Friends:'M15 21v-2a6 5 0 0 0-12 0v2M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M16 4q6 3 0 7m1 4q5 1 4 6',
  Profile:'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 1 0 0 9ZM4 21a8 6 0 0 1 16 0Z',
  search:'M10 17a7 7 0 1 1 0-14 7 7 0 1 1 0 14Zm5-2 6 6',
  filter:'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6m9 4v6',
  arrow:'M5 12h14m-6-6 6 6-6 6'
}
const icon=name=>'<svg viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'
const tabs=Object.keys(paths).slice(0,5)
$('#dock').innerHTML=tabs.map(t=>'<span>'+icon(t)+t+'</span>').join('')
const palettes={Classic:'#f5c518',Xbox:'#2ebd59',PlayStation:'#1687f8',Nintendo:'#e60012',Neon:'#b45cff',RGB:'#f0448c'}
const titles={cyberpunk:'Cyberpunk 2077',hades:'Hades',witcher:'The Witcher 3',sekiro:'Sekiro',hollow:'Hollow Knight',celeste:'Celeste',stardew:'Stardew Valley',portal:'Portal 2',ring:'Elden Ring'}
const cover=id=>'<img src="assets/'+id+'.jpg" alt="">'
const chips=items=>'<div class="chips">'+items.split('|').map(x=>'<span>'+x+'</span>').join('')+'</div>'
const shelf=(title,ids)=>'<h4>'+title+'<small>View all ›</small></h4><div class="covers">'+ids.map(id=>'<div>'+cover(id)+titles[id]+'</div>').join('')+'</div>'
const rows=items=>items.map(([id,note,tag])=>'<div class="row">'+cover(id)+'<div>'+titles[id]+'<small>'+note+'</small></div><b>'+tag+'</b></div>').join('')
const search='<div class="search">'+icon('search')+'Search games...'+icon('filter')+'</div>'
const hero='<div class="hero"><b>↗ &nbsp;TRENDING NOW</b><strong>Elden Ring</strong><span>Action RPG &nbsp; · &nbsp; 2022 &nbsp; · &nbsp; <em>★ 9.3</em></span></div>'
const adventure=shelf('Action & Adventure',['cyberpunk','witcher','sekiro','ring'])
const indie=shelf('Indie',['hollow','hades','celeste','stardew'])
const home=search+chips('All|PC|PlayStation|Xbox|Nintendo')+hero+'<div class="dots"><i></i> ● ● ● ●</div>'+adventure+indie
const themes=Object.keys(palettes).map(name=>'<button style="--swatch:'+palettes[name]+'" aria-pressed="'+(name==='Classic')+'">'+name+'</button>').join('')
// Each entry pairs the copy with a mobile preview and its active tab.
const chapters=[
  ['overview','Android game companion','Your games.<br><em>One place.</em>','Discover your next game, track your backlog, and catch deals and giveaways with GamePal for Android.',0,home],
  ['features','Discover','What should<br><em>you play next?</em>','Browse trending games or narrow the search by platform, genre, and tags. Open a game for screenshots, reviews, and release details.',0,search+chips('PC|PlayStation|Xbox|Nintendo')+indie+adventure+shelf('Role-playing',['ring','stardew','witcher'])],
  ['giveaways','Giveaways','Catch the<br><em>freebies.</em>','Filter free games and DLC by platform. Open the offer, share it with a friend, and keep track of what you’ve claimed.',1,'<h3>Giveaways</h3>'+chips('Games|DLC & Loot|Other')+rows([['celeste','Epic Games Store','Free'],['portal','Steam','Free'],['hollow','GOG','Free'],['stardew','Steam','Free']])],
  ['deals','Deals','Wait for a<br><em>better price.</em>','Compare discounts across stores, check Indian prices when available, and open the offer that fits your budget.',2,'<h3>Deals</h3>'+chips('Top picks|Search')+rows([['witcher','Steam · ₹249','−75%'],['cyberpunk','GOG · ₹1,499','−50%'],['hades','Steam · ₹440','−60%'],['sekiro','Steam · ₹1,999','−50%']])],
  ['library','My games','Remember<br><em>what’s next.</em>','Sort games into Playing, To Play, and Completed. Your claimed games and DLC have their own filters, too.',4,'<h3>My Games</h3>'+chips('Playing|To Play|Completed|Claimed')+rows([['ring','Action RPG','Playing'],['stardew','Simulation','Playing'],['hades','Roguelike','Playing']])],
  ['friends','Friends','Get the<br><em>squad online.</em>','Find friends by username, browse their games and reviews, or send a quick ping when you’re ready to play.',3,'<h3>Friends</h3>'+search.replace('games','players')+['pixel_fox','nova','sunnyside','dusk'].map((name,i)=>'<div class="row"><strong>'+['🦊','🌙','🌻','🌄'][i]+'</strong>@'+name+'<b>Ping</b></div>').join('')],
  ['pc','PC compatibility','Can your<br><em>PC run it?</em>','Save your CPU, GPU, and RAM to see estimated frame rates. Filter your search by the FPS you’re aiming for.',4,'<h3>PC compatibility</h3>'+chips('Desktop|Laptop')+'<h4>My setup</h4><p>Ryzen 5 5600X</p><p>GeForce RTX 3060</p><p>16 GB RAM</p><h4>Estimated performance</h4>'+rows([['ring','Estimated FPS','60 FPS'],['cyberpunk','Estimated FPS','54 FPS']])],
  ['themes','Appearance','Pick your<br><em>colors.</em>','Try the six accent palettes on the phone. In GamePal, you can also choose light, dark, or automatic mode.',0,home]
]
const tour=$('#tour')
tour.style.height=chapters.length*100+'svh'
chapters.forEach(([id,label,title,text,tab,screen],i)=>{
  const anchor=document.createElement('div')
  anchor.id=id
  anchor.className='anchor'
  anchor.style.top=i*100+'svh'
  tour.append(anchor)
  const heading=i?'h2':'h1'
  const action=i===0?'<a class="get" href="#apk"><svg><use href="#android"/></svg>Download for Android</a><a class="explore" href="#features">Explore features '+icon('arrow')+'</a>':i===chapters.length-1?'<div id="themesList">'+themes+'</div>':'<a class="explore" href="#'+chapters[i+1][0]+'">Next up · '+chapters[i+1][1]+icon('arrow')+'</a>'
  $('#copy').insertAdjacentHTML('beforeend','<article><div class="label"><i></i>'+label+'</div><'+heading+'>'+title+'</'+heading+'><p>'+text+'</p><div class="actions">'+action+'</div></article>')
  $('#screens').insertAdjacentHTML('beforeend','<div class="screen">'+screen+'</div>')
  $('#rail').insertAdjacentHTML('beforeend','<a href="#'+id+'" aria-label="'+label+'" title="'+label+'"></a>')
})
let active=-1
function update(){
  const rect=tour.getBoundingClientRect()
  const progress=Math.max(0,-rect.top*chapters.length/rect.height)
  const index=Math.min(chapters.length-1,Math.round(progress))
  const faq=rect.bottom<innerHeight*.65
  const current=faq?'faq':index===0?'overview':index===chapters.length-1?'themes':'features'
  document.querySelectorAll('nav a').forEach(link=>link.classList.toggle('active',link.hash==='#'+current))
  if(index===active)return
  tour.classList.toggle('backward',index<active)
  active=index
  document.querySelectorAll('article').forEach((el,i)=>{
    el.inert=i!==index
    el.classList.toggle('active',i===index)
  })
  document.querySelectorAll('.screen').forEach((el,i)=>el.classList.toggle('active',i===index))
  document.querySelectorAll('#rail a').forEach((el,i)=>el.setAttribute('aria-current',i===index?'step':'false'))
  document.querySelectorAll('#dock span').forEach((el,i)=>el.classList.toggle('active',i===chapters[index][4]))
  $('#next').href='#'+(chapters[index+1]?.[0]||'faq')
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
update()
document.querySelectorAll('#themesList button').forEach(button=>button.onclick=()=>{
  document.querySelectorAll('#themesList button').forEach(b=>b.setAttribute('aria-pressed',b===button))
  $('.device').style.setProperty('--accent',palettes[button.textContent])
  $('.device').classList.toggle('rgb',button.textContent==='RGB')
})

