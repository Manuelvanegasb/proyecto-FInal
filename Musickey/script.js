document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro")
  const text = document.getElementById("typing-text")
  const main = document.getElementById("main-content")

  const phrase = "La música no se escucha, se siente."
text.style.setProperty("--letters", phrase.length + "ch")
  let i = 0

  function type() {
    if (i < phrase.length) {
      text.textContent += phrase.charAt(i)
      i++
      setTimeout(type, 80)
    } else {
      setTimeout(() => {
        intro.style.transition = "opacity 1.5s ease"
        intro.style.opacity = "0"
        setTimeout(() => {
          intro.remove()
          main.classList.remove("hidden")
        }, 1500)
      }, 1000)
    }
  }

  type()
})
const sidebar = document.querySelector('.sidebar')
const toggle = document.querySelector('.nav-toggle')
toggle.addEventListener('click', ()=>{sidebar.classList.toggle('open');document.body.classList.toggle('sidebar-open')})
document.addEventListener('click', (e)=>{if(!e.target.closest('.sidebar') && !e.target.closest('.nav-toggle')){sidebar.classList.remove('open');document.body.classList.remove('sidebar-open')}})

const GENRES = [
  {id:'pop',name:'Pop',color:'#60a5fa',desc:'Eres pegajoso, accesible y disfrutas melodías claras y coreables.',artists:['Taylor Swift','Dua Lipa','The Weeknd'],img:'/Imagenes/pop.jpg'},
  {id:'rock',name:'Rock',color:'#ef4444',desc:'Te mueve la energía cruda, guitarras y momentos épicos.',artists:['Queen','Foo Fighters','Arctic Monkeys'],img:'Imagenes/rock.jpg'},
  {id:'hiphop',name:'Hip-Hop',color:'#f97316',desc:'Valoras la lírica, el flow y la cultura del beat.',artists:['Kendrick Lamar','Eminem','Drake'],img:'imagenes/hiphop.jpg'},
  {id:'edm',name:'Electrónica',color:'#7c3aed',desc:'Amas los paisajes sonoros, drops y pistas de baile.',artists:['Calvin Harris','Skrillex','Daft Punk'],img:'imagenes/electronica.jpg'},
  {id:'reggaeton',name:'Urbano',color:'#f59e0b',desc:'Ritmos contagiosos, actitud y groove son lo tuyo.',artists:['Bad Bunny','Rosalía','J Balvin'],img:'/imagenes/reggaeton.jpg'},
  {id:'jazz',name:'Jazz/Blues',color:'#06b6d4',desc:'Te atrae la improvisación, la sutileza y la emoción instrumental.',artists:['Miles Davis','Nina Simone','John Coltrane'],img:'imagenes/jazz.jpg'},
  {id:'clasica',name:'Clásica',color:'#10b981',desc:'Buscas estructura, emoción pura y grandes arreglos orquestales.',artists:['Debussy','Beethoven','Mozart'],img:'imagenes/clasica.jpg'},
  {id:'indie',name:'Indie',color:'#ec4899',desc:'Exploras sonidos alternativos, letras íntimas y estética única.',artists:['Bon Iver','Tame Impala','Arctic Monkeys'],img:'imagenes/indie.jpg'}
]
const QUESTIONS_POOL = [
  {q:'¿Dónde prefieres escuchar música?',o:[{t:'En una fiesta',g:'reggaeton'},{t:'En conciertos',g:'rock'},{t:'Con auris, tranquilo',g:'indie'},{t:'En el club',g:'edm'}]},
  {q:'¿Qué te atrae más de una canción?',o:[{t:'Melodía pegajosa',g:'pop'},{t:'Letra poderosa',g:'hiphop'},{t:'Ritmo para bailar',g:'reggaeton'},{t:'Ambiente sonoro',g:'edm'}]},
  {q:'¿Qué instrumento te llama la atención?',o:[{t:'Guitarra eléctrica',g:'rock'},{t:'Sintetizadores',g:'edm'},{t:'Piano/violín',g:'clasica'},{t:'Saxo o trompeta',g:'jazz'}]},
  {q:'¿Qué emoción buscas?',o:[{t:'Energía',g:'rock'},{t:'Relajación',g:'jazz'},{t:'Inspiración',g:'indie'},{t:'Actitud',g:'hiphop'}]},
  {q:'¿Cuál frase te describe?',o:[{t:'Quiero bailar',g:'edm'},{t:'Quiero sentir',g:'clásica'},{t:'Quiero pensar',g:'indie'},{t:'Quiero cantar',g:'pop'}]},
  {q:'¿Qué época musical te inspira?',o:[{t:'Clásicos 60s-80s',g:'rock'},{t:'90s-2000s',g:'pop'},{t:'Reciente y urbano',g:'reggaeton'},{t:'Atemporal',g:'jazz'}]},
  {q:'¿Cómo sería tu plan perfecto?',o:[{t:'Festival al aire libre',g:'rock'},{t:'Noche en un club',g:'edm'},{t:'Café con vinilos',g:'jazz'},{t:'Estudio creando',g:'hiphop'}]},
  {q:'¿Qué ritmo prefieres?',o:[{t:'Potente y directo',g:'rock'},{t:'Suave y complejo',g:'jazz'},{t:'Pegajoso y repetitivo',g:'reggaeton'},{t:'Electrónico y cambiante',g:'edm'}]}
]

function pickRandomQuestions(pool, n){
  const copy = [...pool]
  const res = []
  while(res.length < n && copy.length){
    const i = Math.floor(Math.random()*copy.length)
    res.push(copy.splice(i,1)[0])
  }
  return res
}

function createTestUI(){
  const stage = document.getElementById('test-stage')
  if(!stage) return
  const questions = pickRandomQuestions(QUESTIONS_POOL,5)
  let idx = 0
  const scores = {}
  const progressBar = document.querySelector('.progress > i')
  function render(){
    stage.innerHTML = ''
    const qcard = document.createElement('div');qcard.className='qcard'
    const qheader = document.createElement('div');qheader.className='qheader'
    const qcount = document.createElement('div');qcount.textContent=`Pregunta ${idx+1} / ${questions.length}`
    const pbar = document.createElement('div');pbar.className='progress';const pb = document.createElement('i');pbar.appendChild(pb);qheader.appendChild(qcount);qheader.appendChild(pbar)
    const question = document.createElement('div');question.className='question';question.textContent=questions[idx].q
    const opts = document.createElement('div');opts.className='options'
    questions[idx].o.sort(()=>Math.random()-0.5).forEach(opt=>{
      const b = document.createElement('div');b.className='opt'
      const tag = document.createElement('div');tag.className='tag'
      tag.style.background = GENRES.find(g=>g.id===opt.g).color
      tag.textContent = opt.t[0]
      const ot = document.createElement('div');ot.className='otext';ot.textContent=opt.t
      b.appendChild(tag);b.appendChild(ot)
      b.addEventListener('click', ()=>{
        scores[opt.g] = (scores[opt.g]||0) + 1
        idx++
        pb.style.width = `${(idx/questions.length)*100}%`
        if(idx < questions.length) render()
        else showResult(scores)
      })
      opts.appendChild(b)
    })
    qcard.appendChild(qheader);qcard.appendChild(question);qcard.appendChild(opts)
    stage.appendChild(qcard)
    setTimeout(()=>{pb.style.width = `${(idx/questions.length)*100}%`},20)
  }
  render()
}

function showResult(scores){
  const stage = document.getElementById('test-stage')
  if(!stage) return
  const entries = Object.entries(scores)
  const max = Math.max(...entries.map(e=>e[1]))
  const top = entries.filter(e=>e[1]===max).map(e=>e[0])
  const winnerId = top[Math.floor(Math.random()*top.length)]
  const g = GENRES.find(x=>x.id===winnerId)
  localStorage.setItem('lastGenre', winnerId)
  stage.innerHTML = ''
  const res = document.createElement('div');res.className='result'
  res.style.background = `linear-gradient(90deg, ${g.color}, #ffffff)`
  const left = document.createElement('div');left.className='left'
  const h = document.createElement('h3');h.textContent = `Tu género: ${g.name}`
  const p = document.createElement('p');p.textContent = g.desc
  const artists = document.createElement('p');artists.style.marginTop='.6rem';artists.style.fontWeight=700;artists.style.color='#0b1320';artists.textContent = `Artistas: ${g.artists.join(', ')}`
  const actions = document.createElement('div');actions.style.marginTop='1rem';actions.style.display='flex';actions.style.gap='.5rem'
  const btnRe = document.createElement('button');btnRe.className='btn';btnRe.textContent='Reiniciar'
  btnRe.addEventListener('click', ()=>createTestUI())
  const btnHome = document.createElement('a');btnHome.href='test.html';btnHome.className='btn ghost';btnHome.textContent='Volver'
  actions.appendChild(btnRe);actions.appendChild(btnHome)
  left.appendChild(h);left.appendChild(p);left.appendChild(artists);left.appendChild(actions)
  const right = document.createElement('div');right.className='right'
  const img = document.createElement('img');img.src = g.img;img.alt = g.name;img.style.width='100%';img.style.height='100%';img.style.objectFit='cover'
  right.appendChild(img)
  res.appendChild(left);res.appendChild(right)
  stage.appendChild(res)
}

document.addEventListener('DOMContentLoaded', ()=>{
  createTestUI()
})

const restartBtn = document.getElementById("restart-test");
if (restartBtn) {
  restartBtn.addEventListener("click", () => {
    // Limpia el resultado
    const resultContainer = document.querySelector("#result-container");
    if (resultContainer) resultContainer.innerHTML = "";

    currentQuestion = 0;
    userAnswers = [];
    showQuestion(); 
  });
}
