const main = document.querySelector('main')
const viewer = document.querySelector('#viewer')
const finder = document.querySelector('#finder')
const query = document.querySelector('#query')
const results = document.querySelector('#results')
const icons = {
  play:'<path d="M6 4l13 8-13 8z" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  document:'<path d="M6 2h8l5 5v15H5V2h1zm8 0v6h5M9 12h6m-6 4h6"/>',
  picture:'<rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 19 6-6 3 3 5-6 5 6"/>',
  directory:'<circle cx="9" cy="7" r="3.6"/><path d="M2 20v-1a7 6 0 0 1 14 0v1m0-16a3.5 3.5 0 0 1 0 7m2 3q4 1 4 6"/>',
  collapse:'<path d="M9 3v6H3M15 3v6h6M3 15h6v6m6 0v-6h6"/>',
  right:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
  left:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  expand:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6M3 3l6 6m6 6 6 6M15 9l6-6M3 21l6-6"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
  down:'<path d="m5 9 7 7 7-7"/>',
  pin:'<path d="M20 10q0 6-8 12Q4 16 4 10a8 8 0 1 1 16 0"/><circle cx="12" cy="10" r="2.5"/>',
  target:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/><circle cx="12" cy="12" r="1"/>',
  grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
  list:'<path d="M3 5h2m-2 7h2m-2 7h2M9 5h12M9 12h12M9 19h12"/>',
  tree: '<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="7" height="6" rx="1"/><rect x="15" y="16" width="7" height="6" rx="1"/><path d="M12 8v4m-6.5 4v-4h13v4"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  archive: '<path d="M4 9v12h16V9M2 4h20v5H2zm8 9h4"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  fit: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
  link: '<path d="M14 4h6v6M11 13l9-9M10 5H4v15h15v-6"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M10 7v6m-3-3h6"/>'
}
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${icons[name]}</svg>`
const external = (text, url) => `<a class="external" href="${url}" target="_blank" rel="noopener noreferrer">${text}${icon('link')}</a>`
const entries = Object.entries
const has = (list, id) => Object.hasOwn(list, id)
const recordMembers = ({members = {}}) => entries(members).map(([key, role]) =>
  ({key, name:person(key).name, role, href:pathTo(key)}))
const small = [...Object.keys(studyPages),'huwei','register','feather','imperial','dewey','line','farm','guards','kick','theater','club','marquette','bazel','crose','smith','fred']
const imagePath = (id, preview = false) => id === 'huwei' && !preview ? 'images/huwei.jpg' : `images/${id}${preview && small.includes(id) ? '-small' : ''}.webp`
function crop(id, lazy = true) {
  return `<span class="crop pic-${id}"><img src="${imagePath(id, true)}" alt="" ${lazy ? 'loading="lazy"' : ''}></span>`
}

const slug = name => name.toLowerCase().replaceAll(' ', '-')
const slides = [
  ['house','Old Gowdy Homestead','Near Xenia, Ohio · Published 1919'],
  ['club','The Extension Club','Manhattan, Kansas · 1949'],
  ['huwei','Air Force Academy, Class 34','Huwei, Taiwan · January 1953'],
  ['guards','Kansas State football','Manhattan, Kansas · 1921']
]
function slide(n) {
  const [id,title,place] = slides[n]
  return `<a href="#record/${id}" aria-haspopup="dialog" class="scene scene-${id}">${crop(id,false)}
    <span class="caption"><span>${title}${icon('link')}</span>${place}</span></a>`
}
function home() {
  photo = 0
  return `<section class="hero" aria-label="Family archive highlights">
    <div class="scene-wrap" aria-live="polite">${slide(0)}</div>
    <div class="wrap spread">
      <div class="welcome">
        <h1>The Huston<br>Family <em>Archive</em></h1>
        <p>Follow Scott and Caitlin’s family lines through photographs, handwritten records and the stories behind them.</p>
        <div class="actions">
          <a href="#tree" class="button">${icon('tree')}Explore family tree</a>
          <a href="#records" class="button outline">${icon('archive')}Browse records</a>
        </div>
      </div>
      <div class="slide-controls">
        <button aria-label="Previous photograph" data-step="-1">${icon('left')}</button>
        <button aria-label="Next photograph" data-step="1">${icon('right')}</button>
      </div>
    </div>
  </section>
  <div class="wrap">
    <section class="shelf branches-home">
      ${heading('Explore by family','people','All people')}
      <div class="families">${[
        ['huston','Scott’s father','dewey','ron'],
        ['kriedeman','Scott’s mother','charles','dorinda'],
        ['gowdy','Caitlin’s father','house','pete'],
        ['hsu','Caitlin’s mother','register','adelina']
      ].map(([family,side,img,person])=>`<a class="folio ${family}" href="${pathTo(person)}">
        <div><h3>${branches[family].name}</h3><span>${side}’s side</span></div>
        ${icon('right')}<span class="print">${crop(img)}</span></a>`).join('')}</div>
    </section>
    <section class="shelf">${heading('Featured stories','stories','All stories')}
      <p class="new-research">Follow the Hustons and Bruners back from Smith Center. Their connection to Scott is still an open question.
        <a class="text-link" href="#tree/huston/leads">Explore the tree ${icon('tree')}</a>
        <a class="text-link" href="#map/leads">Map the records ${icon('pin')}</a></p>
      ${storyCards(['west','salem','license'])}</section>
    <section class="shelf">${heading('From the records','records','All records')}
      ${recordCards(['charles','feather','harford','pacific-directory'])}</section>
  </div>`
}
function heading(title, path, label) {
  return `<div class="section-title"><h2>${title}</h2><span></span><a class="text-link" href="#${path}">${label}${icon('right')}</a></div>`
}
let photo = 0
main.addEventListener('click', e => {
  const step = e.target.closest('[data-step]')
  if (!step) return
  photo = (photo + Number(step.dataset.step) + slides.length) % slides.length
  main.querySelector('.scene-wrap').innerHTML = slide(photo)
})
function storyCards(ids) {
  return `<div class="grid stories">${ids.map(id => {
    const s = stories[id]
    return `<a class="card" href="#story/${id}">${crop(s.cover)}
      <div class="meta">${s.years}<i></i>${s.place}</div>
      <h3>${s.title}</h3><p>${s.intro}</p></a>`
  }).join('')}</div>`
}
function recordCards(ids) {
  return `<div class="grid records">${ids.map(id => {
    const r = records[id]
    return `<a class="card" href="#record/${id}" aria-haspopup="dialog">${crop(id)}
      <div class="meta">${r.year}<i></i>${r.type}</div><h3>${r.title}</h3>
      <span class="record-family">${branches[recordFamilies[id].branch].name} family</span></a>`
  }).join('')}</div>`
}
function evidenceLink(id) {
  return `<a href="#record/${id}" class="evidence" aria-haspopup="dialog">${crop(id)}<span>${records[id].title}<small>${records[id].year} · ${records[id].type}</small></span>${icon('zoom')}</a>`
}

function familyPicker(page, family) {
  const options = [['','All families'], ...entries(branches).map(([k,b])=>[k,b.name]).sort((a,b)=>a[1].localeCompare(b[1]))]
  return `<label class="select"><select data-nav aria-label="Filter by family">
    ${options.map(([k,name])=>`<option value="#${page}${k?'/'+k:''}" ${k===family?'selected':''}>${name}</option>`).join('')}
    </select>${icon('down')}</label>`
}
function shelf(kind, selected, family) {
  const isStory = kind === 'stories'
  const list = isStory ? stories : records
  const category = x => isStory ? x.place.split(', ').at(-1) : x.type
  const ids = Object.keys(list).filter(id=>!family || (isStory?familyFor(id):recordFamilies[id].branch)===family)
  const groups = [...new Set(ids.map(id=>category(list[id])))].sort()
  const active = groups.find(group => slug(group) === selected)
  const filtered = ids.filter(id => !active || category(list[id]) === active)
  return `<div class="wrap page"><div class="page-top"><h1>${isStory?'Family stories':'Historical records'}</h1>
    ${familyPicker(kind+'/all',family)}</div>
    <div class="filters" aria-label="Filter by ${isStory?'region':'type'}">${['All', ...groups].map(group =>
      `<a href="#${kind}/${slug(group)}${family?'/'+family:''}" ${(active||'All')===group?'aria-current="true"':''}>${group} <span>${group==='All'?ids.length:ids.filter(id=>category(list[id])===group).length}</span></a>`).join('')}</div>
    ${isStory ? storyCards(filtered) : recordCards(filtered)}
    </div>`
}
function timeline(family) {
  const ids = Object.keys(records).filter(id=>!family || recordFamilies[id].branch===family).sort((a,b)=>records[a].year-records[b].year)
  let year
  return `<div class="wrap page chronicle">
    <div class="page-top"><h1>Timeline</h1>${familyPicker('timeline',family)}</div>
    <p class="subhead">${ids.length} records · ${[...new Set([records[ids[0]].year,records[ids.at(-1)].year])].join('–')}</p>
    <ol>${ids.map(id=>{
      const r=records[id], s=storyFor(id)
      const first = year!==r.year
      year=r.year
      return `<li><time class="${first?'':'repeat'}">${year}</time>
        <div><a href="#record/${id}" aria-haspopup="dialog">${crop(id)}
        <span><span class="meta">${branches[recordFamilies[id].branch].name} <i></i> ${r.type}</span>
        <strong>${r.title}</strong></span>${icon('zoom')}</a>
        <a class="companion" href="#story/${s}">${icon('book')}${stories[s].title}</a></div></li>`
    }).join('')}</ol></div>`
}
const aliases = {tarra:'Tara',mingtan:'徐铭谭 Hsu Ming-tan',yongqi:'徐永琪 Hsu Yung-chi',guangqin:'徐廣勤',
  harriette:'Harriette Irene Otwell Ree Huston',terry:'Theresa Dosch Sibela Faller'}
const personTerms = p=>[p.name,p.han,aliases[p.id],dateFor(p),p.side,relation(p.id),p.label].join(' ')
const termsFor = value=>value.trim().toLowerCase().split(/\s+/)
const matches = (terms,text)=>terms.every(term=>text.toLowerCase().includes(term))
function peoplePage(family) {
  return `<div class="wrap page people"><div class="page-top"><h1>All people</h1>${familyPicker('people',family)}</div>
    <div class="name-find">${icon('search')}<input type="search" placeholder="Search names or relationships" aria-label="Search names or relationships">
    <span role="status"></span></div><div class="directory"></div></div>`
}
function listPeople() {
  const terms = termsFor(main.querySelector('.name-find input').value)
  const family = location.hash.split('/')[1]
  const found=directoryEntries.filter(p=>(!has(branches,family)||p.side===family) && matches(terms,personTerms(p))).sort((a,b)=>a.name.localeCompare(b.name))
  main.querySelector('.name-find span').textContent=found.length+(found.length===1?' person':' people')
  main.querySelector('.directory').innerHTML=found.map(p=>
    `<a href="${p.href}">${portrait(p)}<span>${full(p)}<small>${relation(p.id)}</small></span>${icon('next')}</a>`).join('') || '<p>No matches. Try another name or family.</p>'
}
const license = r => r.license ? `<small class="license">${r.source} ${external(...r.license)}</small>` : ''
function story(id) {
  const s = stories[id]
  const who = subject(id)
  const next = Object.keys(stories)[(Object.keys(stories).indexOf(id)+1)%Object.keys(stories).length]
  return `<article class="wrap page">
    <div class="narrow">
      <a href="#stories" class="back">${icon('back')}All stories</a>
      <div class="meta">${s.years}<i></i>${s.place}</div>
      <h1>${s.title}</h1>
      <p class="lead">${s.intro}</p>
      <div class="story-person">${via(who,full(person(who)),relation(who))}${routeLine(who)}
        ${!ancestry.has(who)?`<p>${concerns[chartOf(who)]}</p>`:''}</div>
      <figure>
        <a href="#record/${s.cover}" aria-label="Enlarge ${records[s.cover].title}" aria-haspopup="dialog">${crop(s.cover,false)}${icon('zoom')}</a>
        <figcaption>${records[s.cover].note}${license(records[s.cover])}</figcaption>
      </figure>
      <div class="prose">${s.body.map(p => `<p>${p}</p>`).join('')}</div>
      <a class="button outline" href="${pathTo(who)}">${icon('tree')}See ${person(who).name} on the tree</a>
    </div>
    <section class="shelf">${heading('Story records', 'records', 'All records') }${recordCards(s.images)}</section>
    <section class="sources"><h2>Further sources</h2>
      ${s.links.map(([label,url]) => external(label,url)).join('')}
    </section>
    <div class="next-story"><span class="meta">Next story</span><a href="#story/${next}">${stories[next].title}${icon("right")}</a></div>
  </article>`
}

// All markup comes from the collection, never from the search box or URL.
const index = [
  ...directoryEntries.map(p=>['Person',full(p),relation(p.id),p.href,[personTerms(p),p.bio].join(' ')]),
  ...entries(stories).map(([id,s])=>['Story',s.title,s.place,'#story/'+id,[s.years,s.intro,familyFor(id),...s.body].join(' ')]),
  ...entries(records).map(([id,r])=>['Record',r.title,r.year,'#record/'+id,
    [r.source,r.note,r.type,recordFamilies[id].branch,personTerms(person(ownerOf(id))),...recordMembers(recordFamilies[id]).map(p=>p.name)].join(' ')])
]
const scope = document.querySelector('#scope')
function search() {
  const terms = termsFor(query.value)
  const kind = scope.querySelector('[aria-pressed=true]').dataset.kind
  const score = ([type,title,,path])=>{
    const names = type==='Person' ? title+' '+(aliases[path.split('/').at(-1)] || '') : title
    return terms.filter(term=>names.toLowerCase().includes(term)).length
  }
  const found = index.filter(([type,title,caption,,body])=>(!kind || type===kind) && matches(terms,[type,title,caption,body].join(' ')))
    .sort((a,b)=>score(b)-score(a))
  results.innerHTML = found.length ? found.map(([type,title,caption,path])=>
    `<a href="${path}"><div class="meta">${type}</div><strong>${title}</strong><small>${caption}</small></a>`
  ).join('') : '<p>No matches. Try a surname, place or year.</p>'
  results.scrollTop=0
}
function openSearch(initial='') {
  scope.innerHTML = [['','All'],['Person','People'],['Story','Stories'],['Record','Records']].map(([key,label])=>
    `<button data-kind="${key}" aria-pressed="${key===initial}">${label}</button>`).join('')
  query.value=''
  search()
  finder.showModal()
  query.focus()
}
scope.onclick=e=>{
  if(!e.target.matches('button')) return
  for (const button of scope.children) button.setAttribute('aria-pressed',button===e.target)
  search()
}
document.querySelector('#search').onclick=()=>openSearch()
finder.querySelector('.close').innerHTML = icon('close')
finder.querySelector('.close').onclick = () => finder.close()
query.addEventListener('input', search)
query.addEventListener('keydown', e => {
  // Enter may be confirming a character in a Chinese input method.
  if (e.key !== 'Enter' || e.isComposing) return
  e.preventDefault()
  results.querySelector('a')?.click()
})
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.target.matches('input,select') && !viewer.open && !finder.open && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    document.querySelector('#search').click()
  }
})
results.addEventListener('click', e => {
  const link = e.target.closest('a')
  if (!link) return
  finder.close()
})
for (const dialog of [finder, viewer]) dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect()
  if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
    if (dialog === viewer) dismissRecord()
    else finder.close()
  }
})

function familyPanel(id) {
  const family = recordFamilies[id]
  const {branch, parent, context} = family
  const members = recordMembers(family)
  const key=ownerOf(id)
  let content
  if (parent) {
    const father = members.find(p => p.key === parent)
    const children = members.filter(p => p.key !== parent)
    content = `<div class="mini-tree">
      <a href="${father.href}">${father.name}<small>${father.role}</small></a>
      <div class="mini-children">
        ${children.map(p => `<a href="${p.href}" aria-label="${p.name}, son, age ${p.role}">${p.name.split(' ').slice(0,-1).join(' ')}<small>Age ${p.role}</small></a>`).join('')}
      </div></div>`
  } else if (members.length) {
    content = `<div class="member-list">${members.map(p => `<a href="${p.href}"><span>${full(person(p.key))}</span><small>${p.role}</small></a>`).join('')}</div>`
  } else {
    content = `<small>${context}</small>`
  }
  return `<section class="family-panel" aria-label="${branches[branch].name} family tree">
    <a class="tree-link" href="${pathTo(key)}">${icon('tree')}View ${branches[branch].name} family tree</a>
    ${relationshipTrail(key)}${content}
    <a href="${recordMapLink(id)}" class="record-place">${icon('pin')}Show on map · ${records[id].year}</a>
    ${concerns[chartOf(key)] ? `<small class="lead-note">${concerns[chartOf(key)]}</small>` : ''}
  </section>`
}

// Coordinates are percentages of the full, uncropped scan.
const highlights = {
  boarding:[9,18.5,68,18.4],pacific:[11,34.7,72,8.5],wayne:[8.4,75.7,58,12.9],
  milton:[10,73.8,54,4.7],'west-salem':[12,84.2,67,5.5],'west-children':[12,20.8,66,6.9],
  bruner:[10,86.85,56,1.9],'sarah-bruner':[10,23.4,56,13],harford:[55,52.9,36,18],
  'austin-will':[6,30,79,20],'austin-license':[18,67.5,79,2.5],'hughston-license':[17,58.95,79,1.95],
  exam:[28,67.65,9.86,31.6], imperial:[42,21.82,3.84,11.57],
  feather:[59.79,19.07,3.34,11.5], register:[5.41,19.3,2.96,24.05],
  dewey:[48.2,48.9,11.3,12.16], charles:[4,51,89,21]
}
function scanControls(id) {
  const box=viewer.querySelector('.canvas')
  const sheet=box.querySelector('.sheet')
  const image=box.querySelector('img')
  const [minus,fit,plus,find]=viewer.querySelectorAll('.tools button')
  const target=highlights[id]
  let zoom=1
  let drag
  function resize(scale, x=.5, y=.5) {
    if (!image.naturalWidth || !viewer.open) return
    zoom=Math.max(1,Math.min(scale,16))
    const ratio= Math.min((box.clientWidth-16)/image.naturalWidth,(box.clientHeight-16)/image.naturalHeight)
    sheet.style.width=zoom*ratio*image.naturalWidth+'px'
    sheet.style.height=zoom*ratio*image.naturalHeight+'px'
    box.classList.toggle('zoomed',zoom>1)
    minus.disabled=zoom<=1
    plus.disabled=zoom>=16
    box.scrollLeft=sheet.clientWidth*x-box.clientWidth/2
    box.scrollTop=sheet.clientHeight*y-box.clientHeight/2
  }
  function relative(x,y) {
    const bounds=sheet.getBoundingClientRect()
    return [(x-bounds.x)/bounds.width,(y-bounds.y)/bounds.height]
  }
  function magnify(factor) {
    const rect=box.getBoundingClientRect()
    resize(zoom*factor,...relative(rect.x+rect.width/2,rect.y+rect.height/2))
  }
  function reset() {
    if(find) {
      find.setAttribute('aria-pressed','false')
      sheet.querySelector('.mark')?.remove()
    }
    resize(1)
  }
  function setReady(ready) {
    for (const button of viewer.querySelectorAll('.tools button')) button.disabled=!ready
    if(ready) reset()
  }
  image.onload=()=>setReady(true)
  image.onerror=()=>{sheet.textContent='Scan unavailable. Use the original source link to view it.'}
  setReady(image.complete && image.naturalWidth>0)
  plus.onclick=()=>magnify(1.65)
  minus.onclick=()=>magnify(1/1.65)
  fit.onclick=reset
  if(find) find.onclick=()=>{
    if (sheet.querySelector('.mark')) return reset()
    const [x,y,w,h]=target
    find.setAttribute('aria-pressed','true')
    sheet.insertAdjacentHTML('beforeend',`<i class="mark" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></i>`)
    resize(1)
    const factor=Math.min(box.clientWidth*84/(w*sheet.clientWidth),box.clientHeight*80/(h*sheet.clientHeight))
    resize(factor,(x+w/2)/100,(y+h/2)/100)
  }
  box.onpointerdown=e=>{
    if (e.button || !e.isPrimary) return
    drag={x:e.clientX,y:e.clientY,left:box.scrollLeft,top:box.scrollTop}
    box.setPointerCapture(e.pointerId)
  }
  box.onpointermove=e=>{
    if(!drag || e.pointerType==='touch') return
    box.scrollLeft=drag.left+drag.x-e.clientX
    box.scrollTop=drag.top+drag.y-e.clientY
  }
  box.onpointercancel=()=>{drag=null}
  box.onpointerup=e=>{
    if(drag && Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<5) {
      if (zoom>1) reset()
      else resize(2.5,...relative(e.clientX,e.clientY))
    }
    drag=null
  }
  viewer.onkeydown=e=>{
    if(e.metaKey || e.ctrlKey || e.altKey) return
    if(['+','='].includes(e.key)) plus.click()
    else if(e.key==='-') minus.click()
    else if(e.key==='0') reset()
    else if(zoom===1 && ['ArrowLeft','ArrowRight'].includes(e.key))
      viewer.querySelector(e.key==='ArrowLeft'?'.prev':'.next').click()
    else return
    e.preventDefault()
  }
  return reset
}
let refit
window.addEventListener('resize',()=>{if(viewer.open) refit?.()})
function showRecord(id) {
  const r=records[id]
  const storyKey=storyFor(id)
  const listing=main.querySelector('.profile') || main
  const mapped=album?.recordIds?.()
  const visible=mapped || (main.querySelector('.hero') ? slides.map(s=>s[0]) :
    [...new Set(Array.from(listing.querySelectorAll('a[href^="#record/"]'),a=>a.hash.split('/')[1]))])
  const order=(mapped || visible.length>1) && visible.includes(id) ? visible : Object.keys(records)
  const current=order.indexOf(id)
  viewer.innerHTML=`<div class="bar"><h2 id="record-title" aria-live="polite">${r.title}</h2>
    <div class="paging">
      <button class="prev" aria-label="Previous record">${icon('back')}</button>
      <span>${current+1} / ${order.length}</span>
      <button class="next" aria-label="Next record">${icon('next')}</button>
      <button class="close" aria-label="Close record" autofocus>${icon('close')}</button>
    </div></div>
    <div class="viewer-body">
      <div class="desk">
        <div class="canvas" tabindex="0" aria-label="Scan. Zoom in to pan."><div class="sheet"><img src="${imagePath(id)}" draggable="false" alt="${r.title}"></div></div>
        <div class="tools">
          <button aria-label="Zoom out">${icon('minus')}</button>
          <button aria-label="Fit page">${icon('fit')}</button>
          <button aria-label="Zoom in">${icon('plus')}</button>
          ${highlights[id]?`<button class="locate" aria-pressed="false">${icon('target')}Find on page</button>`:''}
        </div>
      </div>
      <aside><div class="record-top"><div class="meta">${r.year}<i></i>${r.type}</div>
        ${external('View original',r.url)}</div>
        <p>${r.note}</p>
        ${familyPanel(id)}
        ${license(r)||`<small class="credit">${r.source}</small>`}
        <a href="#story/${storyKey}" class="back">${icon('book')}${stories[storyKey].title}</a>
      </aside>
    </div>`
  viewer.querySelector('.close').onclick=dismissRecord
  if(!viewer.open) viewer.showModal()
  refit=scanControls(id)
  for (const [selector,step] of [['.prev',-1],['.next',1]]) {
    viewer.querySelector(selector).disabled=order.length===1
    viewer.querySelector(selector).onclick=()=>{
      history.replaceState(history.state,'','#record/'+order[(current+step+order.length)%order.length])
      render()
      viewer.querySelector(selector).focus({preventScroll:true})
    }
  }
}

let lastPage=''
function render() {
  const [section,id,detail]=location.hash.slice(1).split('/')
  if (section==='record' && has(records,id)) {
    if (!lastPage) {
      draw('records')
      lastPage='#records'
    }
    document.title=records[id].title+' · Huston Family Archive'
    showRecord(id)
    return
  }
  if (viewer.open) {
    viewer.close()
    refit=null
    viewer.onkeydown=null
    viewer.replaceChildren()
  }
  const page = section==='story' && has(stories,id)?'story':
    ['tree','map','people','stories','records','timeline'].includes(section)?section:'home'
  const path=location.hash || '#home'
  if (path!==lastPage) {
    const route=page==='tree'?treeRoute(id,detail):null
    if(!album || route?.sheet!==album.sheet) {
      const wide=main.querySelector('.scrapbook.expanded')
      album?.destroy()
      album=null
      draw(page,id,detail,route)
      main.focus({preventScroll:true})
      window.scrollTo(0,0)
      if(route) album=mountAlbum(route.sheet,!!wide)
      if(page==='map') album=mountAtlas(!!wide)
    }
    if(route) album.select(route.id, path.split('/')[3])
    lastPage=path
  }
  document.title=page==='home'?'The Huston Family Archive':
    (main.querySelector('.profile h2')?.innerText || main.querySelector('h1').innerText)+' · Huston Family Archive'
}
function draw(page,id,detail,route) {
  const filter=k=>has(branches,k)?k:''
  main.innerHTML=page==='home'?home():page==='tree'?tree(route):page==='map'?atlas(id):page==='story'?story(id):
    page==='people'?peoplePage(filter(id)):page==='timeline'?timeline(filter(id)):shelf(page,id,filter(detail))
  if(page==='people') listPeople()
  const current=page==='story'?'stories':['people','map'].includes(page)?'tree':page
  for (const link of document.querySelectorAll('header nav a')) {
    if (link.hash==='#'+current) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
}
document.querySelector('.skip').onclick=e=>{e.preventDefault(); main.focus()}
main.addEventListener('change', e=>{
  if (e.target.matches('[data-nav]')) location.hash=e.target.value
})
main.addEventListener('input',e=>{if(e.target.matches('.name-find input')) listPeople()})
document.addEventListener('click', e=>{
  if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  if(e.target.closest('[data-find]')) openSearch('Person')
  const link=e.target.closest('a[href^="#tree"]')
  if(link && album && link.hash===location.hash) {
    e.preventDefault()
    const [,family,key,media]=link.hash.split('/')
    album.select(treeRoute(family,key).id,media)
  }
})
// Keep the reader’s place in the page underneath an open scan.
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#record/"]')
  if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  history.pushState({overlay:true}, '', link.hash)
  render()
})
// Only a deliberate dismissal consumes a history entry. Following a person link
// also closes the dialog, but Back must reopen the record in that case.
viewer.oncancel = event => {
  event.preventDefault()
  dismissRecord()
}
function dismissRecord() {
  if (!location.hash.startsWith('#record/')) return
  if (history.state?.overlay) history.back()
  else {
    history.replaceState(null, '', '#records')
    render()
  }
}
window.addEventListener('hashchange', render)
render()
