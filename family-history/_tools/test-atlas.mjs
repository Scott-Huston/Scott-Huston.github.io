// Run with node family-history/_tools/test-atlas.mjs. No dependencies required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const scripts=['collection.js','studies.js','families.js','scrapbook.js','atlas.js']
const source=scripts.map(file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')).join('\n')
const {records,linkedRecords,mappedRecords,places,person,ownerOf,layoutFor,mapItems,recordMapLink,sheetFor,
  namesOnly,mediaFor,dateFor,directoryEntries,sheets,
  project,mapWidth,mapHeight,regionNames,atCutoff}=
  runInNewContext(source+`
    const entries=Object.entries
    ;({records,linkedRecords,mappedRecords,places,person,ownerOf,layoutFor,mapItems,recordMapLink,sheetFor,
      namesOnly,mediaFor,dateFor,directoryEntries,sheets,
      project,mapWidth,mapHeight,regionNames,atCutoff})
  `)
const basemap=readFileSync(new URL('../maps/world.svg',import.meta.url),'utf8')
assert.ok(basemap.includes(`viewBox="0 0 ${mapWidth} ${mapHeight}"`))
const europe=mapItems('scott').filter(item=>item.region==='europe')
assert.deepEqual(Array.from(europe,item=>item.place),['alsace','gueterberg'])
for(const {r} of europe)assert.ok(r.lead && r.reference && r.source[1])
const sources=Object.keys({...records,...linkedRecords})
const scott=mapItems('scott')
const montana=scott.find(item=>item.people.includes('terry-huston'))
assert.equal(montana.place,'missoula')
assert.equal(montana.r.year,null)
assert.equal(recordMapLink(montana.key),'#map/scott/terry-huston/scott/uncle/all')
const lastYear=scott.findLast(item=>item.r.year!==null).r.year
assert.ok(!atCutoff(montana,2012,lastYear) && atCutoff(montana,lastYear,lastYear))
assert.equal(scott.find(item=>item.place==='missoula' && item.people.includes('harriette')).r.year,2012)
assert.deepEqual(Array.from(scott.filter(item=>item.people.includes('terry')),item=>item.place),['ward','seattle','kent'])
const kent=scott.filter(item=>item.place==='kent')
assert.deepEqual(Array.from(kent,item=>[item.people[0],item.r.year]),[
  ['dan',2013],['carl-k',2017],['harriette',2024],['terry',2024]
])
assert.equal(new Set(kent.map(item=>item.r.source[1])).size,4)
assert.ok(kent.every(item=>item.r.source[1].startsWith('https://www.gravelocator.cem.va.gov/ngl/NGLMap?ID=')))
assert.equal(scott.find(item=>item.place==='seattle').r.year,1957)
const family=layoutFor('scott')
for(const parent of ['dan','harriette']){
  assert.ok(family.lines.some(([from,to])=>from===parent && to==='terry-huston'))
}
assert.ok(!family.lines.some(([from,to])=>from==='terry-huston' && to==='scott'))
for(const [parent,children] of Object.entries({
  'terry-huston':['tassie','tarra'],dale:['josh','jenna'],randy:['brett','kayla'],
  deborah:['selina'],delila:['jeff','casey']
})){
  for(const child of children){
    assert.ok(namesOnly.has(child))
    assert.deepEqual(Array.from(family.lines.filter(([,to])=>to===child),line=>line[0]),[parent])
    assert.equal(family.cards.get(child).x,family.cards.get('scott').x)
  }
}
const leads=layoutFor('smith')
assert.ok(leads.lines.some(([a,b,kind])=>a==='paul-ohio' && b==='howard' && kind==='possible'))
assert.ok(!leads.lines.some(([,child])=>['waterford','daniel'].includes(child)))
assert.ok(!leads.cards.has('dewey'))
const allCards=Object.keys(sheets).flatMap(sheet=>[...layoutFor(sheet).cards.keys()])
assert.deepEqual(allCards.sort(),Array.from(directoryEntries,p=>p.id).sort())
assert.equal(new Set(allCards).size,allCards.length)
for(const id of namesOnly){
  const p=person(id)
  assert.equal(dateFor(p),'',id)
  assert.equal(mediaFor(p).length,0,id)
  assert.doesNotMatch(p.label+' '+p.bio,/\d{4}|@|https?:/i,id)
}
const mapped=new Set()
for(const group of Object.keys(mappedRecords)){
  const items=mapItems(group)
  const years=items.map(item=>item.r.year).filter(Number.isInteger)
  assert.ok(years[0]<years.at(-1),group+' needs a range of dates')
  assert.equal(new Set(items.map(item=>item.key)).size,items.length)
  for(const {key,place,r,people,region} of items){
    assert.ok(Number.isInteger(r.year)||r.year===null && r.type==='Family account',key)
    assert.ok(places[place],place)
    assert.ok(regionNames[region],region)
    const {x,y}=project(...places[place].slice(2))
    assert.ok(x>0 && x<mapWidth && y>0 && y<mapHeight,place+' outside world map')
    assert.ok(people.length,key+' needs a person in this group')
    for(const id of people){
      assert.ok(person(id),id)
      assert.ok(!namesOnly.has(id),id+' has a map record')
      const sheet=sheetFor(id)
      assert.ok(layoutFor(sheet).cards.has(id),id)
      assert.equal(recordMapLink(key,id),['#map',group,id,sheet,key,r.year??'all'].join('/'))
    }
    mapped.add(key)
  }
}
assert.deepEqual([...mapped].sort(),sources.sort())
for(const key of Object.keys(records)){
  const [,group]=recordMapLink(key).split('/')
  assert.ok(mapItems(group).some(item=>item.key===key && item.people.includes(ownerOf(key))),key)
}
for(const sheet of ['scott','caitlin']){
  const {cards,scraps}=layoutFor(sheet)
  for(const print of scraps){
    assert.ok(print.x<cards.get(sheet).x-170,print.id+' under Today')
    if(print.owner) assert.ok(Math.abs(print.x-cards.get(print.owner).x)<340,print.id)
  }
}
console.log('Verified map links and scrapbook placement for',sources.length,'sources.')
