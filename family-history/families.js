// All tree, search, timeline and viewer links resolve to these same people.
const people = branch => branch.line ? [...branch.line,branch.sibling] : [
  ...Object.entries(branch.recent || {}).map(([id,values]) => [id,...values]),
  ...branch.rows.flatMap(row => row.pair || row.siblings),
  ...(branch.separate || []),
  ...(branch===branches.huston?Object.entries(earlier).map(([id,fields])=>[id,...fields]):[])
]
const directoryEntries = Object.entries(branches).flatMap(([family,branch]) =>
  people(branch).map(([id,name,label,bio,detail,story]) => ({
    id, family, name, label, bio,
    // Keep the original URLs while filtering people by the relevant branch.
    side: ['dorinda','carl-k','terry','deborah','delila','delight','robert','georgeMack','selina','jeff','casey'].includes(id)?'kriedeman':id==='caitlin'?'gowdy':family,
    han:branch.line ? detail : '', record:branch.line ? '' : detail, story,
    href:'#tree/'+family+'/'+id
  })))
const personById = new Map(directoryEntries.map(person=>[person.id,person]))
const person = id => personById.get(id)
const pathTo = id => person(id).href

// The steps run from a child to a parent. Only documented or family-reported
// relationships get a solid connector. Possible matches have a labeled gap.
const parents = {
  scott:['ron','dorinda'], ron:['dan','harriette'], dorinda:['carl-k','terry'],
  'terry-huston':['dan','harriette'], randy:['dan','harriette'], dale:['dan','harriette'],
  deborah:['carl-k','terry'],delila:['carl-k','terry'],delight:['carl-k','terry'],
  ...Object.fromEntries(Object.entries(cousinParents).map(([child,parent])=>[child,[parent]])),
  robert:['barbara','georgeMack'],jim:['greig','cathy'],cathy:['lutes'],
  dan:['dewey','velma'], 'carl-k':['fredrick','barbara'],
  caitlin:['pete','adelina'], pete:['greig','cathy'], adelina:['mingtan','wei'],
  greig:['james-g','mary-g']
}
const ancestry = new Map()
function trace(id, chain = []) {
  const line = [...chain,id]
  ancestry.set(id,line)
  parents[id]?.forEach(parent=>trace(parent,line))
}
trace('scott')
trace('caitlin')
const paths = {
  scott: {label:'Scott’s family', anchor:'scott', keys:Object.keys(generations)},
  dan: {label:'Huston · Dan’s parents',anchor:'scott',keys:['dewey','velma']},
  north: {label:'Kriedeman · Carl’s parents', anchor:'scott',keys:['fredrick','barbara','fred','arthur','edward','charles','minnie']},
  caitlin: {label:'Caitlin’s family',anchor:'caitlin',keys:['caitlin','pete','adelina','greig','cathy','mingtan','wei','jim','lutes']},
  greig: {label:'Gowdy · Greig’s parents',anchor:'caitlin',keys:['james-g','mary-g']},
  gowdy: {label:'Gowdy · Earlier generations',anchor:'caitlin',keys:branches.gowdy.rows.flatMap(row=>row.pair.map(([id])=>id))},
  lineage: {label:'Hsu · The older line',anchor:'caitlin',keys:[...hsuLine.slice(4).map(([id])=>id),'yongqi']},
  smith: {label:'Huston · Smith Center',keys:[...branches.huston.rows.flatMap(row=>(row.pair||row.siblings).map(([id])=>id)),...Object.keys(earlier)]},
  neighbor: {label:'Kriedeman · Neighbors',keys:['older-fred','martha']},
  otwell: {label:'Otwell · Fayetteville',keys:['harry']},
  harrison: {label:'Harrison · Prairie Ronde',keys:['bazel','martha-s','almira','john-crose']}
}
const chartOf = id => Object.keys(paths).find(key=>paths[key].keys.includes(id))
const start = {huston:'scott',kriedeman:'fredrick',gowdy:'pete',hsu:'adelina',otwell:'harry',harrison:'bazel'}
const relations = {
  scott:'Scott’s family',ron:'Scott’s father',dorinda:'Scott’s mother',dan:'Scott’s paternal grandfather',
  'terry-huston':'Scott’s paternal uncle',
  harriette:'Scott’s paternal grandmother','carl-k':'Scott’s maternal grandfather',terry:'Scott’s maternal grandmother',
  velma:'Scott’s great-grandmother',dewey:'Scott’s great-grandfather',fredrick:'Scott’s great-grandfather',
  barbara:'Scott’s great-grandmother', caitlin:'Caitlin’s family', 'james-g':'Caitlin’s great-grandfather',
  'mary-g':'Caitlin’s great-grandmother',greig:'Caitlin’s paternal grandfather',cathy:'Caitlin’s paternal grandmother',
  mingtan:'Caitlin’s maternal grandfather',wei:'Caitlin’s maternal grandmother',
  charles:'Possible great-great-grandfather of Scott', fred:'Likely Scott’s great-grandfather',
  edward:'Fred C.’s younger brother',arthur:'Fred C.’s older brother',minnie:'Charles’s wife',
  allen:'Possibly Greig’s father',guangqin:'Possibly Caitlin’s great-grandfather'
}
const relation = id => relations[id] || person(id).label
// Birth years come from the family archive. A recorded age or event keeps its own label.
const years = {
  ...earlierYears,
  dewey:'1898–1929', velma:'1903–1995', greig:'Born 1938',
  ...Object.fromEntries(Object.entries(tahoma).map(([id,entry])=>[id,lifeDates(entry,true)])),
  fredrick:'1903–1936', barbara:'1911–2004', charles:'1867–1920', minnie:'1870–1918',
  'older-fred':'1875–1926', martha:'Died 1926', john:'Born 1789',
  margie:'Born 1887', paul:'Born 1891', herbert:'Born 1893', 'young-howard':'Born 1894'
}
const dateFor = p=>namesOnly.has(p.id)?'':years[p.id] || (/^(Born|Died|Married|Age |Line |Generation )/.test(p.label) ? p.label : '')
const concerns = {
  north:'Fred C. on the census card is probably the adult Fredrick. We still need a record naming Fredrick’s parents.',
  gowdy:'The 1919 book ends with James Allen. His identification as Greig’s father is still open.',
  lineage:'The family account ends with Xu Guangqin. It does not establish whether either of Adelina’s parents was his child.',
  smith:branches.huston.note,otwell:branches.otwell.context.replace('Research lead · ',''),
  harrison:branches.harrison.context.replace('Research lead · ',''),
  neighbor:'The older Fred lived next door to Charles. The census gives no relationship between their families.'
}
const birthNotice = ['Greig’s birth announcement · 1938, p. 344','https://wiki.kkg.org/images/3/36/THE_KEY_VOL_55_NO_3_OCT_1938.pdf#page=96']
const citations = {
  ...grandparentsSources,
  charles:['Charles F. Kredrman · North Dakota death index','https://statemuseum.nd.gov/deaths/details?UNIQUE%20ID=8046e4fdfd2e11f19bbb00224843a3b6'],
  minnie:['Minnie Kredeman · North Dakota death index','https://statemuseum.nd.gov/deaths/details?UNIQUE%20ID=80205b0efd2e11f19bbb00224843a3b6'],
  greig:birthNotice,'mary-g':birthNotice,'james-g':birthNotice,
  fredrick:['Fredrick Kreidman · North Dakota death index','https://statemuseum.nd.gov/deaths/details?UNIQUE%20ID=81095b1cfd2e11f19bbb00224843a3b6'],
  barbara:['Marriage index · Listed as Backmeier','https://statemuseum.nd.gov/marriages/details?UNIQUE%20ID=8571a3fdfd2f11f19bbb00224843a3b6']
}
const familyFor = id => recordFamilies[stories[id].cover].branch
const storyFor = id => Object.keys(stories).find(key=>stories[key].images.includes(id))
const subject = id => {
  const s = stories[id]
  const f = recordFamilies[s.cover]
  return s.person || f.focus || Object.keys(f.members||{})[0] || start[f.branch]
}
const ownerOf = id => {
  const f = recordFamilies[id]
  return f.focus || Object.keys(f.members||{})[0] || start[f.branch]
}
const han = p => p.han ? ` <span lang="zh">${p.han}</span>` : ''
const full = p => p.name + han(p)
function initials(p) {
  const parts = p.name.split(' ')
  return parts[0][0]+(parts.length>1 ? parts.at(-1)[0] : '')
}
function portrait(p) {
  const image = {dewey:'dewey',bazel:'bazel'}[p.id]
  return `<span class="monogram family-${p.side}" aria-hidden="true">${image ? crop(image) : p.han?.[0] || initials(p)}</span>`
}
function shortName(id) {
  const nicknames={dewey:'Dewey', mingtan:'Mingtan', terry:'Terry'}
  return nicknames[id] || person(id).name.split(' ')[0]
}
function routeLine(id) {
  const relative=cousinParents[id]||id
  const viaRon=['terry-huston','randy','dale'].includes(relative)
  const viaDorinda=['deborah','delila','delight'].includes(relative)
  const line = viaRon||viaDorinda ? ['scott',viaRon?'ron':'dorinda',relative,...(relative===id?[]:[id])]
    : id==='jim'?['caitlin','pete','jim']:id==='robert'?['scott','dorinda','carl-k','robert']:ancestry.get(id)
  if (!line || line.length<2) return ''
  return `<div class="trail" aria-label="Family path">${line.map(key=>
    `<a href="${pathTo(key)}" aria-label="${person(key).name}">${shortName(key)}</a>`).join(icon('next'))}</div>`
}
function relationshipTrail(id) {
  const trail=routeLine(id)
  return trail?`<div class="kinship">${relation(id)}${trail}</div>`:''
}
function via(id, label, note='') {
  return `<a class="via" href="${pathTo(id)}"><span>${label}${note?`<small>${note}</small>`:''}</span>${icon('right')}</a>`
}
function familyLinks(id) {
  const family=(parents[id]||[]).map(key=>[key,'Parent'])
  for(const [key,pair] of Object.entries(parents)) {
    if(pair.includes(id))family.push([key,'Child'])
    if(key!==id && pair.some(parent=>parents[id]?.includes(parent))) {
      const half=[id,key].includes('robert')
      family.push([key,half?'Half-sibling':'Sibling'])
    }
  }
  const household=branches.huston.rows.find(row=>row.siblings).siblings
  for(const [child] of household){
    if(id==='howard') family.push([child,'Child in the 1900 census'])
    if(id===child) family.push(['howard','Father in the 1900 census'])
  }
  const evidence={recorded:'Recorded',reported:'Family account',possible:'Possible'}
  for(const [child,links] of Object.entries(earlierParents)){
    for(const [parent,kind] of links) {
      if(child===id)family.push([parent,evidence[kind]+' parent'])
      if(parent===id)family.push([child,evidence[kind]+' child'])
    }
  }
  for(const [child,pair] of Object.entries(openLinks)){
    if(id===child)for(const key of pair)family.push([key,'Possible parent'])
    if(pair.includes(id))family.push([child,'Possible child'])
  }
  if(!family.length)return ''
  return '<section class="relations"><h3>Family connections</h3>'+family.map(([key,label])=>
    via(key,person(key).name,label)).join('')+'</section>'
}
function nextBranch(id) {
  switch(id) {
    case 'scott': return via('dewey','Dan’s parents','Dewey Huston and Velma Good')+via('fredrick','Carl’s parents','Fredrick Kriedeman and Barbara Bachmeier')
    case 'dewey':return via('howard','Earlier Hustons in Smith Center','Research lead · Connection unconfirmed')
    case 'dan': return via('dewey','Dan’s parents','Dewey Huston and Velma Good')
    case 'dorinda': case 'carl-k': return via('fredrick','Carl’s parents','Fredrick Kriedeman and Barbara Bachmeier')
    case 'caitlin': return via('james-g','Greig’s parents','James Gowdy and Mary Greig')+via('guangqin','The earlier Hsu line','Possible connection to Xu Guangqin')
    case 'pete': case 'greig': return via('james-g','Greig’s parents','James Gowdy and Mary Greig')
    case 'adelina': case 'wei': case 'mingtan': return via('guangqin','The earlier Hsu line','Connection unconfirmed')
    case 'harriette':return via('harry','Harry Otwell','Shared surname · Connection unconfirmed')
    case 'harry':return via('harriette','Harriette in Scott’s family','Connection unconfirmed')
    case 'mary-g':return via('almira','The Harrison and Crose families','Connection unconfirmed')
    case 'almira': case 'john-crose':return via('mary-g','Mary Greig in Caitlin’s family','Connection unconfirmed')
    case 'howard': case 'sarah':return via('dewey','Dewey in Manhattan','Connection unconfirmed')
    case 'fred':return via('fredrick','Fredrick in 1930','Possible match')+via('older-fred','The other Fred in 1910','Neighboring household')
    case 'older-fred':return via('fred','The younger Fred','Neighboring household')
    case 'james-g': return via('allen','James Allen in 1919','Possible match')
    case 'allen': return via('james-g','James in 1938','Possible match')
    case 'yongtu':return via('yongqi','Xu Yongtu’s brother','Xu Yongqi · 徐永祺')
    default:return ''
  }
}
// Outside archives keep the full images. These links count towards the same totals as local scans.
const portraitsAtSource = {
  dan:[['Senior portrait · 1951, middle row, fifth from left','https://archive.org/details/royalpurple1951unse/page/n82/mode/1up']],
  harriette:[['Upper right · 1950 yearbook, p. 88','https://archive.org/details/royalpurple1950unse/page/n91/mode/1up']],
  velma:[['Extension Club · 1950, second photograph, back row, fifth from left','https://archive.org/details/royalpurple1950unse/page/n177/mode/1up']],
  'mary-g':[['Duke portrait · 1933, third row, second from left','https://archive.org/download/chanticleerseria1933duke/chanticleerseria1933duke.pdf#page=133']]
}
const mediaLabels = {picture:'Photos',document:'Documents',book:'Stories'}
function mediaFor(p) {
  const files = {picture:[],document:[],book:[]}
  if(namesOnly.has(p.id))return []
  const reading = new Set()
  for (const [id,r] of Object.entries(records)) {
    const f = recordFamilies[id]
    if (!f.members?.[p.id] && f.focus!==p.id && p.record!==id) continue
    const category = r.type==='Pictures'?'picture':'document'
    files[category].push({id})
    const story = storyFor(id)
    if (story) reading.add(story)
  }
  const source=citations[p.id]
  if(source) files[source===collegeGroup?'picture':'document'].push({source})
  for(const key of studySources[p.id]||[])files.document.push({source:historicLinks[key]})
  const burial=tahoma[p.id]
  if(burial) files.document.push({source:['Tahoma National Cemetery · '+burial.plot,vaMap(burial)]})
  for(const source of portraitsAtSource[p.id]||[]) files.picture.push({source})
  if(p.id==='harriette') files.document.push({source:['1950 census · Manhattan, sheet 29, line 9','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Kansas/43290879-Kansas-048098/43290879-Kansas-048098-0030.jpg']})
  if(p.story) reading.add(p.story)
  files.book=Array.from(reading, id=>({id}))
  return Object.entries(files).filter(([,items])=>items.length)
}
function profile(p) {
  const id=p.id
  const caution = !namesOnly.has(id) && !ancestry.has(id) && concerns[chartOf(id)]
  const date = !namesOnly.has(id) && tahoma[id]?lifeDates(tahoma[id]):dateFor(p)
  const context = {neighbor:'Neighboring household',harrison:'Harrison research',smith:'Smith Center household',gowdy:'Gowdy family history',lineage:'Hsu family history'}
  const role = date===relation(id) ? context[chartOf(id)]||relation(id) : relation(id)
  const material=mediaFor(p).sort(([a],[b])=>Number(b==='book')-Number(a==='book')).map(([type,items])=>`<section tabindex="-1" data-media="${type}"><h3>${icon(type)}${mediaLabels[type]} <span>${items.length}</span></h3>
    ${items.map(item=>{
      if(item.source) return external(...item.source)
      if(type==='book') return `<a href="#story/${item.id}" class="read">${stories[item.id].title}${icon('next')}</a>`
      return evidenceLink(item.id)
    }).join('')}</section>`)
  return `<aside class="profile" aria-label="Selected person" tabindex="-1">
    <button type="button" class="close" data-action="close" aria-label="Close profile">${icon('close')}</button>
    <div class="identity">${portrait(p)}<div><div class="meta">${role}</div>
      <h2>${full(p)}</h2>${date && date!==role?`<small>${date}</small>`:''}</div></div>
    ${routeLine(id)}
    <p>${p.bio}</p>
    ${caution?`<p class="research">${caution}</p>`:''}
    ${material.join('')}
    ${namesOnly.has(id)?'':placeTrail(id)}
    ${familyLinks(id)}
    ${namesOnly.has(id)?'':nextBranch(id)}
    <button class="to-chart" data-action="close" type="button">${icon('tree')}Back to tree</button>
  </aside>`
}
