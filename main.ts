import {cpSync,mkdirSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildDossier} from './vendor/makefun-game.ts'
const root=dirname(fileURLToPath(import.meta.url))
const destination=process.env.MAKEFUN_OUTPUT_DIR || '/output'
mkdirSync(destination,{recursive:true})
cpSync(join(root,'game'),join(destination,'game'),{recursive:true})
if(existsSync(join(root,'screenshots')))cpSync(join(root,'screenshots'),join(destination,'screenshots'),{recursive:true})
if(!existsSync(join(root,'screenshots')) || !readdirSync(join(root,'screenshots')).some(name=>/^[^.].*\.(png|jpe?g)$/i.test(name))){
  console.warn('Game copied. Dossier pending external captures in screenshots/.')
  process.exitCode=1
}else{
  const dossier=buildDossier(destination,{
    text_max_bytes:163840,
    screenshots:{max:4,max_bytes:262144},
    game_max_files:993,game_max_bytes:50331648
  })
  writeFileSync(join(destination,'dossier.json'),dossier)
}
