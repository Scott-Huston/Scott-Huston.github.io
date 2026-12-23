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
const people = branch => branch.rows.flatMap(row => row.pair || row.siblings).concat(branch.separate || [])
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
  const branch = s.person ? ['huston', branches.huston] : entries(branches).find(([,b]) => b.story === id)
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
      ${branch ? `<a class="button outline" href="#tree/${branch[0]}${s.person ? '/' + s.person : ''}">${icon('tree')}Explore the ${branch[1].name} branch</a>` : ''}
    </div>
    <section class="shelf">${heading('Story records', 'records', 'All records') }${recordCards(s.images)}</section>
    <section class="sources"><h2>Further sources</h2>
      ${s.links.map(([label,url]) => external(label,url)).join('')}
    </section>
  </article>`
}

function tree(id, selected) {
  if (!has(branches,id)) id = 'gowdy'
  const b = branches[id]
  const active = people(b).find(([key]) => selected === key) || people(b)[0]
  const [key, name, , bio, record, storyKey = b.story] = active
  const node = ([person, label, year]) => `<a href="#tree/${id}/${person}" ${key === person ? 'aria-current="true"' : ''}>${label}<small>${year}</small></a>`
  return `<div class="wrap page">
    <h1>Family tree</h1>
    <p class="intro">Explore one branch at a time. Select a name to see the records behind it.</p>
    <div class="filters" aria-label="Family branch">${entries(branches).map(([slug,branch]) =>
      `<a href="#tree/${slug}" ${id === slug ? 'aria-current="true"' : ''}>${branch.name}</a>`).join('')}
    </div>
    <div class="tree">
      <section class="chart" aria-label="${b.name} family">
        ${b.rows.map(row => row.pair
          ? `<div class="tier"><div class="pair">${row.pair.map(node).join('<span aria-label="Spouses">&amp;</span>')}</div></div>`
          : `<div class="tier"><div class="siblings"><small>Children listed</small>${row.siblings.map(node).join('')}</div></div>`
        ).join('')}
        ${b.separate ? `<div class="tier separate"><small>Manhattan, Kansas · Connection unconfirmed</small>
          <div class="pair">${b.separate.map(node).join('')}</div></div>` : ''}
      </section>
      <aside aria-live="polite">
        <div class="meta">${b.separate?.includes(active) ? 'Manhattan, Kansas' : b.place}</div><h2>${name}</h2><p>${bio}</p>
        <a href="#record/${record}" class="evidence" aria-haspopup="dialog">${crop(record)}${records[record].title}${icon('zoom')}</a>
        <a href="#story/${storyKey}" class="back">${icon('book')}${stories[storyKey].title}</a>
      </aside>
    </div>
    <p class="context">${b.note} The branches shown here have gaps between them. A shared surname alone doesn’t establish a connection.</p>
  </div>`
}

// Only trusted archive text goes into the templates. User input is used for matching only.
const index = [
  ...entries(branches).flatMap(([id,b]) => people(b).map(([key,name,date,bio]) =>
    ['Person', name, date, `tree/${id}/${key}`, (b.separate?.some(person => person[0] === key) ? 'Manhattan, Kansas' : b.place) + ' ' + bio])),
  ...entries(stories).map(([id,s]) => ['Story',s.title,s.place, 'story/' + id, [s.years,s.intro,...s.body].join(' ')]),
  ...entries(records).map(([id,r]) => ['Record',r.title,r.year,'record/' + id, [r.source,r.note,r.type].join(' ')])
]
function search() {
  const terms = query.value.trim().toLowerCase().split(/\s+/)
  const matches = index.filter(([type,title,caption,,body]) => {
    const text = [type,title,caption,body].join(' ').toLowerCase()
    return terms.every(word => text.includes(word))
  }).sort((a,b) => Number(b[1].toLowerCase().includes(terms[0])) - Number(a[1].toLowerCase().includes(terms[0])))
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
  if (e.key === 'Enter') results.querySelector('a')?.click()
})
document.addEventListener('keydown', e => {
  if (e.key === '/' && !viewer.open && !finder.open && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    document.querySelector('#search').click()
  }
})
results.addEventListener('click', e => { if (e.target.closest('a')) finder.close() })
for (const dialog of [finder, viewer]) dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect()
  if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close()
})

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
        <small>${r.source}</small>
        <a href="#story/${storyKey}" class="back">${icon('book')}${s.title}</a>
      </aside>
    </div>`
  viewer.querySelector('.close').onclick = () => viewer.close()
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
      main.querySelector('.tier [aria-current]')?.focus({preventScroll:true})
      if (matchMedia('(max-width: 800px)').matches) main.querySelector('aside').scrollIntoView({block:'nearest'})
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
viewer.onclose = () => {
  if (!location.hash.startsWith('#record/')) return
  if (history.state?.overlay) history.back()
  else {
    history.replaceState(null, '', lastPage)
    render()
  }
}
window.addEventListener('hashchange', render)
render()
