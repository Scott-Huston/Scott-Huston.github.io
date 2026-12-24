// Scrapbook coordinates are in paper pixels. Each generation steps to the left.
// Separate sheets preserve ambiguous identities and unrelated households.
const stepX=340
const sheets={
  scott:{hash:'#tree', title:'Scott’s family'},
  caitlin:{hash:'#tree/hsu', title:'Caitlin’s family'},
  smith:{hash:'#tree/huston/leads',title:'Huston · Smith Center'},
  neighbor:{hash:'#tree/kriedeman/leads',title:'Kriedeman · Neighbors'},
  otwell:{hash:'#tree/otwell',title:'Otwell · Fayetteville'},
  harrison:{hash:'#tree/harrison',title:'Harrison · Prairie Ronde'}
}
function treeRoute(family, key) {
  // Both Marthas were called "martha" on the original site.
  if(family==='harrison' && key==='martha') key='martha-s'
  if(key==='leads' && (family==='huston'||family==='kriedeman'))
    return {sheet:family==='huston'?'smith':'neighbor'}
  const id=key && person(key)?.family===family ? key : undefined
  const chart=chartOf(id || (Object.hasOwn(start,family)?start[family]:'scott'))
  return {sheet:paths[chart].anchor||chart, id:id || (family==='kriedeman'?'fredrick':undefined)}
}

function layoutFor(sheet) {
  const cards=new Map(), lines=[], couples=[], axis=[], scraps=[], notes=[], gaps=[]
  const place=(id,x,y,caption='')=>cards.set(id,{x,y,caption})
  const stack=(ids,x,center,gap=160)=>ids.forEach((id,i)=>place(id,x,center+(i-(ids.length-1)/2)*gap))
  const connect=(from,to)=>lines.push([from,to])
  const print=(id,x,y,angle,caption)=>scraps.push({id,x,y,angle,caption})
  // Keep each print beside its source's person even when the tree is rearranged.
  function beside(id,dx,dy,angle,caption) {
    const owner=ownerOf(id)
    const {x,y}=cards.get(owner)
    scraps.push({id,owner,x:x+dx,y:y+dy,angle,caption})
  }
  const note=(x,y,title,text)=>notes.push({x,y,title,text})
  const gap=(x,y,text)=>gaps.push({x,y,text})
  const recent=sheet==='scott' || sheet==='caitlin'
  if(recent) {
    const [dad,mom]=parents[sheet]
    place(sheet,0,0,'Starting person')
    for(const [i,parent] of [dad,mom].entries()) {
      const mid=i?162:-162
      place(parent,-stepX,mid,i?'Mother':'Father')
      parents[parent].forEach((id,j)=>place(id,-stepX*2,mid+(j?81:-81),j?'Grandmother':'Grandfather'))
    }
    const [first,second]=parents[parents[dad][0]]
    place(first,-stepX*3,-243)
    place(second,-stepX*3,-81)
    const headings=['Today',sheet==='scott'?'Parents & uncle':'Parents','Grandparents','Great-grandparents']
    headings.forEach((label,i)=>axis.push([-i*stepX,label]))
    if(sheet==='scott') {
      place('terry-huston',-stepX,-235,'Uncle · Ron’s brother')
      place('ron',-stepX,-89,'Father')
      stack(parents['carl-k'],-1020,162,162)
      // Fred appears twice in different records. There is no parent-child line across this gap.
      stack(['arthur','fred','edward'],-1510,81,162)
      stack(['charles','minnie'],-1850,0)
      for(const son of ['arthur','fred','edward']) connect('charles',son)
      couples.push(['charles','minnie'])
      gap(-1265,81,'Possible match')
      note(-1678,-239,'The two Freds','Fred C. may be Carl’s father Fredrick. The census names Charles as the boys’ father.')
      axis.push([-1510,'Sons in 1920'],[-1850,'Lake George'])
      beside('guards',-245,0,-4,'Dewey · 1921')
      beside('karlsruhe',-245,134,4,'Fredrick & Barbara · 1930')
      print('charles',-1850,235,-4,'Charles’s sons, 1920')
    } else {
      beside('huwei',-266,-8,-4,'Class 34 · 1953<br>Faces unidentified')
      note(-1020,245,'The Hsu family','The link from the earlier line to Adelina’s parents remains open.')
      gap(-1265,154,'Link unknown')
      gap(-1265,-243,'Possible match')
      place('allen',-1510,-243)
      stack(['carl','nellia'],-1850,-162,162)
      place('james',-2190,-162)
      stack(['john','prudence'],-2530,-162,162)
      for(const [a,b] of [['john','james'],['prudence','james'],['james','carl'],['carl','allen'],['nellia','allen']]) connect(a,b)
      const line=hsuLine.slice(4)
      line.forEach(([id],i)=>{
        const x=-1510-i*stepX
        place(id,x,114)
        if(i) connect(id,line[i-1][0])
        if(id==='yongtu') {
          place('yongqi',x,267)
          connect('qingjie','yongqi')
        }
        if(id==='zhenhai') note(x,-56,'Adoption','Xu Zhenhai took Xu Qingjie as his heir.')
        axis.push([x,i<5?'Gowdy & Hsu':'Hsu · Gen. '+(13-i)])
      })
      beside('house',-286,0,-4,'Another Gowdy farm<br>Published 1919')
      beside('register',266,0,3,'Guard register · 1906')
    }
    for(const [child,pair] of Object.entries(parents)) {
      if(cards.has(child)) pair.forEach(id=>connect(id,child))
    }
  } else if(sheet==='smith') {
    stack(['howard','sarah'],-stepX,0)
    stack(['margie','paul','herbert','young-howard','frank','mary'],0,0,144)
    for(const id of cards.keys()) if(cards.get(id).x===0) connect('howard',id)
    couples.push(['howard','sarah'])
    print('smith',-stepX,259,-4,'Smith Center, 1900')
    axis.push([-stepX,'Household'],[0,'Howard’s children'])
  } else if(sheet==='harrison') {
    stack(['bazel','martha-s'],-stepX,0,178)
    stack(['almira','john-crose'],0,0,178)
    connect('bazel','almira')
    connect('martha-s','almira')
    couples.push(['almira','john-crose'])
    print('crose',stepX,0,5,'Prairie Ronde, 1850')
    axis.push([-stepX,'Parents'],[0,'Daughter & husband'],[stepX,'Census'])
  } else if(sheet==='neighbor') {
    stack(['older-fred','martha'],0,0)
    couples.push(['older-fred','martha'])
    print('fred',-stepX,0,-5,'Lake George, 1910')
    axis.push([0,'Household 17'],[-stepX,'Census'])
  } else {
    place('harry',0,0,'Optometrist & inventor')
    print('invention',-stepX,0,-4,'Orthoptic device, 1966')
    print('filters',stepX,0,4,'Second drawing, 1966')
    axis.push([0,'Fayetteville'])
  }
  const xs=axis.map(([x])=>x)
  const limit=sheet==='smith'?450:recent?350:260
  return {sheet,cards,lines,couples,axis,scraps,notes,gaps,recent,limit,left:Math.min(...xs)-168,right:Math.max(...xs)+168}
}

function cardMarkup(id,{x,y,caption},index) {
  const p=person(id)
  const root=id==='scott'||id==='caitlin'
  const date=dateFor(p)
  const badges=mediaFor(p).map(([type,list])=>{
    const unit={picture:'photo',document:'document',book:'story'}
    const label=list.length+' '+(list.length===1?unit[type]:mediaLabels[type].toLowerCase())
    return `<a class="asset" draggable="false" href="${p.href}/${type}" title="${label}" aria-label="${p.name}, ${label}">${icon(type)}${list.length}</a>`
  }).join('')
  const detail=date || caption || relation(id)
  const rotation=[-.65,.6,-.5,.25,-.45,.8,-.3][index%7]
  return `<div class="node ${root?'root':''} ${badges?'has-media':''} tone-${p.side}" data-id="${id}"
    style="left:${x}px;top:${y}px;--tilt:${rotation}deg" draggable="false">
    <span class="slip">
      ${portrait(p)}
      <span class="label"><a class="person-link" href="${p.href}" draggable="false"><strong>${full(p)}</strong></a><small>${detail}</small>
        ${badges?`<span class="availability">${badges}</span>`:''}
      </span>
    </span>
  </div>`
}
function scrapbookContent(layout) {
  const {cards,lines,notes,scraps,gaps}=layout
  const connections=lines.map(([a,b])=>{
    const p=cards.get(a), q=cards.get(b)
    const left=p.x+120, right=q.x-120, bend=(left+right)/2
    // Join the siblings at their parents’ midpoint so the four lines share a fork.
    const curve=b==='ron'||b==='terry-huston'
      ? `Q${bend} ${p.y} ${bend} -162 Q${bend} ${q.y} ${right} ${q.y}`
      : `C${bend+24} ${p.y} ${bend-24} ${q.y} ${right} ${q.y}`
    return `<path data-parent="${a}" data-child="${b}" d="M${left} ${p.y} ${curve}"/>`
  }).join('')
  return `<svg class="connections" width="1" height="1" aria-hidden="true">${connections}</svg>
    ${layout.couples.map(([a,b])=>`<span class="married" aria-label="Married" style="left:${cards.get(a).x}px;top:${(cards.get(a).y+cards.get(b).y)/2}px">&amp;</span>`).join('')}
    ${gaps.map(({x,y,text})=>`<div class="missing" style="left:${x}px;top:${y}px"><span>${text}</span></div>`).join('')}
    ${notes.map(({x,y,title,text})=>`<div class="jot" style="left:${x}px;top:${y}px"><b>${title}</b>${text}</div>`).join('')}
    ${Array.from(cards,([id,point],i)=>cardMarkup(id,point,i)).join('')}
    ${scraps.map(({id,x,y,angle,caption,owner})=>`<a class="keepsake" ${owner?`data-beside="${owner}"`:''} aria-label="Open ${records[id].title}. ${recordFamilies[id].context||''}" aria-haspopup="dialog"
      href="#record/${id}" draggable="false" style="left:${x}px;top:${y}px;--tilt:${angle}deg">
      ${crop(id,false)}<em>${caption}</em></a>`).join('')}
    ${layout.recent?'<img src="sprig.svg" alt="" class="pressed" draggable="false">':''}`
}

function control(action, glyph, label, text='') {
  return `<button type="button" data-action="${action}" title="${label}" aria-label="${label}">${icon(glyph)}${text}</button>`
}
function albumHeader(sheet,onMap=false) {
  const group=mapGroup(sheet)
  return `<div class="album-head">
    <h1>Family ${onMap?'map':'tree'}</h1>
    <div class="view-choice" role="group" aria-label="Family view">
      <a data-tree-view href="${sheets[sheet].hash}" ${onMap?'':'aria-current="page"'}>${icon('tree')}Tree</a>
      <a data-map-view href="#map/${group}" ${onMap?'aria-current="page"':''}>${icon('pin')}Map</a>
    </div>
    <nav class="tree-tabs" aria-label="Family groups">${['scott','caitlin','smith'].map(k=>
      `<a href="${onMap?'#map/'+mapGroup(k):sheets[k].hash}" ${group===mapGroup(k)?'aria-current="page"':''}>${k==='smith'?'Research leads':sheets[k].title}</a>`).join('')}</nav>
    <div class="tree-actions">
      <button data-find aria-label="Find a person" aria-haspopup="dialog">${icon('search')}<span>Find a person</span></button>
      <a href="#people" class="directory-link" title="All people" aria-label="All people">${icon('directory')}</a>
    </div>
  </div>`
}
function tree({sheet}) {
  const recent=['scott','caitlin'].includes(sheet)
  const jumps = sheet==='caitlin' ? [['xizeng','Xu Xizeng'],['yongqi','Yongqi'],['carl','Gowdys'],['caitlin','Today']] :
    [['charles','Charles’s sons'],['dan','Grandparents'],['scott','Today']]
  return `<div class="scrapbook">
    ${albumHeader(sheet)}
    ${recent?'':`<div class="lead-switch"><label class="select"><select aria-label="Research lead" data-nav>
      ${Object.entries(sheets).slice(2).map(([key,entry])=>`<option value="${entry.hash}" ${key===sheet?'selected':''}>${entry.title}</option>`).join('')}</select>${icon('down')}</label>
      <span>${concerns[sheet]}</span></div>`}
    <div class="album-body">
      <div class="map" tabindex="0" role="region" aria-label="Family scrapbook" aria-describedby="map-guide">
        <div class="ruler" aria-hidden="true"></div>
        <div class="paper"></div>
        ${recent?`<div class="jumps"><span>Zoom to a branch</span>
          ${jumps.map(([id,label])=>`<button data-zoom-to="${id}">${label}</button>`).join('')}</div>`:''}
      </div>
      <div class="detail"></div>
    </div>
    <div class="album-foot">
      <div class="key">${entries(mediaLabels).map(([key,label])=>`<span>${icon(key)}${label}</span>`).join('')}</div>
      <div class="magnification">
        ${control('out','minus','Zoom out')}<button data-action="reset" aria-label="Reset view" title="Reset view">100%</button>${control('in','plus','Zoom in')}
        ${control('fit','fit','Fit entire tree') + control('expand','expand','Expand view')}
      </div>
      ${recent?`<div class="travel"><span class="hint">Drag to move · Scroll to zoom</span>${control('earlier','left','Earlier generations','Earlier')}${control('later','right','Later generations','Later')}</div>`:''}
      <span id="map-guide">Scroll to zoom. Drag to move. Select a person to open their profile. Use arrow keys to pan, plus and minus to zoom and zero to reset.</span>
    </div>
  </div>`
}

// Keep the camera per sheet so reading a story leaves the tree in place.
const positions=new Map()
let album
function mountAlbum(sheet,wide) {
  const root=main.querySelector('.scrapbook')
  const map=root.querySelector('.map')
  const paper=root.querySelector('.paper')
  const ruler=root.querySelector('.ruler')
  const detail=root.querySelector('.detail')
  const meter=root.querySelector('[data-action="reset"]')
  const layout=layoutFor(sheet)
  paper.innerHTML=scrapbookContent(layout)
  ruler.innerHTML=layout.axis.map(([,label])=>`<span>${label}</span>`).join('')
  const nodes=new Map(Array.from(paper.querySelectorAll('.node'),a=>[a.dataset.id,a]))
  const markers=[...ruler.children]
  const buttons=Object.fromEntries([...root.querySelectorAll('[data-action]')].map(el=>[el.dataset.action,el]))
  const limit=(n,lo,hi)=>Math.min(hi,Math.max(lo,n))
  let camera=positions.get(sheet)
  let selected, beforeProfile, w, h
  let movedWhileReading=false
  let frameHeight
  const minScale=()=>Math.min(.43,fitScale())
  const fitScale=()=>Math.min(w/(layout.right-layout.left),h/(layout.limit*2),1.25)
  function reset() {
    if (!layout.recent) return fit()
    // On narrow screens start with the youngest two or three generations.
    const count=w<650?2:w<1000?3:4
    const prints=sheet==='scott' && count===4 ? 220 : 0
    const scale=Math.max(.48,Math.min(w/(count*stepX-30+prints),h/692,1.22))
    camera={x:-(stepX*(count-1)+prints)/2,y:0,scale}
    paint()
  }
  function fit() {
    camera={x:(layout.left+layout.right)/2,y:0,scale:fitScale()}
    paint()
  }
  function paint() {
    const {scale}=camera
    const half=w/(2*scale)
    const middle=(layout.left+layout.right)/2
    const lo=Math.min(middle,layout.left+half)
    // Leave a margin to the right of the youngest person on wide screens.
    // Taper it as the rest of the sheet comes into view.
    const padding=layout.recent ? limit(half-layout.right-stepX*1.5,0,Math.max(0,1000-half)) : 0
    const hi=Math.max(middle,layout.right-half+padding)
    camera.x=limit(camera.x,lo,hi)
    const dy=Math.max(0,layout.limit-h/(2*scale))
    camera.y=limit(camera.y,-dy,dy)
    const tx=w/2-camera.x*scale
    const ty=h/2+frameHeight-camera.y*scale
    paper.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`
    map.style.setProperty('--ox',tx%24+'px')
    map.style.setProperty('--oy',ty%24+'px')
    const every=Math.ceil(151/(scale*stepX))
    markers.forEach((el,i)=>{
      const x=tx+layout.axis[i][0]*scale
      el.style.left=(scale<.29?limit(x,67,w-67):x)+'px'
      el.hidden=i%every!==0 || (scale<.29 && (x<0 || x>w))
    })
    meter.textContent=Math.round(scale*100)+'%'
    map.classList.toggle('overview',scale<.4)
    map.classList.toggle('tiny',scale<.29)
    map.classList.toggle('edge',tx-1265*scale<70*scale)
    buttons.out.disabled=scale<=minScale()+.001
    buttons.in.disabled=scale>=2.24
    if(layout.recent) {
      buttons.earlier.disabled=camera.x<=lo+1
      buttons.later.disabled=camera.x>=hi-1
    }
  }
  function zoom(factor,x=w/2,y=h/2+frameHeight) {
    movedWhileReading=true
    const old=camera.scale
    camera.scale=limit(old*factor,minScale(),2.25)
    camera.x+=(x-w/2)*(1/old-1/camera.scale)
    camera.y+=(y-h/2-frameHeight)*(1/old-1/camera.scale)
    paint()
  }
  function bringIntoView(id) {
    const pt=layout.cards.get(id)
    camera.scale=limit(camera.scale,.69,Math.max(.69,w/310))
    if(Math.abs(pt.x-camera.x)*camera.scale+141*camera.scale>w/2) camera.x=pt.x
    if(Math.abs(pt.y-camera.y)*camera.scale+78*camera.scale>h/2) camera.y=pt.y
    paint()
  }
  function measure() {
    frameHeight=ruler.clientHeight?44:0
    w=map.clientWidth
    h=Math.max(1,map.clientHeight-frameHeight)
  }
  function sizeChanged() {
    if(map.clientWidth===w && map.clientHeight===h+frameHeight) return
    measure()
    if(selected) bringIntoView(selected)
    else reset()
  }
  const resize=new ResizeObserver(sizeChanged)
  resize.observe(map)
  measure()
  if(camera) paint()
  else reset()

  function highlight(id) {
    const chain=ancestry.get(id)||[]
    for(const path of paper.querySelectorAll('path[data-parent]')) {
      const {parent,child}=path.dataset
      path.classList.toggle('active',chain.includes(parent)&&chain.includes(child)||(!chain.length&&(parent===id||child===id)))
    }
  }
  function select(id,media) {
    root.querySelector('[data-map-view]').href=mapLink(sheet,id)
    const old=selected
    if(old) nodes.get(old).removeAttribute('aria-current')
    if(!old && id) {
      beforeProfile={...camera}
      movedWhileReading=false
    }
    selected=id
    highlight(id)
    detail.innerHTML=id?profile(person(id)):''
    measure()
    if(id) {
      nodes.get(id).setAttribute('aria-current','true')
      bringIntoView(id)
      const section=Array.from(detail.querySelectorAll('[data-media]')).find(el=>el.dataset.media===media)
      const panel=detail.querySelector('.profile')
      if(section) panel.scrollTop=section.offsetTop-20
      const focusTarget=section||panel
      focusTarget.focus({preventScroll:true})
    } else if(old) {
      if(beforeProfile && !movedWhileReading) camera=beforeProfile
      paint()
      const node=nodes.get(old)
      if(movedWhileReading) map.focus({preventScroll:true})
      else {
        const rect=node.getBoundingClientRect()
        if(rect.right<0||rect.left>w) bringIntoView(old)
        node.querySelector('.person-link').focus({preventScroll:true})
      }
    }
  }
  function dismiss() {
    if(selected) {
      history.replaceState(null,'',sheets[sheet].hash)
      render()
    }
  }
  function pan(dx,dy=0) {
    movedWhileReading=true
    camera.x+=dx
    camera.y+=dy
    paint()
  }
  function expand() {
    const big=root.classList.toggle('expanded')
    const button=root.querySelector('[data-action="expand"]')
    button.title=big?'Exit expanded view':'Expand view'
    button.setAttribute('aria-label',button.title)
    button.innerHTML=icon(big?'collapse':'expand')
    sizeChanged()
  }
  if(wide) expand()
  const actions = {
    close:dismiss, in:()=>zoom(1.23), out:()=>zoom(1/1.23), fit, reset, expand,
    earlier:()=>pan(-stepX), later:()=>pan(stepX)
  }
  root.onclick=e=>{
    const action=e.target.closest('[data-action]')?.dataset.action
    if(action==='fit'||action==='reset') movedWhileReading=true
    if(action) actions[action]()
    const jump=e.target.closest('[data-zoom-to]')
    if(jump) {
      if(selected) dismiss()
      const id=jump.dataset.zoomTo
      reset()
      if(id!==sheet) {
        camera.x=layout.cards.get(id).x
        bringIntoView(id)
      }
      map.focus({preventScroll:true})
    }
  }
  function keydown(e) {
    if(viewer.open || finder.open) return
    if(e.target.matches('input,select') || e.metaKey || e.ctrlKey || e.altKey) return
    const keys={ArrowLeft:()=>pan(-stepX/2),ArrowRight:()=>pan(stepX/2),ArrowUp:()=>pan(0,-95),
      ArrowDown:()=>pan(0,95),'+':actions.in,'=':actions.in,'-':actions.out,'0':reset,Home:reset,
      Escape:()=>{if(selected) dismiss();else if(root.classList.contains('expanded'))expand()}}
    if(e.target.closest('.detail')&&e.key!=='Escape') return
    if(Object.hasOwn(keys,e.key)) {
      e.preventDefault()
      keys[e.key]()
    }
  }
  document.addEventListener('keydown',keydown)
  map.addEventListener('focusin',e=>{
    const link=e.target.closest('.node')
    if(link && e.target.matches(':focus-visible') && !pointers.size) bringIntoView(link.dataset.id)
  })
  const pointers=paperGestures(map,pan,zoom,()=>camera.scale,dismiss)
  return {sheet,select, destroy(){
    resize.disconnect()
    document.removeEventListener('keydown',keydown)
    positions.set(sheet,selected && !movedWhileReading?beforeProfile:camera)
  }}
}

// Both views use paper-space pan distances and screen-space zoom anchors.
function paperGestures(map,pan,zoom,scale,dismiss) {
  const pointers=new Map()
  map.addEventListener('wheel',e=>{
    e.preventDefault()
    const unit=e.deltaMode===1?16:e.deltaMode===2?map.clientHeight:1
    if(!e.ctrlKey && (e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))) {
      pan((e.deltaX||e.deltaY)*unit/scale())
      return
    }
    const box=map.getBoundingClientRect()
    const factor=Math.exp(-Math.min(.45,Math.max(-.45,e.deltaY*unit*(e.ctrlKey ? .01 : .002))))
    zoom(factor,e.clientX-box.x,e.clientY-box.y)
  },{passive:false})

  // Start dragging on the paper or a card. Capture only when the finger
  // moves so a normal tap still follows the original link.
  let moved=false
  function gesture() {
    const [a,b]=pointers.values()
    if(!b) return {x:a.x,y:a.y,distance:0}
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.hypot(a.x-b.x,a.y-b.y)}
  }
  map.onpointerdown=e=>{
    if(e.button!==0 || pointers.size>=2 || e.target.closest('.jumps')) return
    if(!pointers.size) moved=false
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(pointers.size===2) moved=true
  }
  map.onpointermove=e=>{
    if(!pointers.has(e.pointerId)) return
    const prev=gesture()
    if(!moved && Math.hypot(e.clientX-prev.x,e.clientY-prev.y)<5) return
    moved=true
    map.setPointerCapture(e.pointerId)
    map.classList.add('panning')
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    const now=gesture()
    pan((prev.x-now.x)/scale(),(prev.y-now.y)/scale())
    if(prev.distance && now.distance) {
      const box=map.getBoundingClientRect()
      zoom(now.distance/prev.distance,now.x-box.x,now.y-box.y)
    }
  }
  map.onpointerup=map.onpointercancel=map.onlostpointercapture=e=>{
    if(e.type==='lostpointercapture' && e.target!==map) return
    pointers.delete(e.pointerId)
    if(!pointers.size) map.classList.remove('panning')
  }
  map.addEventListener('click',e=>{
    if(moved && e.detail) {
      e.preventDefault()
      e.stopPropagation()
    } else if(!e.target.closest('a,button')) dismiss?.()
  },true)
  map.ondragstart=e=>e.preventDefault()
  return pointers
}
