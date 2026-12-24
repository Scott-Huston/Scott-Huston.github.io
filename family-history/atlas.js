// Coordinates are modern reference points. Group the McHenry County records
// together so nearby townships and a county-only index don't imply an address.
// Source: 2024 Census Gazetteer (places, counties and minor civil divisions),
// GeoNames (links under Map sources). The year of a lead dates the indexed
// event, not the profile linked as a starting point for that research.
const places={
  sf:['San Francisco','California',-122.41942,37.77493],
  cincinnati:['Cincinnati','Ohio',-84.505829,39.140183],
  wayne:['Wayne Twp.','Indiana',-84.876039,39.841058],
  milton:['Milton','Indiana',-85.156199,39.786503],
  westSalem:['West Salem','Illinois',-88.0093,38.520096],
  harford:['Harford Co.','Maryland',-76.299789,39.537429],
  evesham:['Evesham','New Jersey',-74.90081,39.856677],
  burlington:['Burlington Co.','New Jersey',-74.663006,39.875786],
  gloucester:['Gloucester Co.','New Jersey',-75.145679,39.722875],
  baltimore:['Baltimore','Maryland',-76.610476,39.300032],
  hope:['Hope','Indiana',-85.765976,39.299263],
  waterford:['Waterford','New Jersey',-74.820861,39.743214],
  salemNC:['Salem','North Carolina',-80.260829,36.102863],
  bartholomew:['Bartholomew Co.','Indiana',-85.897999,39.205843],
  mchenry:['McHenry Co.','North Dakota',-100.633267,48.233842],
  manhattan:['Manhattan','Kansas',-96.605864,39.188307],
  norman:['Norman','Oklahoma',-97.345299,35.240569],
  ward:['Ward Co.','North Dakota',-101.540537,48.216686],
  marquette:['Marquette','Michigan',-87.395833,46.550698],
  seattle:['Seattle','Washington',-122.33207,47.60621],
  kent:['Kent','Washington',-122.093552,47.387128],
  missoula:['Missoula','Montana',-113.994,46.87215],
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
    seattle:['washington'],
    kent:Object.keys(tahoma).map(id=>'tahoma-'+id),
    missoula:['buster','uncle'],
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
    waterford:['probate'],
    salemNC:['diary'],
    hope:['migration'],
    bartholomew:['bruner-marriage'],
    smith:['smith','howard','children'],
    lake:['fred'],
    fayetteville:['invention','filters']
  }
}
for(const [key,{place}] of Object.entries(studyPages)){
  const pages=mappedRecords.leads[place]??=[]
  pages.push(key)
}
const linkedRecords={
  probate:{title:'Eight children in John’s will',type:'Probate abstract',year:1811,people:['waterford','jane','paul-sr'],
    note:'John Huston’s 1808 will names Jane as his wife and lists Paul among his eight children. It leaves the names of John’s parents unknown.',
    source:historicLinks.waterford,reference:'Proved in January 1811. The pin marks modern Waterford Township. Its boundaries have changed.'},
  diary:{title:'A prayer before the journey',type:'Church diary',year:1829,people:['martin','susanna','mary-ann'],
    note:'At Salem, the congregation prayed for Martin and Susanna Hauser and their four children before their planned departure for Indiana. The diary names Mary Ann.',
    source:historicLinks.diary,reference:'Salem, now part of Winston-Salem, North Carolina.'},
  migration:{title:'From Hope to Hope',type:'Church records',year:1839,people:['brunner','rominger'],
    note:'John Brunner and Anna Catharina left Hope in North Carolina for the Indiana settlement of the same name. We don’t know whether Daniel was their son.',
    source:historicLinks.migration,reference:'The pin marks their destination. The date refers to their departure.'},
  'bruner-marriage':{title:'Daniel Bruner and Mary Ann Houser',type:'Marriage index',year:1844,people:['daniel','mary-ann'],
    note:'The Indiana index pairs Daniel Bruner with Mary Ann under the spelling Houser. In West Salem, Illinois, the census records her as Mary.',
    source:historicLinks.indiana,reference:'Bartholomew County, Indiana. The pin represents the county.'},
  ...Object.fromEntries(Object.entries(tahoma).map(([id,entry])=>['tahoma-'+id,{
    title:entry.name,type:'Cemetery record',year:Number(entry.death.slice(0,4)),people:[id],
    source:['VA cemetery map',vaMap(entry)],archive:['VA Nationwide Gravesite Locator','https://www.gravelocator.cem.va.gov/ngl/'],
    note:`${lifeDates(entry)}. ${entry.note}`,
    reference:`Tahoma National Cemetery · ${entry.plot}. The pin marks the cemetery. The timeline uses the year of death. Search the VA locator for ${entry.name} to see the full entry.`
  }])),
  washington:{title:'A job on the fourth day',type:'Family memoir',year:1957,people:['terry','carl-k'],
    note:'In October 1957, Terry and Carl Kriedeman left North Dakota for the Seattle area. On their fourth day, Terry urged Carl to ask about work at a gas station. Someone up the road on Des Moines Way needed help. Carl kept that job for nine years.',
    reference:'Theresa “Terry” Kriedeman, family memoir, p. 22. The Seattle pin represents the family’s move to south King County.'},
  buster:{title:'The Rescue of Buster Bus',type:'Children’s book',year:2012,people:['harriette'],
    source:['Book listing','https://exclusivebooks.co.za/products/9781477116586'],
    note:'The family remembers a trip to Missoula as the inspiration for Harriette “Ree” Huston’s children’s book. Xlibris published it in 2012. The date of the trip is unknown.',
    reference:'Family account of the trip. Harriette Ree Huston, The Rescue of Buster Bus, Xlibris, 2012. ISBN 9781477116586.'},
  uncle:{title:'Terry Huston in Montana',type:'Family account',year:null,people:['terry-huston'],
    note:'Terry Huston, Ron’s brother, lived in the Missoula area. His mother, Harriette, wrote a children’s book inspired by a family trip to Missoula.',
    reference:'Huston family account. The pin marks the general area. The years Terry lived here are unknown.'},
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
  })).sort((a,b)=>(a.r.year??Infinity)-(b.r.year??Infinity))
}
// A family memory without a date belongs only in the complete view.
const atCutoff=(item,through,last)=>item.r.year===null?through===last:item.r.year<=through
function recordMapLink(key,id=linkedRecords[key]?.people[0]??ownerOf(key)) {
  const sheet=sheetFor(id)
  return ['#map',mapGroup(sheet),id,sheet,key,(records[key]||linkedRecords[key]).year??'all'].join('/')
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
      ${rows.map(({place,r,key})=>`<a href="${recordMapLink(key,id)}"><span>${r.year??'Undated'}</span>${places[place][0]}, ${places[place][1]}${icon('next')}</a>`).join('')}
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
          <p>Pins mark places in the records, sometimes a whole county or area. Dates refer to records or indexed events. Undated accounts appear at All years. Borders show modern geography.</p>
          <a href="https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.2024.html" target="_blank" rel="noopener">U.S. Census Gazetteer · 2024</a>
          <a href="https://www.geonames.org/5391959/san-francisco.html" target="_blank" rel="noopener">GeoNames · San Francisco</a>
          <a href="https://www.geonames.org/5809844/seattle.html" target="_blank" rel="noopener">GeoNames · Seattle</a>
          <a href="https://www.geonames.org/5666639/missoula.html" target="_blank" rel="noopener">GeoNames · Missoula</a>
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
  const years=[...new Set(items.map(item=>item.r.year).filter(Number.isInteger))]
  const hasUndated=items.some(item=>item.r.year===null)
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
  let active=visible().find(item=>item.key===record)
    || items.findLast(item=>item.place===key) || items.find(item=>item.region===key)
    || preferred || items.find(item=>item.key===initial[sheet]) || items[0]
  const byRegion=new Map()
  if(active.place===key)id=active.people[0]
  through=Math.max(through,active.r.year??last)
  const canvas=placeCanvas(root,map,group,items,choosePlace,overview=>{
    if(world===overview)return
    world=overview
    remember()
  })
  slider.min=first
  slider.max=last
  get('.ticks').innerHTML=years.map(y=>`<span style="left:${100*(y-first)/(last-first)}%">${y}</span>`).join('')

  function visible() {return items.filter(item=>atCutoff(item,through,last))}
  function remember() {
    const cutoff=hasUndated&&through===last?'all':through
    const path=['#map',group,id||'',sheet,active.key,cutoff].join('/')+(world?'/world':'')
    mapMemory.set(group,{sheet,id,path})
    if(location.hash!==path){
      history.replaceState(null,'',path)
      lastPage=path
    }
  }
  function select(item,view='follow') {
    active=item
    id=item.people.includes(id)?id:item.people[0]
    sheet=sheetFor(id)
    remember()
    update(view)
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
    if(next)select(next,'fit')
  }
  function choosePlace(place) {
    const at=visible().filter(item=>item.place===place)
    select(at.includes(active)?at[(at.indexOf(active)+1)%at.length]:at.at(-1),'stay')
  }
  function setYear(value) {
    const previousCount=visible().length
    through=value
    const available=visible()
    // Move to the latest source at the cutoff. Keep the current one on ties.
    const latest=available.findLast(item=>item.r.year!==null).r.year
    if(active.r.year===latest && previousCount===available.length) {
      updateTime(available)
      remember()
    } else select(active.r.year===latest?active:available.find(item=>item.r.year===latest))
  }
  function updateTime(available) {
    slider.value=through
    slider.style.setProperty('--progress',100*(through-first)/(last-first)+'%')
    const all=hasUndated&&through===last
    get('.cutoff label').textContent=all?'Records':'Records through'
    get('output').textContent=all?'All years':through
    slider.setAttribute('aria-valuetext',all?'All years, including undated accounts':String(through))
    get('.time-count').textContent=`${available.length} of ${items.length} records`
    buttons.prev.disabled=through===first
    buttons.next.disabled=through===last
  }
  function update(view){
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
    canvas.paint(available,active,world,view)
    const note=group==='leads'?(sheetFor(focus)==='smith'?'The link to Scott’s family is unconfirmed.':concerns[sheetFor(focus)]):
      id && !direct?`No mapped record for ${person(id).name}. Showing the family’s places.`:''
    const links=people.map(p=>`<a href="${pathTo(p)}">${person(p).name}</a>`).join(' · ')
    const oldFocus=panel.querySelector('button:focus')?.dataset.item
    panel.innerHTML=`<div class="place-title ${linkedRecords[key]?'text-only':''}" aria-live="polite">
      <div class="meta">${where[1]}<i></i>${r.year??'Undated'} · ${r.type==='Pictures'?'Photo':r.type}</div>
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
        ${linkedRecords[key]?(r.source?external(...r.source):''):`<a href="#record/${key}" aria-haspopup="dialog">${icon('zoom')}Open record</a>`}
        ${story?`<a href="#story/${story}">${icon('book')}Read story</a>`:''}
        <a href="${pathTo(focus)}">${icon('tree')}View in tree</a>
      </div>
      ${r.reference?`<div class="place-reference"><p>${r.reference}</p>
        ${[r.archive,r.pedigree].filter(Boolean).map(link=>external(...link)).join('')}</div>`:''}
      ${at.length>1?`<div class="nearby">
        <h3>Records here <small>${at.length}</small></h3>
        ${at.map(item=>`<button data-item="${item.key}" aria-pressed="${item===active}"><span>${item.r.year??'Undated'}</span>${item.r.title}${icon('next')}</button>`).join('')}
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
    if(item) select(items.find(row=>row.key===item),'stay')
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
    ['WASHINGTON',-120.4,47],['OREGON',-120.6,43.8],['MONTANA',-109.6,46.8],['IDAHO',-114.4,43.5],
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
function placeCanvas(root,map,group,items,choosePlace,onOverview) {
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
  // Regions only set the camera bounds. Each place has its own pin at every scale.
  const groups=[...new Set(items.map(item=>item.region))].map(region=>{
    const members=points.filter(p=>p.region===region)
    const xs=members.map(p=>p.x),ys=members.map(p=>p.y)
    const x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys)
    return {region,x:(x1+x2)/2,y:(y1+y2)/2,dx:x2-x1,dy:y2-y1}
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
    scale=world?minimum:Math.min(Math.max(width-175,width*.47)/target.dx,Math.max(bottom-top-64,height*.41)/target.dy,
      group==='caitlin'&&target.region==='america'?3.4:1.65)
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
    const crowded=group==='leads' && width<600 && height<350
    const compact=scale<.37 || crowded, dense=scale<.15 || crowded
    pins.classList.toggle('crowded',crowded)
    pins.classList.toggle('compact',compact)
    pins.classList.toggle('dense',dense)
    const gap=dense?6:compact?10:14
    const visible=points.filter(p=>{
      const x=p.x*scale+tx, y=p.y*scale+ty
      p.btn.hidden=!p.hits||x<0||x>width||y<0||y>height
      if(!p.btn.hidden)occupied.push([x-gap,y-gap,x+gap,y+gap])
      return !p.btn.hidden
    })
    // Fit labels around the true locations. A free slot can start beside
    // a dot, another label, a control or the edge of the map.
    const labels=visible.map(p=>{
      const row=p.btn.querySelector('span')
      return {...p,row,x:p.x*scale+tx,y:p.y*scale+ty,w:row.offsetWidth,h:row.offsetHeight}
    })
    // At world scale fan crowded labels outwards in geographic order.
    // These are preferences only. A nearby free spot takes precedence.
    const directions={
      seattle:[-1,-.5],kent:[-1,1],missoula:[-1,2],ward:[-.8,-2],mchenry:[.7,-1.3],
      marquette:[1,0],manhattan:[.8,1],norman:[-.6,2],
      waterford:[.2,-2.8],burlington:[1,-1.4],evesham:[1,0],gloucester:[1,1.2],
      harford:[.45,2.6],baltimore:[1,3.8],salemNC:[.6,2.4],
      wayne:[-.6,-2.6],milton:[-.3,-1.2],cincinnati:[-.2,1.2],hope:[-1,0],
      bartholomew:[-.7,2.5],westSalem:[-1,-1.4],prairie:[-.7,-2],sf:[-1,0],smith:[-1,1],
      alsace:[1,.7],gueterberg:[1,-.8],lake:[-.5,-1],fayetteville:[-.4,1]
    }
    const order=Object.keys(directions)
    if(dense)labels.sort((a,b)=>order.indexOf(a.place)-order.indexOf(b.place))
    for(const {btn,row,x,y,w,h,place} of labels){
      const left=place==='ward'||place==='smith'||(x>width/2 && place!=='mchenry')
      const [sx,sy]=dense&&directions[place]||[left?-1:1,0]
      const targetX=x-w/2+sx*(w/2+gap),targetY=y-h/2+sy*(h/2+gap)
      const xs=[targetX,x-w-gap,x+gap,x-w/2,5,width-w-5]
      const ys=[targetY,y-h/2,y-h-gap,y+gap,5,height-h-5]
      for(const [l,t,r,b] of occupied) {
        xs.push(l-w,r)
        ys.push(t-h,b)
      }
      let best
      for(const l of xs){
        const r=l+w
        if(l<4 || r>width-4)continue
        const obstacles=occupied.filter(box=>l<box[2]&&r>box[0])
        for(const t of ys){
          const b=t+h
          if(t<4 || b>height-4)continue
          const dx=limit(x,l,r)-x,dy=limit(y,t,b)-y
          const distance=Math.hypot(dx,dy)
          const cost=distance+(dense?1.5:.24)*Math.hypot(t-targetY,l-targetX)
          if(best && cost>=best.cost)continue
          let hits=0
          for(const box of obstacles)if(t<box[3]&&b>box[1])hits++
          const score=cost+hits*1000
          if(!best||score<best.cost)best={l,t,r,b,dx,dy,distance,cost:score}
        }
      }
      // A collapsing pane may briefly be narrower than the label.
      if(!best)continue
      const {l,t,r,b,dx,dy,distance}=best
      btn.style.left=x+'px'
      btn.style.top=y+'px'
      row.style.left=l-x+'px'
      row.style.top=t+h/2-y+'px'
      btn.style.setProperty('--leader',distance+'px')
      btn.style.setProperty('--rotate',Math.atan2(dy,dx)+'rad')
      const pad=crowded?3:dense?4:5
      occupied.push([l-pad,t-pad,r+pad,b+pad])
    }
    for(const el of names.children) {
      const x=el.dataset.x*scale+tx, y=el.dataset.y*scale+ty
      const pad=el.textContent.length*4+3
      const busy=occupied.some(([l,t,r,b])=>x+pad>l&&x-pad<r&&y+7>t&&y-7<b)
      el.hidden=busy||x<pad||x>width-pad||y<15||y>height-18||scale<+el.dataset.min
      if(!el.hidden) {
        el.style.left=x+'px'
        el.style.top=y+'px'
        occupied.push([x-pad,y-18,x+pad,y+18])
      }
    }
    const world=scale===minimum
    const current=world||new Set(visible.map(p=>p.region)).size>1?'world':visible[0]?.region
    for(const button of shortcuts.children)button.setAttribute('aria-pressed',button.dataset.region===current)
    root.querySelector('[data-action=out]').disabled=world
    root.querySelector('[data-action=in]').disabled=scale===maximum
    onOverview(world)
  }
  function paint(rows,row,world,view) {
    const changed=row.region!==active?.region
    active=row
    for(const p of points) {
      const hits=rows.filter(item=>item.place===p.place)
      p.hits=hits.length
      p.btn.setAttribute('aria-pressed',hits.includes(active))
      p.btn.setAttribute('aria-label',p.label+', '+hits.length+(hits.length===1?' record':' records'))
      p.btn.querySelector('b').textContent=hits.length>1?hits.length:''
    }
    const spot=points.find(p=>p.place===active.place)
    const outside=Math.abs(spot.x-cx)*scale>width/2-25 || Math.abs(spot.y-cy)*scale>height/2-48
    if(view==='fit' || (view!=='stay' && (changed || (!world&&outside)))) fit(world)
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
  paperGestures(map,pan,zoom,()=>scale)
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
