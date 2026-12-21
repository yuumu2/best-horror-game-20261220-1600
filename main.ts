import {cpSync,mkdirSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {buildDossier} from './vendor/makefun-game.ts'
const destination=process.env.MAKEFUN_OUTPUT_DIR || '/output'
mkdirSync(destination,{recursive:true})
cpSync('game',join(destination,'game'),{recursive:true})
if(existsSync('screenshots'))cpSync('screenshots',join(destination,'screenshots'),{recursive:true})
if(!existsSync('screenshots') || !readdirSync('screenshots').some(name=>/^[^.].*\.(png|jpe?g)$/i.test(name))){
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
