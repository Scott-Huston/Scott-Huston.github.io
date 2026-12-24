const main = document.querySelector('main')
const viewer = document.querySelector('#viewer')
const finder = document.querySelector('#finder')
const query = document.querySelector('#query')
const results = document.querySelector('#results')
const icons = {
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
const people = branch => branch.line || [
  ...entries(branch.recent || {}).map(([id,values]) => [id,...values]),
  ...branch.rows.flatMap(row => row.pair || row.siblings),
  ...(branch.separate || [])
]
const familyMember = (branch,key) => people(branches[branch]).find(([id]) => id === key)
const memberPlace = (b, key) => b.separatePlace && b.separate.some(([id]) => id === key) ? b.separatePlace : b.place
const memberPath = (branch, key) => `#tree/${branch}${key ? '/' + key : ''}`
const recordMembers = ({branch,members = {}}) => entries(members).map(([key, role]) =>
  ({key, name:familyMember(branch,key)[1], role, href:memberPath(branch,key)}))
const small = ['line','farm','guards','kick','theater','club','marquette','bazel','crose','smith','fred']
const imagePath = (id, preview = false) => `images/${id}${preview && small.includes(id) ? '-small' : ''}.webp`
function crop(id, lazy = true) {
  return `<span class="crop pic-${id}"><img src="${imagePath(id, true)}" alt="" ${lazy ? 'loading="lazy"' : ''}></span>`
}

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
      <div class="meta">${r.year}<i></i>${r.type}</div><h3>${r.title}</h3></a>`
  }).join('')}</div>`
}
function heading(title, path, label) {
  return `<div class="section-title"><h2>${title}</h2><span></span><a class="text-link" href="#${path}">${label}</a></div>`
}

function home() {
  return `<section class="hero">
    <div class="wrap spread">
      <div class="welcome">
        <h1>The Huston<br>Family <em>Archive</em></h1>
        <p>Explore generations of family history through photographs, original records, and the stories behind them.</p>
        <div class="actions">
          <a href="#tree" class="button">${icon('tree')}Explore family tree</a>
          <a href="#records" class="button outline">${icon('archive')}Browse records</a>
        </div>
      </div>
      <div class="collage" role="group" aria-label="Selected records">
        <a href="#record/howard" class="paper index" aria-label="View Howard Huston’s census card" aria-haspopup="dialog">${crop('howard', false)}</a>
        <a href="#record/house" class="paper print" aria-label="View the Old Gowdy Homestead" aria-haspopup="dialog">${crop('house', false)}</a>
        <a href="#record/dewey" class="paper portrait" aria-label="View Dewey Huston’s 1927 portrait" aria-haspopup="dialog">${crop('dewey', false)}<span>Dewey Huston</span></a>
        <img class="sprig" src="sprig.svg" alt="">
      </div>
    </div>
  </section>
  <div class="wrap">
    <section class="shelf">${heading('Featured stories','stories','View all stories') }
      ${storyCards(['velma','kick','almira'])}</section>
    <section class="shelf">${heading('From the records','records','View all records')}
      ${recordCards(['house','kick','invention','charles'])}</section>
  </div>`
}

function shelf(kind, selected) {
  const isStory = kind === 'stories'
  const list = isStory ? stories : records
  const category = x => isStory ? x.place.split(', ')[1] : x.type
  const groups = [...new Set(Object.values(list).map(category))].sort()
  const active = groups.find(group => slug(group) === selected)
  const ids = Object.keys(list).filter(id => !active || category(list[id]) === active)
  return `<div class="wrap page"><h1>${isStory ? 'Family stories' : 'Historical records'}</h1>
    <div class="filters" aria-label="Filter by ${isStory ? 'state' : 'type'}">${['All', ...groups].map(group => {
      const isAll = group === 'All'
      return `<a href="#${kind}${isAll ? '' : '/' + slug(group)}" ${(isAll ? !active : active === group) ? 'aria-current="true"' : ''}>${group}</a>`
    }).join('')}</div>
    ${isStory ? storyCards(ids) : recordCards(ids)}
    </div>`
}
const slug = name => name.toLowerCase().replaceAll(' ', '-')

function story(id) {
  const s = stories[id]
  const {branch, focus} = recordFamilies[s.cover]
  return `<article class="wrap page">
    <div class="narrow">
      <a href="#stories" class="back">${icon('back')}All stories</a>
      <div class="meta">${s.years}<i></i>${s.place}</div>
      <h1>${s.title}</h1>
      <p class="lead">${s.intro}</p>
      <figure>
        <a href="#record/${s.cover}" aria-label="Enlarge ${records[s.cover].title}" aria-haspopup="dialog">${crop(s.cover,false)}${icon('zoom')}</a>
        <figcaption>${records[s.cover].note}</figcaption>
      </figure>
      <div class="prose">${s.body.map(p => `<p>${p}</p>`).join('')}</div>
      <a class="button outline" href="${memberPath(branch, s.person || focus)}">${icon('tree')}Explore the ${branches[branch].name} branch</a>
    </div>
    <section class="shelf">${heading('Story records', 'records', 'All records') }${recordCards(s.images)}</section>
    <section class="sources"><h2>Further sources</h2>
      ${s.links.map(([label,url]) => external(label,url)).join('')}
    </section>
  </article>`
}

function evidenceLink(id) {
  return `<a href="#record/${id}" class="evidence" aria-haspopup="dialog">${crop(id)}${records[id].title}${icon('zoom')}</a>`
}

function recentChart(node) {
  const person = (id, label) => node([id, generations[id][0], label])
  return `<div class="pedigree tier">
    <div class="family-side">
      <div class="elders">${person('dan','Grandfather')}${person('harriette','Grandmother')}</div>
      ${person('ron','Father')}
    </div>
    <div class="family-side">
      <div class="elders">${person('carl-k','Grandfather')}${person('terry','Grandmother')}</div>
      ${person('dorinda','Mother')}
    </div>
    <div class="origin">${person('scott','Son')}</div>
  </div>`
}

function earlierLinks(key) {
  const paternal = ['scott','ron','dan','harriette'].includes(key)
  const maternal = ['scott','dorinda','carl-k','terry'].includes(key)
  const source = grandparentsSources[key]
  return `<div class="generations">
    ${paternal ? `<a href="#tree/huston/dewey">${icon('tree')}<span>Dan’s parents<small>George Dewey and Velma Good Huston</small></span></a>` : ''}
    ${maternal ? `<a href="#tree/kriedeman/fredrick">${icon('tree')}<span>Carl’s parents<small>Fredrick Kriedeman and Barbara Bachmeier</small></span></a>` : ''}
  </div>${source ? external(...source) : ''}`
}

function historicChart(b, node) {
  const rows = b.rows.map(row => row.pair
    ? `<div class="tier${row.match ? ' match' : ''}">
        ${row.match ? `<small>${row.match}</small>` : ''}
        <div class="pair">${row.pair.map(node).join('<span aria-label="Spouses">&amp;</span>')}</div></div>`
    : `<div class="tier"><div class="siblings${row.label ? ' trio' : ''}"><small>${row.label || 'Children listed'}</small>${row.siblings.map(node).join('')}</div></div>`
  ).join('')
  if (!b.separate || b.recent) return rows
  const descendants = b === branches.kriedeman ? `<div class="descendants">
    <small>Family account · Three generations</small>
    <div>${['carl-k','dorinda','scott'].map(id =>
      `<a href="${memberPath('huston',id)}">${generations[id][0]}<small>${id === 'carl-k' ? 'Grandfather' : generations[id][1]}</small></a>`).join('')}</div>
  </div>` : ''
  return rows + descendants + `<div class="tier separate"><small>${b.separateLabel}</small>
    <div class="pair">${b.separate.map(node).join('')}</div></div>`
}

function hsuTree(b, active) {
  const [key, name, role, bio, han] = active
  const chinese = text => text ? `<span lang="zh">${text}</span>` : ''
  const gap = `<li class="gap">Missing generation · Adelina’s parent<strong>Xu Guangqin may be Caitlin’s great-grandfather</strong></li>`
  const adoption = `<li class="adoption">Qingjie was Zhenhai’s adopted heir</li>`
  const row = ([person, label, caption, details, characters]) => `
    ${person === 'guangqin' ? gap : person === 'zhenhai' ? adoption : ''}
    <li><a href="${memberPath('hsu',person)}" ${person === key ? 'aria-current="true"' : ''}>
      <span>${label} ${chinese(characters)}</span><small>${caption}</small>
      ${person === key ? `<span class="inline-detail">${details}</span>` : ''}
    </a></li>`
  const jump = (person, label) => {
    const [,title,,,characters] = familyMember('hsu',person)
    return `<a href="${memberPath('hsu',person)}">${icon('tree')}<span>${label}<small>${title} ${chinese(characters)}</small></span></a>`
  }
  return `<div class="tree hsu">
    <ol class="chart tier hsu-line" aria-label="Hsu family, from recent generations to earlier ones">
      ${b.line.map(row).join('')}
    </ol>
    <aside aria-live="polite">
      <div class="meta">Hsu family <i></i> ${role}</div>
      <h2>${name} ${chinese(han)}</h2><p>${bio}</p>
      <div class="generations">
        ${['caitlin','adelina','guangqin'].includes(key) ? '' : jump('caitlin','Back to Caitlin’s family')}
        ${key === 'guangqin' ? '' : jump('guangqin','Caitlin’s possible great-grandfather')}
        ${key === 'qingjie' ? '' : jump('qingjie','The adopted heir')}
        ${key === 'xizeng' ? '' : jump('xizeng','First generation')}
      </div>
    </aside>
  </div>
  <a class="back" href="#tree/hsu">${icon('back')}Back to Caitlin’s family</a>`
}

function tree(id, selected) {
  if (!has(branches,id)) id = 'huston'
  const b = branches[id]
  const active = people(b).find(([key]) => selected === key) || people(b)[0]
  const [key, name, role, bio, record, storyKey = b.story] = active
  const recent = b.recent && has(b.recent,key)
  const danParents = id === 'huston' && b.separate.includes(active)
  const smith = id === 'huston' && !recent && !danParents
  const context = recent ? 'Select a name to follow that branch.'
    : danParents ? 'The family identifies George Dewey and Velma as Dan’s parents. The 1929 obituary names neither son.'
    : smith ? 'Unconfirmed connection · This 1900 census household has yet to be linked to Scott’s family.'
    : b.context
  const subpages = [
    ['scott','Scott’s family',recent], ['dewey','Dan’s parents',danParents], ['howard','Smith Center, 1900',smith]
  ]
  const related = entries(recordFamilies).filter(([scan, family]) =>
    scan !== record && family.branch === id && family.members?.[key])
  const node = ([person, label, year]) => `<a href="#tree/${id}/${person}" ${key === person ? 'aria-current="true"' : ''}>${label}<small>${year}</small></a>`
  const danChart = () => `<div class="tier"><div class="pair">${b.separate.map(node).join('<span>&amp;</span>')}</div></div>
    ${['dan','ron','scott'].map(person => `<div class="tier"><div class="pair">${node([person,...generations[person]])}</div></div>`).join('')}`
  const note = recent ? 'The recent generations follow the family’s account. Earlier links are marked where the records leave questions open.'
    : danParents ? 'The Smith Center household is listed separately because its link to Dewey remains unconfirmed.' : b.note
  return `<div class="wrap page tree-page">
    <h1>Family tree</h1>
    <div class="filters branches" aria-label="Family branch">${['huston','kriedeman','gowdy','hsu','otwell','harrison'].map(slug =>
      `<a href="#tree/${slug}" ${id === slug ? 'aria-current="true"' : ''}>${branches[slug].name}</a>`).join('')}
    </div>
    ${id === 'huston' ? `<div class="subpages">${subpages.map(([target,label,current]) =>
      `<a href="#tree/huston/${target}" ${current ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</div>` : ''}
    <p class="intro">${context}</p>
    ${b.line ? hsuTree(b, active) : `<div class="tree">
      <section class="chart" aria-label="${b.name} family">
        ${recent ? recentChart(node) : danParents ? danChart() : historicChart(b,node)}
      </section>
      <aside aria-live="polite">
        <div class="meta">${recent ? key === 'scott' ? 'Family account' : role : memberPlace(b,key)}</div>
        <h2>${name}</h2><p>${bio}</p>
        ${recent ? earlierLinks(key) : `
        ${id === 'kriedeman' ? `<a class="return-family back" href="#tree/huston/carl-k">${icon('tree')}See Carl in Scott’s family</a>` : ''}
        <div class="evidence-list">${evidenceLink(record)}${related.map(([scan]) => evidenceLink(scan)).join('')}</div>
        <a href="#story/${storyKey}" class="back">${icon('book')}${stories[storyKey].title}</a>`}
      </aside>
    </div>`}
    <p class="context">${note}</p>
  </div>`
}

// Only trusted archive text goes into the templates. User input is used for matching only.
const index = [
  ...entries(branches).flatMap(([id,b]) => people(b).map(([key,name,date,bio,detail]) =>
    b.line ? ['Person', [name,detail].filter(Boolean).join(' '), `Hsu · ${date}`, `tree/${id}/${key}`, bio]
      : ['Person', name, date, `tree/${id}/${key}`, (b.recent && has(b.recent,key) ? '' : memberPlace(b,key)) + ' ' + bio])),
  ...entries(stories).map(([id,s]) => ['Story',s.title,s.place, 'story/' + id, [s.years,s.intro,...s.body].join(' ')]),
  ...entries(records).map(([id,r]) => ['Record',r.title,r.year,'record/' + id,
    [r.source,r.note,r.type,...recordMembers(recordFamilies[id]).map(p => p.name)].join(' ')])
]
function search() {
  const terms = query.value.trim().toLowerCase().split(/\s+/)
  // Prioritize the person named in the query over relatives who mention them.
  const titleMatches = ([,title]) => terms.filter(term => title.toLowerCase().includes(term)).length
  const matches = index.filter(([type,title,caption,,body]) => {
    const text = [type,title,caption,body].join(' ').toLowerCase()
    return terms.every(word => text.includes(word))
  }).sort((a,b) => titleMatches(b) - titleMatches(a))
  results.innerHTML = matches.length ? matches.map(([type,title,caption,path]) =>
    `<a href="#${path}"><div class="meta">${type}</div><strong>${title}</strong><small>${caption}</small></a>`
  ).join('') : '<p>No matches. Try a surname, state or year.</p>'
}
finder.querySelector('.close').innerHTML = icon('close')
finder.querySelector('.close').onclick = () => finder.close()
document.querySelector('#search').onclick = () => {
  query.value = ''
  search()
  finder.showModal()
  query.focus()
}
query.addEventListener('input', search)
query.addEventListener('keydown', e => {
  // Enter may be confirming a character in a Chinese input method.
  if (e.key !== 'Enter' || e.isComposing) return
  e.preventDefault()
  results.querySelector('a')?.click()
})
document.addEventListener('keydown', e => {
  if (e.key === '/' && !viewer.open && !finder.open && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    document.querySelector('#search').click()
  }
})
results.addEventListener('click', e => {
  const link = e.target.closest('a')
  if (!link) return
  finder.close()
  if (link.hash === location.hash) main.querySelector('.tier [aria-current]')?.focus()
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
  const target = memberPath(branch, family.focus || members[0]?.key)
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
    content = `<div class="member-list">${members.map(p => `<a href="${p.href}"><span>${p.name}</span><small>${p.role}</small></a>`).join('')}</div>`
  } else {
    content = `<small>${context}</small>`
  }
  return `<section class="family-panel" aria-label="${branches[branch].name} family tree">
    <a class="tree-link" href="${target}">${icon('tree')}View ${branches[branch].name} family tree</a>
    ${content}
    ${branches[branch].context?.startsWith('Research lead') ? `<small class="lead-note">${branches[branch].context}</small>` : ''}
  </section>`
}

function showRecord(id) {
  const r = records[id]
  const [storyKey, s] = entries(stories).find(([,item]) => item.images.includes(id))
  viewer.innerHTML = `<div class="bar"><h2 id="record-title">${r.title}</h2>
      <button class="close" aria-label="Close record">${icon('close')}</button></div>
    <div class="viewer-body">
      <div class="desk">
        <div class="canvas" tabindex="0" aria-label="Scan. Zoom in to pan."><img src="${imagePath(id)}" draggable="false" alt="${r.title}. ${r.note}"></div>
        <div class="tools">
          <button aria-label="Zoom out">${icon('minus')}</button>
          <button aria-label="Fit page">${icon('fit')}</button>
          <button aria-label="Zoom in">${icon('plus')}</button>
        </div>
      </div>
      <aside><div class="record-top"><div class="meta">${r.year}<i></i>${r.type}</div>
        ${external('View original',r.url)}</div>
        <p>${r.note}</p>
        ${familyPanel(id)}
        <small class="credit">${r.source}</small>
        <a href="#story/${storyKey}" class="back">${icon('book')}${s.title}</a>
      </aside>
    </div>`
  viewer.querySelector('.close').onclick = dismissRecord
  if (!viewer.open) viewer.showModal()
  const box = viewer.querySelector('.canvas')
  const scan = box.querySelector('img')
  const [less, fit, more] = viewer.querySelectorAll('.tools button')
  let level = 0
  function zoom(to, x = box.clientWidth / 2, y = box.clientHeight / 2) {
    const old = 1.65 ** level
    level = Math.min(5, Math.max(0, to))
    const factor = 1.65 ** level
    const left = (box.scrollLeft + x) * factor / old - x
    const top = (box.scrollTop + y) * factor / old - y
    scan.style.width = scan.style.height = factor * 100 + '%'
    box.scrollTo(left, top)
    less.disabled = !level
    more.disabled = level === 5
    box.classList.toggle('zoomed', !!level)
  }
  less.onclick = () => zoom(level - 1)
  more.onclick = () => zoom(level + 1)
  fit.onclick = () => zoom(0)
  zoom(0)
  let drag
  box.onpointerdown = e => {
    drag = [e.clientX, e.clientY, box.scrollLeft, box.scrollTop]
    box.setPointerCapture(e.pointerId)
  }
  box.onpointermove = e => {
    if (!drag || e.pointerType === 'touch') return
    box.scrollTo(drag[2] + drag[0] - e.clientX, drag[3] + drag[1] - e.clientY)
  }
  box.onpointerup = e => {
    if (drag && Math.hypot(e.clientX - drag[0],e.clientY - drag[1]) < 5) {
      const rect = box.getBoundingClientRect()
      zoom(level ? 0 : 2, e.clientX - rect.left, e.clientY - rect.top)
    }
    drag = null
  }
  box.onpointercancel = () => { drag = null }
}

let lastPage = ''
function render() {
  const [section, id, person] = location.hash.slice(1).split('/')
  if (section === 'main') return
  if (section === 'record' && has(records,id)) {
    if (!lastPage) {
      draw('records')
      lastPage = '#records'
    }
    document.title = records[id].title + ' · Huston Family Archive'
    showRecord(id)
    return
  }
  if (viewer.open) viewer.close()
  const page = section === 'story' && has(stories,id) ? 'story'
    : ['tree','stories','records'].includes(section) ? section : 'home'
  const path = location.hash || '#home'
  if (path !== lastPage) {
    const sameBranch = page === 'tree' && lastPage.startsWith('#tree/' + id + '/')
    draw(page,id,person)
    if (sameBranch || (page === 'tree' && person)) {
      const active = main.querySelector('.tier [aria-current]')
      active?.focus({preventScroll:true})
      if (!sameBranch) window.scrollTo(0,0)
      active?.scrollIntoView({block:'nearest'})
      if (id !== 'hsu' && matchMedia('(max-width: 800px)').matches) {
        const aside = main.querySelector('aside')
        const end = aside.querySelector('p').getBoundingClientRect().bottom
        // Leave the selected person visible along with the details, even on a short screen.
        const start = active?.getBoundingClientRect().top ?? 0
        if (end > innerHeight) window.scrollBy(0, Math.max(0, Math.min(start - 12, end - innerHeight + 24)))
      }
    } else {
      main.focus({preventScroll:true})
      window.scrollTo(0,0)
    }
    lastPage = path
  }
  document.title = page === 'home' ? 'The Huston Family Archive'
    : main.querySelector('h1').innerText + ' · Huston Family Archive'
}

function draw(page,id,person) {
  main.innerHTML = page === 'home' ? home() : page === 'tree' ? tree(id, person)
    : page === 'story' ? story(id) : shelf(page,id)
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + (page === 'story' ? 'stories' : page)) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
}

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
