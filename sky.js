// Draw the landscape on a low-resolution grid so its edges stay pixel sharp.
const canvas=document.querySelector('canvas')
function buildSky(){
  const h=320,w=Math.ceil(h*canvas.clientWidth/canvas.clientHeight)
  canvas.width=w
  canvas.height=h
  const output=canvas.getContext('2d')
  // Cache the detailed silhouettes separately for scroll parallax.
  function layer(width=w){
    const surface=document.createElement('canvas')
    surface.width=width
    surface.height=h
    return surface.getContext('2d')
  }
  let ctx=layer()
  let seed=721
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function block(x,y,width,height,color){
    ctx.fillStyle=color
    ctx.fillRect(Math.floor(x),Math.floor(y),width,height)
  }
  const sky=ctx.createLinearGradient(0,0,0,h)
  ;['#080a11','#0d1123','#18244a','#405493','#ae7797','#ffb86c','#493553','#161627'].forEach((c,i)=>sky.addColorStop([0,.24,.42,.56,.65,.72,.83,1][i],c))
  block(0,0,w,h,sky)
  const backdrop=ctx.canvas
  const stars=Array.from({length:Math.ceil(w*.55)},()=>({
    x:rand()*w,y:rand()*195,phase:rand()*6.28,speed:1+rand()*2
  }))
  const clouds=[0,1].map(i=>{
    ctx=layer()
    for(let n=0;n<w/16;n++){
      const x=rand()*w,y=132+i*30+rand()*42
      for(let j=0;j<9;j++){
        const left=x+rand()*42,top=y+rand()*5,size=Math.ceil(rand()*34)
        block(left,top,size,1,'#ffbcba26')
        block(left-w,top,size,1,'#ffbcba26')
      }
    }
    return ctx.canvas
  })
  function pine(x,y,size,color){
    block(x,y-size,1,size,color)
    for(let i=1;i<size*.89;i++){
      const r=Math.floor(i*(.09+rand()*.11))
      block(x-r,y-size+i,2*r+1,1,color)
    }
  }
  const layers=['#735981','#484674','#282d55','#151d37','#0c1226','#080b15']
  const mountains=layers.map((color,i)=>{
    ctx=layer(w+48)
    let noise=0
    for(let x=-24;x<w+24;x++){
      noise=noise*.94+(rand()-.5)*2.7
      const y=Math.floor(215+i*16+noise+Math.sin(x*.045+i*8)*10+Math.sin(x*.097+i*3)*4-Math.pow(Math.abs(x/w-.73)*3.5,2)*57)
      block(x+24,y,1,h,color)
      if(i>1 && rand()<.38)pine(x+24,y+2,Math.ceil(3+rand()*(i-1)**2*1.5),color)
      if(i===5 && rand()<.032)pine(x+24,y+4,Math.ceil(25+rand()*42),color)
    }
    return ctx.canvas
  })
  ctx=output
  const glow=ctx.createLinearGradient(0,0,0,76)
  glow.addColorStop(0,'#4675ff00')
  glow.addColorStop(.8,'#7565ff55')
  glow.addColorStop(.94,'#70e8ff77')
  glow.addColorStop(1,'#64cdff00')
  return (t,progress)=>{
    ctx.drawImage(backdrop,0,0)
    // A moving curtain of light behind the stars.
    for(let x=0;x<w;x+=2){
      const wave=x*.025+t*.52+progress*.42
      ctx.globalAlpha=.42+.2*Math.sin(wave*2)+.1*Math.cos(x*.46+t)
      ctx.setTransform(1,0,0,1,x,Math.floor(49+19*Math.sin(wave)+7*Math.cos(wave*2.3-t)))
      block(0,0,2,76,glow)
    }
    ctx.resetTransform()
    stars.forEach(({x,y,phase,speed},i)=>{
      ctx.globalAlpha=.54+.45*Math.sin(t*speed+phase)
      block(x,y,1,1,'#e5ebff')
      if(i%23===0){
        block(x-1,y,3,1,'#ffeab5')
        block(x,y-1,1,3,'#ffeab5')
      }
    })
    const shot=Math.floor(t/4.6),age=t%4.6
    if(age<1.45){
      const x=w*[.65,1.04,.59,.99][shot%4]-age*86
      const y=48+(shot*37)%64+age*46
      for(let i=0;i<32;i++){
        ctx.globalAlpha=Math.min(1,age*4,(1.45-age)*2)*(1-i/32)
        block(x+i,y-i*.535,2,1,'#dceaff')
      }
    }
    ctx.globalAlpha=1
    clouds.forEach((cloud,i)=>{
      const offset=Math.floor((t*(2+i*3)+progress*6)%w)
      ctx.drawImage(cloud,offset,0)
      ctx.drawImage(cloud,offset-w,0)
    })
    mountains.forEach((mountain,i)=>{
      ctx.drawImage(mountain,-24+Math.round((i+1)*3*Math.sin(progress*.56)), -Math.round(progress*i*.52))
    })
    for(let i=0;i<36;i++){
      const x=(i*79+8*Math.sin(t*.6+i)+w)%w,y=297-(t*(3+i%5)+i*39)%96
      ctx.globalAlpha=Math.sin((297-y)*Math.PI/96)*(.55+.4*Math.sin(i+t*2))
      block(x-1,y-1,3,3,'#ffb34233')
      block(x,y,1,1,'#ffdd7a')
    }
    ctx.globalAlpha=1
  }
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const motion=document.querySelector('#motion')
const stage=document.querySelector('.stage')
let draw=buildSky(),paused=reduced.matches,visible=true,elapsed=.35,last=0,frame
function tick(now){
  if(now-last>=1000/30 || !last){
    if(last) elapsed+=Math.min(.1,(now-last)/1000)
    last=now
    draw(elapsed,Math.min(8,scrollY/stage.clientHeight))
  }
  frame=requestAnimationFrame(tick)
}
function syncMotion(){
  cancelAnimationFrame(frame)
  last=0
  const running=!paused && visible && !document.hidden
  document.body.classList.toggle('still',!running)
  motion.title=paused?'Play animation':'Pause animation'
  motion.setAttribute('aria-label',motion.title)
  motion.querySelector('path').setAttribute('d',paused?'M7 5v14l11-7Z':'M8 6v12M16 6v12')
  if(running) frame=requestAnimationFrame(tick)
  else draw(elapsed,0)
}
motion.onclick=()=>{paused=!paused;syncMotion()}
reduced.onchange=()=>{paused=reduced.matches;syncMotion()}
document.addEventListener('visibilitychange',syncMotion)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncMotion()}).observe(stage)
new ResizeObserver(()=>{draw=buildSky();syncMotion()}).observe(canvas)
syncMotion()
