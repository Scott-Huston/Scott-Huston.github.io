// Run in a temporary directory with these packages, then copy world.svg
// and the atlases' shared LICENSE into family-history/maps.
// npm install d3-geo@3.1.1 topojson-client@3.1.0 us-atlas@3.0.1 world-atlas@2.0.2
import {readFileSync, writeFileSync} from 'node:fs'
import {geoMercator, geoPath, geoGraticule10} from 'd3-geo'
import {feature, mesh} from 'topojson-client'
const load = file => JSON.parse(readFileSync('node_modules/'+file+'.json'))
const world=load('world-atlas/countries-50m')
const us=load('us-atlas/states-10m')
const land=feature(world,world.objects.countries)
const border=mesh(world,world.objects.countries,(a,b)=>a!==b)
const states=mesh(us,us.objects.states,(a,b)=>a!==b)
// curl -fsSL https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_lakes.geojson -o lakes.geojson
const lakes=JSON.parse(readFileSync('lakes.geojson'))
// Keep the larger lakes visible at this scale.
lakes.features=lakes.features.filter(f=>f.properties.scalerank<=3)
// curl -fsSL https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson -o rivers.geojson
const rhine=JSON.parse(readFileSync('rivers.geojson')).features.find(f=>f.properties.name_en==='Rhine')
// Keep the projection aligned with project() in atlas.js. Stop south of
// Cape Horn and north of Svalbard to limit polar distortion.
const projection=geoMercator().scale(1800).translate([5655,4500])
  .clipExtent([[0,0],[11310,7000]])
const path=geoPath(projection).digits(1)
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11310 7000">
<rect fill="#c1d6d6" width="11310" height="7000"/>
<path fill="#efe9d9" stroke="#a3b0a0" stroke-width="0.6" d="${path(land)}"/>
<g fill="none">
<path stroke="#aca589" stroke-width="0.85" d="${path(border)}"/>
<path stroke="#b6af97" stroke-width="0.9" d="${path(states)}"/>
<path fill="#c1d6d6" stroke="#a3b0a0" stroke-width=".6" d="${path(lakes)}"/>
<path stroke="#82adba" stroke-width="1.15" d="${path(rhine)}"/>
<path stroke="#708278" stroke-width="0.6" opacity=".21" d="${path(geoGraticule10())}"/>
</g></svg>`
writeFileSync('world.svg',svg)
