// All tree, search, timeline and viewer links resolve to these same people.
const people = branch => branch.line ? [...branch.line,branch.sibling] : [
  ...Object.entries(branch.recent || {}).map(([id,values]) => [id,...values]),
  ...branch.rows.flatMap(row => row.pair || row.siblings),
  ...(branch.separate || [])
]
const directoryEntries = Object.entries(branches).flatMap(([family,branch]) =>
  people(branch).map(([id,name,label,bio,detail,story]) => ({
    id, family, name, label, bio,
    // Keep the original URLs while filtering people by the relevant branch.
    side: ['dorinda','carl-k','terry'].includes(id)?'kriedeman':id==='caitlin'?'gowdy':family,
    han:branch.line ? detail : '', record:branch.line ? '' : detail, story,
    href:'#tree/'+family+'/'+id
  })))
const personById = new Map(directoryEntries.map(person=>[person.id,person]))
const person = id => personById.get(id)
const pathTo = id => person(id).href

// The steps run from a child to a parent. Only documented or family-reported
// relationships get a solid connector. Possible matches stay in separate charts.
const parents = {
  scott:['ron','dorinda'], ron:['dan','harriette'], dorinda:['carl-k','terry'],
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
  scott: {label:'Scott’s family', anchor:'scott', keys:['scott','ron','dorinda','dan','harriette','carl-k','terry']},
  dan: {label:'Huston · Dan’s parents',anchor:'scott',keys:['dewey','velma']},
  north: {label:'Kriedeman · Carl’s parents', anchor:'scott',keys:['fredrick','barbara','fred','arthur','edward','charles','minnie']},
  caitlin: {label:'Caitlin’s family',anchor:'caitlin',keys:['caitlin','pete','adelina','greig','cathy','mingtan','wei']},
  greig: {label:'Gowdy · Greig’s parents',anchor:'caitlin',keys:['james-g','mary-g']},
  gowdy: {label:'Gowdy · Earlier generations',anchor:'caitlin',keys:branches.gowdy.rows.flatMap(row=>row.pair.map(([id])=>id))},
  lineage: {label:'Hsu · The older line',anchor:'caitlin',keys:[...hsuLine.slice(4).map(([id])=>id),'yongqi']},
  smith: {label:'Huston · Smith Center',keys:branches.huston.rows.flatMap(row=>(row.pair||row.siblings).map(([id])=>id))},
  neighbor: {label:'Kriedeman · Neighbors',keys:['older-fred','martha']},
  otwell: {label:'Otwell · Fayetteville',keys:['harry']},
  harrison: {label:'Harrison · Prairie Ronde',keys:['bazel','martha-s','almira','john-crose']}
}
const chartOf = id => Object.keys(paths).find(key=>paths[key].keys.includes(id))
const start = {huston:'scott',kriedeman:'fredrick',gowdy:'pete',hsu:'adelina',otwell:'harry',harrison:'bazel'}
const relations = {
  scott:'Scott’s family',ron:'Scott’s father',dorinda:'Scott’s mother',dan:'Scott’s paternal grandfather',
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
const years = {dewey:'1898–1929',velma:'1903–1995',greig:'Born 1938',terry:'1933–2024',fredrick:'1903–1936'}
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
  ...grandparentsSources,greig:birthNotice,'mary-g':birthNotice,'james-g':birthNotice,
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
  const line = ancestry.get(id)
  if (!line || line.length<2) return ''
  return `<div class="trail" aria-label="Family path">${line.map(key=>
    `<a href="${pathTo(key)}" aria-label="${person(key).name}">${shortName(key)}</a>`).join(icon('next'))}</div>`
}
function via(id, label, note='') {
  return `<a class="via" href="${pathTo(id)}"><span>${label}${note?`<small>${note}</small>`:''}</span>${icon('right')}</a>`
}
function nextBranch(id) {
  switch(id) {
    case 'scott': return via('dewey','Dan’s parents','Dewey Huston and Velma Good')+via('fredrick','Carl’s parents','Fredrick Kriedeman and Barbara Bachmeier')
    case 'ron': case 'dan': return via('dewey','Dan’s parents','Dewey Huston and Velma Good')
    case 'dorinda': case 'carl-k': return via('fredrick','Carl’s parents','Fredrick Kriedeman and Barbara Bachmeier')
    case 'caitlin': return via('james-g','Greig’s parents','James Gowdy and Mary Greig')+via('guangqin','The earlier Hsu line','Possible connection to Xu Guangqin')
    case 'pete': case 'greig': return via('james-g','Greig’s parents','James Gowdy and Mary Greig')
    case 'adelina': case 'wei': case 'mingtan': return via('guangqin','The earlier Hsu line','Connection unconfirmed')
    case 'james-g': return via('allen','James Allen in 1919','Possible match')
    case 'allen': return via('james-g','James in 1938','Possible match')
    case 'yongtu':return via('yongqi','Xu Yongtu’s brother','Xu Yongqi · 徐永祺')
    default:return ''
  }
}
function profile(p) {
  const id=p.id
  const related = Object.keys(records).filter(r=> recordFamilies[r].members?.[id] || recordFamilies[r].focus===id || p.record===r)
  const reading = [...new Set(related.map(storyFor).filter(Boolean))]
  const source = citations[id]
  const chart = chartOf(id)
  const caution = !ancestry.has(id) && concerns[chart]
  return `<aside class="profile" aria-label="Selected person" aria-live="polite" tabindex="-1">
    <div class="identity">${portrait(p)}<div><div class="meta">${relation(id)}</div>
      <h2>${full(p)}</h2>${years[id] ? `<small>${years[id]}</small>`:''}</div></div>
    ${routeLine(id)}
    <p>${p.bio}</p>
    ${caution?`<p class="research">${caution}</p>`:''}
    ${nextBranch(id)}
    ${source?external(...source):''}
    ${reading.map(k=>`<a href="#story/${k}" class="read">${icon('book')}${stories[k].title}${icon('next')}</a>`).join('')}
    ${related.length?`<h3>Related records</h3>${related.map(evidenceLink).join('')}`:''}
    <button class="to-chart" type="button">${icon('tree')}Back to tree</button>
  </aside>`
}
function recentChart(root,node) {
  const left=root==='scott'?['dewey','Huston ancestors']:['james-g','Gowdy ancestors']
  const right=root==='scott'?['fredrick','Kriedeman ancestors']:['guangqin','Earlier Hsu line']
  return `<div class="pedigree">
    ${parents[root].map((id,i)=>{
      const [link,label]=i?right:left
      return `<div class="family-side"><a class="earlier" href="${pathTo(link)}">${icon('back')}${label}</a>
        <div class="elders">${parents[id].map((grand,n)=>node(grand,n?'Grandmother':'Grandfather')).join('')}</div>
        ${node(id,i?'Mother':'Father')}
      </div>`
    }).join('')}
    <div class="origin">${node(root,'Starting person')}</div>
  </div>`
}
function chartBody(chart, selected) {
  function node(id,label) {
    const p=person(id)
    return `<a class="node" href="${p.href}" ${id===selected?'aria-current="true"':''}>
      ${portrait(p)}<span>${full(p)}<small>${label || p.label}</small>${id===selected?'<span class="detail-hint">View profile</span>':''}</span></a>`
  }
  const row=(ids,caption='')=>`<div class="tier">${caption?`<small>${caption}</small>`:''}<div class="pair">${ids.map(id=>node(id)).join('<b>&amp;</b>')}</div></div>`
  const sourceRow=({pair,siblings,label})=>pair?row(pair.map(a=>a[0])):
    `<div class="tier"><small>${label||'Children listed in the census'}</small><div class="siblings">${siblings.map(([id])=>node(id)).join('')}</div></div>`
  const gap=(id,text)=>`<div class="gap">${via(id,text,'Connection unconfirmed')}</div>`
  switch(chart) {
    case 'scott': case 'caitlin':return recentChart(chart,node)
    case 'dan':case 'greig':{
      const [parent,root]=chart==='dan'?['ron','scott']:['pete','caitlin']
      return row(parents[chart])+row([chart])+row([parent])+row([root])+
        (chart==='dan'?gap('howard','The Smith Center household, 1900'):gap('allen','James Allen in the Gowdy family book'))
    }
    case 'north':return branches.kriedeman.rows.slice(0,2).map(sourceRow).join('')+
      `<div class="match">Fred C. and Fredrick may be the same person</div>`+row(['fredrick','barbara'])+row(['carl-k'])+
      via('dorinda','Back to Scott’s family')+via('older-fred','The other Fred in 1910','Neighboring household')
    case 'lineage':return via('adelina','Caitlin’s family','The connection to this line is uncertain')+
      `<div class="lineage">${hsuLine.slice(4).map(([id])=>{
        if(id==='yongtu') return `<div class="brothers">${node(id)}${node('yongqi','Brother of Xu Yongtu')}</div>`
        return (id==='zhenhai'?'<small>Qingjie was Zhenhai’s adopted heir</small>':'')+node(id)
      }).join('')}</div>`
    case 'neighbor':return row(['older-fred','martha'])+via('fred','Compare the younger Fred','Charles’s household')
    case 'smith':return branches.huston.rows.map(sourceRow).join('')+gap('dewey','Dewey Huston in Manhattan')
    case 'gowdy':return branches.gowdy.rows.map(sourceRow).join('')+gap('james-g','Greig’s father in the birth announcement')
    case 'harrison':return branches.harrison.rows.map(sourceRow).join('')+via('mary-g','Why the Greig branch matters','Mary’s possible connection through the Crose family')
    case 'otwell':return row(['harry'])+gap('harriette','Harriette Otwell in Scott’s family')
  }
}
function tree(family, selected) {
  // Preserve both links from the original tree, where identifiers were local to each branch.
  if (family==='harrison' && selected==='martha') selected='martha-s'
  const p = selected && person(selected)?.family===family ? person(selected) : person(Object.hasOwn(start,family) ? start[family] : 'scott')
  const chart=chartOf(p.id)
  const group=paths[chart].anchor
  const targets = [['scott','Scott’s family','scott'],['caitlin','Caitlin’s family','caitlin'],['harry','Research leads',undefined]]
  const choices=Object.values(paths).filter(o=>o.anchor===group)
  const note= chart==='north'?branches.kriedeman.note: chart==='harrison'?branches.harrison.note:''
  return `<div class="wrap page tree-page">
    <div class="page-top"><h1>Family tree</h1><a class="text-link" href="#people">${icon('user')}All people ${icon('right')}</a></div>
    <div class="tree-tabs">${targets.map(([id,title,side])=>`<a href="${pathTo(id)}" ${group===side?'aria-current="page"':''}>${title}</a>`).join('')}</div>
    <div class="tree">
      <div class="tree-left"><div class="chart-top">
        <label class="select"><select aria-label="Choose a branch" data-nav>
          ${choices.map(choice=>`<option value="${pathTo(choice.keys[0])}" ${paths[chart]===choice?'selected':''}>${['scott','caitlin'].includes(choice.keys[0])?'Parents & grandparents':choice.label}</option>`).join('')}
        </select>${icon('down')}</label>
        <button data-find>${icon('search')}Find a person</button>
      </div>
      ${concerns[chart]?`<p class="caution">${concerns[chart]}</p>`:''}
      <section class="chart" aria-label="${paths[chart].label}">${chartBody(chart,p.id)}</section>
      ${note?`<p class="context">${note}</p>`:''}
      <div class="other-views">${choices.filter(c=>c!==paths[chart]).map(c=>via(c.keys[0],c.label)).join('')}</div>
      </div>
      ${profile(p)}
    </div>
  </div>`
}
