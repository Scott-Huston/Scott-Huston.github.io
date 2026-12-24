// Run with node family-history/_tools/test-atlas.mjs. No dependencies required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const scripts=['collection.js','families.js','scrapbook.js','atlas.js']
const source=scripts.map(file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')).join('\n')
const {records,linkedRecords,mappedRecords,places,person,ownerOf,layoutFor,mapItems,recordMapLink,sheetFor}=
  runInNewContext(source+`
    const entries=Object.entries
    ;({records,linkedRecords,mappedRecords,places,person,ownerOf,layoutFor,mapItems,recordMapLink,sheetFor})
  `)
const sources=Object.keys({...records,...linkedRecords})
const mapped=new Set()
for(const group of Object.keys(mappedRecords)){
  const items=mapItems(group)
  const years=items.map(item=>item.r.year)
  assert.ok(years[0]<years.at(-1),group+' needs a range of dates')
  assert.equal(new Set(items.map(item=>item.key)).size,items.length)
  for(const {key,place,r,people} of items){
    assert.ok(Number.isInteger(r.year),key)
    assert.ok(places[place],place)
    assert.ok(people.length,key+' needs a person in this group')
    for(const id of people){
      assert.ok(person(id),id)
      const sheet=sheetFor(id)
      assert.ok(layoutFor(sheet).cards.has(id),id)
      assert.equal(recordMapLink(key,id),['#map',group,id,sheet,key,r.year].join('/'))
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
