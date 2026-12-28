import { build } from 'vite'
import { readdirSync } from 'node:fs'
import { relative } from 'node:path'
import assert from 'node:assert/strict'
import { GraphTraverser } from '../../spannercg/src/graph/traversal.ts'

// Feed Vite's actual production module graph to SpannerCG, using an in-memory
// GraphStore. The site needs neither a database nor remote credentials.
const graph = new Map(), edges=[]
const key = file => relative(process.cwd(),file).replaceAll('\\','/')
await build({
  base:'./', logLevel:'error',build:{ write:false },
  plugins:[{name:'portfolio-graph', generateBundle(){
    for(const file of this.getModuleIds()){
      const id=key(file)
      if(!id.startsWith('src/')) continue
      graph.set(id,{id,kind:'file'})
      const info=this.getModuleInfo(file)
      for(const path of [...info.importedIds,...info.dynamicallyImportedIds]) {
        const target=key(path)
        assert(!target.includes('../artem-portfolio/'),target)
        if(target.startsWith('src/')) edges.push({source:id,target,kind:'imports'})
      }
    }
  }}]
})
const traverser=new GraphTraverser({
  getNodeById:async id=>graph.get(id),
  getNodesByIds:async ids=>new Map(ids.map(id=>[id,graph.get(id)])),
  getEdgesForNodes:async(ids,dir)=>edges.filter(e=>ids.includes(dir==='incoming'?e.target:e.source))
})
const result=await traverser.traverseBFS('src/main.jsx')
for(const file of readdirSync('src')) assert(result.nodes.has('src/'+file),'Unreachable '+file)
const impact=await traverser.traverseBFS('src/projects.json',{direction:'incoming'})
assert(impact.nodes.has('src/main.jsx'))
console.log('SpannerCG:',result.nodes.size,'reachable modules,',result.edges.length,'imports')
console.log('Affected by a content edit:',[...impact.nodes.keys()].join(', '))
