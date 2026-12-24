// Coordinates are modern reference points. Group the McHenry County records
// together so nearby townships and a county-only index don't imply an address.
// Source: 2024 Census Gazetteer (places, counties and minor civil divisions),
// GeoNames (links under Map sources). The year of a lead dates the indexed
// event, not the profile linked as a starting point for that research.
const places={
  mchenry:['McHenry Co.','North Dakota',-100.633267,48.233842],
  manhattan:['Manhattan','Kansas',-96.605864,39.188307],
  norman:['Norman','Oklahoma',-97.345299,35.240569],
  ward:['Ward Co.','North Dakota',-101.540537,48.216686],
  marquette:['Marquette','Michigan',-87.395833,46.550698],
  xenia:['Xenia','Ohio',-83.940808,39.683133],
  oak:['Oak Park','Illinois',-87.78994,41.887164],
  shenzhou:['Shenzhou','Hebei, China',115.55626,38.00512],
  huwei:['Huwei','Taiwan',120.43333,23.71667],
  alsace:['Eberbach-Seltz','Alsace, France',8.06826,48.92611],
  gueterberg:['Güterberg','Brandenburg, Germany',13.76048,53.46999],
  smith:['Smith Center','Kansas',-98.783474,39.773939],
  prairie:['Prairie Ronde','Michigan',-85.700458,42.116943],
  fayetteville:['Fayetteville','Arkansas',-94.166564,36.071455],
  lake:['Lake George','North Dakota',-100.420705,48.058424]
}
const mappedRecords={
  scott:{
    mchenry:['fred','charles','karlsruhe'],
    manhattan:['guards','dewey','theater','club','college'],
    norman:['kick'],
    ward:['wedding'],
    marquette:['marquette'],
    alsace:['feist'],
    gueterberg:['franz']
  },
  caitlin:{
    huwei:['huwei'],
    shenzhou:['exam','register','imperial','feather'],
    xenia:['house','farm'],
    oak:['line']
  },
  leads:{
    prairie:['crose','bazel'],
    smith:['smith','howard','children'],
    lake:['fred'],
    fayetteville:['invention','filters']
  }
}
const linkedRecords={
  feist:{title:'Nicolaus Feist & Margaretha Schall',type:'Parish register',year:1804,people:['barbara'],
    source:['Feist study · p. 5','https://www.blackseagr.org/pdfs/feist-strasburg.pdf#page=5'],
    lead:'Family trees suggest that Eva Feist was Barbara Bachmeier’s mother. The line from Eva back to the Feists of Alsace still needs checking.',
    note:'On 6 February 1804, Nicolaus Feist of Kaidenbourg married Margaretha Schall in nearby Eberbach-Seltz. Researcher Ludwig H. Feist checked two Alsatian villages called Eberbach before finding the marriage here.',
    reference:'Archives d’Alsace, Bas-Rhin · 3 E 112/5. Eberbach-Seltz Catholic marriages, 1788–1843, page 11 as cited by Ludwig H. Feist.',
    archive:['Find the register','https://archives67.alsace.eu/registres-paroissiaux-et-documents-d-etat-civil/'],
    pedigree:['Proposed Feist family','https://www.geocities.ws/EdGravley/Odyssey/html/dat84.htm']},
  franz:{title:'A possible match for Charles and Minnie',type:'Marriage index',year:1890,people:['charles','minnie'],
    source:['Marriage index','https://www.trauregister.eu/?char=K&sname=Kriedemann'],
    lead:'The date fits the North Dakota couple. The groom’s father has a different first name in a family tree, so the match is still open.',
    note:'On 26 May 1890, Carl Friedrich Wilhelm Kriedemann married Wilhelmine Caroline Ernestine Franz in Güterberg. The index places the groom in Strasburg. In 1910, Charles and Minnie reported 19 years of marriage in North Dakota.',
    reference:'Güterberg Protestant parish, marriages, 26 May 1890. The church books are held at the parish office in Hetzdorf.',
    archive:['Register inventory','https://www.trauregister.eu/erfassung.php?gebiet=Uckermark&ort=G%C3%BCterberg'],
    pedigree:['Compare family profile','https://ancestors.familysearch.org/en/GF5M-1NM/carl-frederick-kriedemann-1867-1920']},
  college:{title:'Dan & Harriette in the front row',type:'Yearbook',year:1949,source:collegeGroup,
    note:'The two students sit side by side in the lower photograph, tenth and eleventh from the left.',people:['dan','harriette']},
  wedding:{title:'Carl and Terry’s marriage',type:'Marriage index',year:1953,source:marriageIndex,
    note:'The North Dakota index lists Carl Kriedeman and Theresa Dosch under Ward County on June 8.',people:['carl-k','terry']}
}
const placeNotes={
  guards:'Dewey Huston, Scott’s great-grandfather, stands second from the left among the Kansas State guards.',
  karlsruhe:'The census puts Fredrick and Barbara on a rented farm in Karlsruhe Township. Look for household 35 on lines 27 and 28.',
  fred:'Lake George Township, lines 57 and 60. Two neighboring households each had a Fred Kriedeman.',
  charles:'Charles and his sons appear in McHenry County. The younger Fred may be the Fredrick who later married Barbara.',
  club:'Velma Huston advised the Extension Club at Kansas State. The article leaves the students in this photo unnamed.',
  house:'The 1919 book shows a homestead probably west of Xenia. John and Prudence lived on a different farm, east of town.',
  line:'A 1919 family history puts Carl Albert Gowdy in the hotel business in Oak Park. The link to Greig’s father is still uncertain.',
  huwei:'A training roster lists a Xu Mingtan in Class 34. His link to Caitlin’s family is likely. The photograph has no key to the faces.',
  exam:'The exam list gives Shenzhou as Xu Yongqi’s home district. His name and district appear again in the imperial directory.',
  register:'The register names Xu Yongqi of Shenzhou among the Blue Feather Guards. His family connection is a likely match.',
  imperial:'Shenzhou is the home district given for Xu Yongqi later in the directory. This spread introduces the imperial guards.',
  feather:'This heading marks the Blue Feather Guards. Xu Yongqi of Shenzhou appears on the following spread.'
}
const mapGroup=sheet=>['scott','caitlin'].includes(sheet)?sheet:'leads'
const regionNames={america:'U.S.',europe:'Europe',asia:'East Asia'}
const regionOf=place=>({huwei:'asia',shenzhou:'asia',alsace:'europe',gueterberg:'europe'}[place]||'america')
const sheetFor=id=>paths[chartOf(id)].anchor||chartOf(id)
const mapMemory=new Map()
function mapLink(sheet,id) {
  const group=mapGroup(sheet)
  const memory=mapMemory.get(group)
  if(memory && memory.id===id && memory.sheet===sheet) return memory.path
  if(!id && (sheet===group||sheet==='smith')) return '#map/'+group
  return ['#map',group,id||'',sheet].join('/')
}
// The Lake George sheet contains two unrelated households. Keep their
// people in the same research groups as the corresponding tree cards.
function mapItems(group) {
  return entries(mappedRecords[group]).flatMap(([place,keys])=>keys.map(key=>{
    const r=records[key]||linkedRecords[key]
    const f=recordFamilies[key]
    const people=(r.people || (f.members?Object.keys(f.members):[f.focus]))
      .filter(id=>mapGroup(sheetFor(id))===group)
    return {key,place,r,people,region:regionOf(place)}
  })).sort((a,b)=>a.r.year-b.r.year)
}
function recordMapLink(key,id=ownerOf(key)) {
  const sheet=sheetFor(id)
  return ['#map',mapGroup(sheet),id,sheet,key,(records[key]||linkedRecords[key]).year].join('/')
}
function placeTrail(id) {
  const items=mapItems(mapGroup(sheetFor(id))).filter(item=>item.people.includes(id))
  if(!items.length)return ''
  const seen=new Set()
  const stops=items.filter(({place,r})=>{
    const key=place+r.year
    if(seen.has(key))return false
    seen.add(key)
    return true
  })
  return [false,true].map(lead=>{
    const rows=stops.filter(({r})=>!!r.lead===lead)
    return rows.length?`<section class="place-trail"><h3>${icon('pin')}${lead?'Possible family origins':'Places in the records'}</h3>
      ${rows.map(({place,r,key})=>`<a href="${recordMapLink(key,id)}"><time>${r.year}</time>${places[place][0]}, ${places[place][1]}${icon('next')}</a>`).join('')}
    </section>`:''
  }).join('')
}
function atlas(key) {
  const group=has(mappedRecords,key)?key:'scott'
  const sheet=group==='leads'?'smith':group
  const regions=[...new Set(Object.keys(mappedRecords[group]).map(regionOf))]
  return `<div class="scrapbook atlas" data-group="${group}">
    ${albumHeader(sheet,true)}
    <div class="atlas-pages">
      <div class="atlas-chart">
        <div class="map geography" tabindex="0" role="region" aria-label="Map of family records. Drag to pan and scroll to zoom.">
          <img draggable="false" alt="" class="basemap" src="maps/world.svg">
          <div class="place-names" aria-hidden="true"></div>
          <div class="pins"></div>
        </div>
        <div class="region-choice" role="group" aria-label="Map region">
          <button data-region="world">World</button>
          ${regions.map(region=>`<button data-region="${region}">${region==='europe'?'Alsace & Germany':regionNames[region]}</button>`).join('')}
        </div>
        <div class="atlas-zoom">
          ${control('in','plus','Zoom in')+control('out','minus','Zoom out')+control('fit','fit','Fit places')+control('expand','expand','Expand view')}
        </div>
        <button class="sources-toggle" aria-expanded="false" aria-controls="map-sources">Map sources</button>
        <div id="map-sources" hidden>
          <p>Pins mark places in the records, sometimes a whole county. Dates refer to records or indexed events. Family links under investigation are labeled. Borders show modern geography.</p>
          <a href="https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.2024.html" target="_blank" rel="noopener">U.S. Census Gazetteer · 2024</a>
          <a href="https://www.geonames.org/1795578/shenzhou.html" target="_blank" rel="noopener">GeoNames · Shenzhou</a>
          <a href="https://www.geonames.org/1674246/huwei.html" target="_blank" rel="noopener">GeoNames · Huwei Township</a>
          <a href="https://www.geonames.org/3020578/eberbach-seltz.html" target="_blank" rel="noopener">GeoNames · Eberbach-Seltz</a>
          <a href="https://www.geonames.org/2913378/gueterberg.html" target="_blank" rel="noopener">GeoNames · Güterberg</a>
          <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth · Countries, lakes and rivers</a>
          <a href="maps/LICENSE.txt" target="_blank" rel="noopener">U.S. Census states · 2017 · Atlas license</a>
        </div>
      </div>
      <aside class="place-page" aria-label="Selected place"></aside>
    </div>
    <div class="time-bar">
      <div class="cutoff">${control('play','play','Play record years')}<label for="through">Records through</label> <output for="through"></output></div>
      <div class="date-track">
        ${control('prev','back','Previous record year')}
        <div class="years"><input type="range" id="through" step="1"><div class="ticks" aria-hidden="true"></div></div>
        ${control('next','next','Next record year')}
      </div>
      <div class="time-count"></div>
    </div>
  </div>`
}

function mountAtlas(wide) {
  const root=main.querySelector('.atlas')
  const get=selector=>root.querySelector(selector)
  const group=root.dataset.group
  const items=mapItems(group)
  const years=[...new Set(items.map(item=>item.r.year))]
  const first=years[0],last=years.at(-1)
  const slider=get('#through')
  const panel=get('.place-page')
  const map=get('.geography')
  const buttons=Object.fromEntries([...root.querySelectorAll('[data-action]')].map(btn=>[btn.dataset.action,btn]))
  // #map/group/selected person/tree sheet/record/through year[/world]
  // Shortcuts include #map/scott/world and #map/scott/europe.
  const [,,key,branch,record,year,view]=location.hash.split('/')
  let world=key==='world'||view==='world'
  const home=group==='leads'?'smith':group
  let id=person(key) && mapGroup(sheetFor(key))===group?key:undefined
  let sheet=id?sheetFor(id):has(sheets,branch)&&mapGroup(branch)===group?branch:home
  let through=+year>=first && +year<=last?+year:last
  const matches=items.filter(item=>item.people.includes(id)).sort((a,b)=>!!a.r.lead-!!b.r.lead)
  const initial={scott:'guards',caitlin:'huwei',smith:'smith',harrison:'crose',otwell:'invention',neighbor:'fred'}
  const preferred=matches.find(item=>item.key===({dewey:'guards',yongqi:'register'}[id]||person(id)?.record)) || matches[0]
  let active=items.find(item=>item.key===record && item.r.year<=through)
    || items.find(item=>item.region===key || item.place===key)
    || preferred || items.find(item=>item.key===initial[sheet]) || items[0]
  const byRegion=new Map()
  through=Math.max(through,active.r.year)
  const canvas=placeCanvas(root,map,group,items,choosePlace,chooseRegion,overview=>{
    if(world===overview)return
    world=overview
    remember()
  })
  slider.min=first
  slider.max=last
  get('.ticks').innerHTML=years.map(y=>`<span style="left:${100*(y-first)/(last-first)}%">${y}</span>`).join('')

  function visible() {return items.filter(item=>item.r.year<=through)}
  function remember() {
    const path=['#map',group,id||'',sheet,active.key,through].join('/')+(world?'/world':'')
    mapMemory.set(group,{sheet,id,path})
    if(location.hash!==path){
      history.replaceState(null,'',path)
      lastPage=path
    }
  }
  function select(item,refit=false) {
    active=item
    id=item.people.includes(id)?id:item.people[0]
    sheet=sheetFor(id)
    remember()
    update(refit)
  }
  function chooseRegion(region) {
    world=region==='world'
    if(world){
      canvas.fit(true)
      remember()
      return
    }
    const previous=byRegion.get(region)
    const available=visible()
    const next=available.includes(previous)?previous:available.find(row=>row.region===region)
    if(next)select(next,true)
  }
  function choosePlace(place) {
    const at=visible().filter(item=>item.place===place)
    select(at.includes(active)?at[(at.indexOf(active)+1)%at.length]:at.at(-1))
  }
  function setYear(value) {
    const previousCount=visible().length
    through=value
    const available=visible()
    // Move to the latest source at the cutoff. Keep the current one on ties.
    const latest=available.at(-1).r.year
    if(active.r.year===latest && previousCount===available.length) {
      updateTime(available)
      remember()
    } else select(active.r.year===latest?active:available.find(item=>item.r.year===latest))
  }
  function updateTime(available) {
    slider.value=through
    slider.style.setProperty('--progress',100*(through-first)/(last-first)+'%')
    get('output').textContent=through
    get('.time-count').textContent=`${available.length} of ${items.length} records`
    buttons.prev.disabled=through===first
    buttons.next.disabled=through===last
  }
  function update(refit=false){
    byRegion.set(active.region,active)
    const available=visible()
    const at=available.filter(item=>item.place===active.place)
    const where=places[active.place]
    const {r,key,people}=active
    const direct=id && people.includes(id)
    const focus=direct?id:people[0]
    const story=storyFor(key)
    const family=recordFamilies[key]
    const title=placeNotes[key]||r.note
    get('[data-tree-view]').href=id?pathTo(id):sheets[sheet].hash
    updateTime(available)
    for(const button of root.querySelectorAll('[data-region]')){
      button.disabled=button.dataset.region!=='world'&&!available.some(item=>item.region===button.dataset.region)
    }
    canvas.paint(available,active,world,refit)
    const note=group==='leads'?concerns[sheetFor(focus)]:
      id && !direct?`No mapped record for ${person(id).name}. Showing the family’s places.`:''
    const links=people.map(p=>`<a href="${pathTo(p)}">${person(p).name}</a>`).join(' · ')
    const oldFocus=panel.querySelector('button:focus')?.dataset.item
    panel.innerHTML=`<div class="place-title ${r.lead?'origin':''}" aria-live="polite">
      <div class="meta">${where[1]}<i></i>${r.year} · ${r.type==='Pictures'?'Photo':r.type}</div>
      <h2>${where[0].replace(' Co.',' County')}</h2></div>
      ${note?`<div class="place-caution">${note}</div>`:''}
      ${r.lead?`<div class="place-caution origin"><strong>Research lead</strong> ${r.lead}</div>`:''}
      <div class="place-feature">
        ${linkedRecords[key]?'':`<a class="keepsake" aria-label="Open ${r.title}" aria-haspopup="dialog" href="#record/${key}">${crop(key,false)}</a>`}
        <h3>${r.title}</h3>
        <div class="place-people">${r.lead?'Follow this lead from · ':family?.context?'Related story · ':''}${links}</div>
        ${relationshipTrail(focus)}
      </div>
      <p>${title}</p>
      <div class="place-links">
        ${linkedRecords[key]?external(r.lead?r.source[0]:'View original',r.source[1]):`<a href="#record/${key}" aria-haspopup="dialog">${icon('zoom')}Open record</a>`}
        ${story?`<a href="#story/${story}">${icon('book')}Read story</a>`:''}
        <a href="${pathTo(focus)}">${icon('tree')}View in tree</a>
      </div>
      ${r.reference?`<div class="place-reference"><p>${r.reference}</p>
        ${external(...r.archive)}${external(...r.pedigree)}</div>`:''}
      ${at.length>1?`<div class="nearby">
        <h3>Records here <small>${at.length}</small></h3>
        ${at.map(item=>`<button data-item="${item.key}" aria-pressed="${item===active}"><span>${item.r.year}</span>${item.r.title}${icon('next')}</button>`).join('')}
      </div>`:''}`
    panel.scrollTop=0
    if(oldFocus) panel.querySelector(`[data-item="${oldFocus}"]`)?.focus({preventScroll:true})
  }
  function expand() {
    const big=root.classList.toggle('expanded')
    buttons.expand.title=big?'Exit expanded view':'Expand view'
    buttons.expand.setAttribute('aria-label',buttons.expand.title)
    buttons.expand.innerHTML=icon(big?'collapse':'expand')
  }
  let timer
  function pause(){
    clearInterval(timer)
    timer=null
    buttons.play.innerHTML=icon('play')
    buttons.play.title='Play record years'
    buttons.play.setAttribute('aria-label',buttons.play.title)
  }
  function play(){
    if(timer)return pause()
    if(through===last)setYear(first)
    buttons.play.innerHTML=icon('pause')
    buttons.play.title='Pause playback'
    buttons.play.setAttribute('aria-label',buttons.play.title)
    timer=setInterval(()=>{
      actions.next()
      if(through===last)pause()
    },2800)
  }
  const actions={play,
    in:()=>canvas.zoom(1.5),out:()=>canvas.zoom(1/1.5),fit:()=>canvas.fit(false),expand,
    prev:()=>setYear(years.findLast(y=>y<through)??first),
    next:()=>setYear(years.find(y=>y>through)??last)
  }
  slider.oninput=()=>{pause();setYear(+slider.value)}
  root.addEventListener('click',e=>{if(timer && !e.target.closest('[data-action="play"]'))pause()},true)
  const stopIfReading=()=>{if(document.hidden || viewer.open || finder.open)pause()}
  document.addEventListener('visibilitychange',stopIfReading)
  document.addEventListener('focusin',stopIfReading)
  root.onclick=e=>{
    const button=e.target.closest('button')
    if(!button)return
    const {action,region,item}=button.dataset
    if(action) actions[action]()
    if(region)chooseRegion(region)
    if(item) select(items.find(row=>row.key===item))
    const sources=get('#map-sources')
    sources.hidden=!button.matches('.sources-toggle')||!sources.hidden
    get('.sources-toggle').setAttribute('aria-expanded',!sources.hidden)
  }
  root.onkeydown=e=>{
    if(e.key==='Escape') {
      if(!get('#map-sources').hidden) get('.sources-toggle').click()
      else if(root.classList.contains('expanded')) expand()
    }
  }
  if(wide) expand()
  update()
  // A shared link may already have a cutoff and a selected record.
  mapMemory.set(group,{sheet,id,path:location.hash})
  const recordIds=()=>visible().filter(item=>item.region===active.region && records[item.key]).map(item=>item.key)
  return {sheet:'map',recordIds,destroy(){
    pause()
    document.removeEventListener('visibilitychange',stopIfReading)
    document.removeEventListener('focusin',stopIfReading)
    canvas.destroy()
  }}
}

// The map is generated offline by _tools/maps.mjs. Labels and buttons
// stay at screen size while the geography underneath them moves.
const mapWidth=11310,mapHeight=7000
function project(lon,lat) {
  return {x:5655+1800*lon*Math.PI/180,y:4500-1800*Math.log(Math.tan(Math.PI*(90+lat)/360))}
}
const cartography={
  america:[
    ['NORTH DAKOTA',-100.9,47],['SOUTH DAKOTA',-100.2,44.4],['NEBRASKA',-99.7,41.5],
    ['KANSAS',-99.1,38.3],['OKLAHOMA',-96.6,35.7],['MINNESOTA',-94.6,46.2],
    ['IOWA',-93.5,42],['MISSOURI',-92.5,38.7],['WISCONSIN',-89.8,44.8],
    ['ILLINOIS',-89.3,40.1],['INDIANA',-86.2,40],['OHIO',-82.7,40.7],
    ['MICHIGAN',-84.9,43.6],['ARKANSAS',-92.4,34.9],['COLORADO',-105.6,39],['TEXAS',-100.6,32.6],
    ['WYOMING',-107.6,43.1],['KENTUCKY',-84.6,37.5],['CANADA',-95.4,51.2]
  ],
  asia:[['CHINA',112.8,32.25],['TAIWAN',121,23.8],['SOUTH KOREA',127.75,36.2],['JAPAN',135.1,35.5],['East China Sea',124,28]],
  europe:[
    ['GERMANY',10.1,51.2],['FRANCE',4.6,48.3],['POLAND',17.6,52.2],['CZECHIA',15.6,49.8],
    ['AUSTRIA',14.2,47.55],['SWITZERLAND',8.1,46.8],['NETHERLANDS',5.55,52.2],
    ['BELGIUM',4.4,50.7],['DENMARK',9.6,56.15],['North Sea',4.9,55.0],['Baltic Sea',16.1,55.3],
    ['ALSACE',7.22,48.23,1.7],['BADEN',8.47,48.35,1.7],['BRANDENBURG',13.25,52.44,1.7]
  ]
}
function placeCanvas(root,map,group,items,choosePlace,chooseRegion,onOverview) {
  const img=map.querySelector('.basemap')
  const names=map.querySelector('.place-names')
  const pins=map.querySelector('.pins')
  const tools=root.querySelector('.atlas-zoom')
  const shortcuts=root.querySelector('.region-choice')
  const limit=(x,min,max)=>Math.max(min,Math.min(x,max))
  let active,minimum,scale,cx,cy,width,height
  const maximum=7
  function marker(name) {
    const btn=document.createElement('button')
    btn.className='place-pin'
    btn.innerHTML=`<i></i><span>${name} <b></b></span>`
    pins.append(btn)
    return btn
  }
  const points=[...new Set(items.map(item=>item.place))].map(place=>{
    const [name,state,lon,lat]=places[place]
    const btn=marker(name)
    btn.dataset.place=place
    btn.onclick=()=>choosePlace(place)
    return {...project(lon,lat),btn,place,region:regionOf(place),label:name+', '+state}
  })
  // At small scales one regional button replaces overlapping pins. Tapping
  // it returns to the same record if the user has already visited the region.
  const groups=[...new Set(items.map(item=>item.region))].map(region=>{
    const members=points.filter(p=>p.region===region)
    const btn=marker(regionNames[region])
    btn.dataset.cluster=region
    btn.onclick=()=>chooseRegion(region)
    const xs=members.map(p=>p.x),ys=members.map(p=>p.y)
    const x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys)
    return {region,btn,members,label:regionNames[region],x:(x1+x2)/2,y:(y1+y2)/2,dx:x2-x1,dy:y2-y1}
  })
  for(const [text,lon,lat,min=.49] of Object.values(cartography).flat()){
    const el=document.createElement('span')
    const pt=project(lon,lat)
    el.textContent=text
    el.dataset.x=pt.x
    el.dataset.y=pt.y
    el.dataset.min=min
    names.append(el)
  }
  function fit(world=false) {
    width=map.clientWidth
    height=map.clientHeight
    if(!width||!height)return
    minimum=Math.min(width/mapWidth,height/mapHeight)
    const top=shortcuts.offsetTop+shortcuts.offsetHeight
    const bottom=tools.offsetTop
    const target=groups.find(p=>p.region===active.region)
    for(const g of groups){
      g.base=Math.min(Math.max(width-175,width*.47)/g.dx,Math.max(bottom-top-64,height*.41)/g.dy,
        group==='caitlin'&&g.region==='america'?3.4:1.65)
    }
    scale=world?minimum:target.base
    cx=world?mapWidth/2:target.x-(group==='leads'&&width<470?22/scale:0)
    cy=world?mapHeight/2:target.y+(height-top-bottom)/2/scale
    draw()
  }
  function draw() {
    // At world scale one axis can be smaller than the available screen.
    cx=width>=mapWidth*scale?mapWidth/2:limit(cx,width/2/scale,mapWidth-width/2/scale)
    cy=height>=mapHeight*scale?mapHeight/2:limit(cy,height/2/scale,mapHeight-height/2/scale)
    const tx=width/2-cx*scale,ty=height/2-cy*scale
    img.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`
    const occupied=[[0,tools.offsetTop,width,height],
      [(width-shortcuts.offsetWidth)/2,0,(width+shortcuts.offsetWidth)/2,shortcuts.offsetTop+shortcuts.offsetHeight+3]]
    const visible=[]
    for(const g of groups){
      const cluster=scale<Math.min(.48,g.base*.93)
      for(const p of [g,...g.members]){
        const x=p.x*scale+tx, y=p.y*scale+ty
        p.btn.hidden=!p.hits||cluster!==(p===g)||x<0||x>width||y<0||y>height
        if(!p.btn.hidden)visible.push(p)
      }
    }
    // Place the two southern labels first in the compact view. Otherwise
    // Smith Center's leader can cross the Prairie Ronde label.
    if(group==='leads' && width<470){
      const order=['smith','fayetteville','prairie','lake']
      visible.sort((a,b)=>order.indexOf(a.place)-order.indexOf(b.place))
    }
    for(const p of visible){
      const x=p.x*scale+tx, y=p.y*scale+ty
      occupied.push([x-10,y-12,x+10,y+12])
    }
    for(const p of visible){
      const x=p.x*scale+tx, y=p.y*scale+ty
      const row=p.btn.querySelector('span')
      const w=row.offsetWidth, half=row.offsetHeight/2+2
      const sides=x>width/2||p.place==='ward'||p.place==='smith'?[-1,1]:[1,-1]
      // Keep dots geographic. Move just the labels and their leader lines.
      let best
      placeLabel: for(const dy of [0,-8,8,-14,14,-20,20,-24,24,-30,30,-36,36,-48,48,-60,60,-72,72,-88,88])for(const side of sides){
        const l=x+(side<0?-w-14:14), t=y+dy-half, r=l+w, b=y+dy+half
        const collisions=occupied.filter(([x1,y1,x2,y2])=>l<x2&&t<y2&&r>x1&&b>y1).length
        const cost=collisions*200+Math.abs(dy)+(l<4||r>width-4||t<0||b>height-44?500:0)
        if(!best||cost<best.cost)best={l,t,r,b,side,dy,cost}
        if(!cost)break placeLabel
      }
      const {l,t,r,b,side,dy}=best
      p.btn.style.left=x+'px'
      p.btn.style.top=y+'px'
      row.style.left=l-x+'px'
      row.style.top=dy+'px'
      p.btn.style.setProperty('--leader',Math.hypot(14,dy)+'px')
      p.btn.style.setProperty('--rotate',Math.atan2(dy,side*14)+'rad')
      occupied.push([l-5,t,r+5,b])
    }
    for(const el of names.children) {
      const x=el.dataset.x*scale+tx, y=el.dataset.y*scale+ty
      const pad=el.textContent.length*4+3
      const busy=occupied.some(([l,t,r,b])=>x+pad>l&&x-pad<r&&y>t&&y<b)
      el.hidden=busy||x<pad||x>width-pad||y<15||y>height-18||scale<+el.dataset.min
      if(!el.hidden) {
        el.style.left=x+'px'
        el.style.top=y+'px'
        occupied.push([x-pad,y-18,x+pad,y+18])
      }
    }
    const world=scale===minimum
    const current=world?'world':visible.find(p=>p.place)?.region
    for(const button of shortcuts.children)button.setAttribute('aria-pressed',button.dataset.region===current)
    root.querySelector('[data-action=out]').disabled=world
    root.querySelector('[data-action=in]').disabled=scale===maximum
    onOverview(world)
  }
  function paint(rows,row,world,refit) {
    const changed=row.region!==active?.region
    active=row
    for(const p of [...points,...groups]) {
      const hits=rows.filter(item=>p.place?item.place===p.place:item.region===p.region)
      p.hits=hits.length
      p.btn.setAttribute('aria-pressed',hits.includes(active))
      p.btn.setAttribute('aria-label',(p.place?'':'Zoom to ')+p.label+', '+hits.length+(hits.length===1?' record':' records'))
      p.btn.querySelector('b').textContent=hits.length>1||!p.place?hits.length:''
    }
    const spot=points.find(p=>p.place===active.place)
    if(changed || refit || (!world && (Math.abs(spot.x-cx)*scale>width/2-25 || Math.abs(spot.y-cy)*scale>height/2-48))) fit(world)
    else draw()
  }
  function zoom(factor,x=width/2,y=height/2){
    const before=scale
    scale=limit(before*factor,minimum,maximum)
    cx+=(x-width/2)*(1/before-1/scale)
    cy+=(y-height/2)*(1/before-1/scale)
    draw()
  }
  function pan(x,y=0){cx+=x;cy+=y;draw()}
  const pointers=paperGestures(map,pan,zoom,()=>scale)
  pins.onfocusin=e=>{
    if(!pointers.size&&e.target.matches(':focus-visible')) {
      const spot=points.find(p=>p.btn===e.target)
      if(spot && (Math.abs(spot.x-cx)*scale>width/2-45 || Math.abs(spot.y-cy)*scale>height/2-48))fit()
    }
  }
  map.onkeydown=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    const n=75/scale
    const keys={'+':()=>zoom(1.35),'=':()=>zoom(1.35),'-':()=>zoom(1/1.35),'0':fit,
      ArrowLeft:()=>pan(-n,0),ArrowRight:()=>pan(n,0),ArrowDown:()=>pan(0,n),ArrowUp:()=>pan(0,-n)}
    if(has(keys,e.key)){e.preventDefault();keys[e.key]()}
  }
  const observer=new ResizeObserver(()=>fit(scale===minimum))
  observer.observe(map)
  return {paint,fit,zoom,destroy:()=>observer.disconnect()}
}
