import projects from './projects.json'

export const total = projects.length
export const pageSize = 4
export const number = n => String(n).padStart(2, '0')
export const cycle = (i, length = total) => (i + length) % length
export const email = 'artem.lobkov@stud.vilniustech.lt'
export const socials = {
  Instagram: 'https://www.instagram.com/imnot_skylo/',
  Telegram: 'https://t.me/zavod27',
  Facebook: 'https://www.facebook.com/artem.lobkov/',
}

const copy = {
  en: {
    home:'Home', works:'Works', contact:'Contact', about:'About', menu:'Menu', close:'Close',
    artist:'3D artist', designer:'Game designer', selected:'Selected works', prev:'Previous', next:'Next',
    grid:'Grid', list:'List', all:'All works', play:'Play video', expand:'Enlarge image', info:'Project info',
    cv:'Download CV', copy:'Copy email', copied:'Email copied', details:'Scroll for details',
    roles:{
      'logo-projektas':'Visual identity',
      'samurajai':'3D animation',
      'momentum':'Level design',
      'pilies-scena':'3D interior',
      'secrets':'Game art',
      'papludimys':'3D environment',
      'personazas':'Character design',
      'y2k':'Character design',
      'kiti-projektai':'3D modelling'
    },
    bio:['I’m Artem Lobkov, a 3D artist and game designer based in Vilnius. I study Multimedia and Computer Design at VILNIUS TECH.',
      'I build low-poly worlds in Blender and Unity. My work ranges from modelling individual props and rigging characters to planning entire racetracks.',
      'I’m looking for an internship in 3D environment art or game development.'],
    tools:'Tools', skills:'Modelling, texturing, rigging, level design',
  },
  lt: {
    home:'Pradžia', works:'Darbai', contact:'Kontaktai', about:'Apie mane', menu:'Meniu', close:'Uždaryti',
    artist:'3D kūrėjas', designer:'Žaidimų dizaineris', selected:'Rinktiniai darbai', prev:'Ankstesnis', next:'Kitas',
    grid:'Tinklelis', list:'Sąrašas', all:'Visi darbai', play:'Leisti vaizdo įrašą', expand:'Padidinti vaizdą', info:'Apie projektą',
    cv:'Atsisiųsti CV', copy:'Kopijuoti el. paštą', copied:'Adresas nukopijuotas', details:'Daugiau informacijos',
    roles:{
      'logo-projektas':'Vizualinis identitetas',
      'samurajai':'3D animacija',
      'momentum':'Lygių dizainas',
      'pilies-scena':'3D interjeras',
      'secrets':'Žaidimo aplinka',
      'papludimys':'3D aplinka',
      'personazas':'Personažo dizainas',
      'y2k':'Personažo dizainas',
      'kiti-projektai':'3D modeliavimas'
    },
    bio:['Esu Artem Lobkov, 3D kūrėjas ir žaidimų dizaineris iš Vilniaus. Studijuoju multimediją ir kompiuterinį dizainą VILNIUS TECH.',
      'Su „Blender“ ir „Unity“ kuriu „low-poly“ aplinkas. Modeliuoju objektus, kuriu personažų skeletus ir projektuoju lenktynių trasas.',
      'Ieškau praktikos, kurioje galėčiau prisidėti prie 3D aplinkų ar žaidimų kūrimo.'],
    tools:'Įrankiai', skills:'Modeliavimas, tekstūravimas, skeletų kūrimas, lygių dizainas',
  }
}

export function localize(lang) {
  const field = (item,key) => lang === 'en' ? item[key+'En'] ?? item[key] : item[key]
  const image = img => ({ ...img, alt:field(img,'alt') })
  const t = copy[lang]
  const works = projects.map((p,i) => ({
    ...p, i, title:field(p,'title'), subtitle:field(p,'subtitle'), description:field(p,'description'),
    role:t.roles[p.slug], app:p.slug === 'momentum' ? 'Unity / Blender' : 'Blender',
    poster:p.video?.poster ?? p.cover.src,
    cover:image(p.cover), url:'#/works/'+p.slug,
    video:p.video && {...p.video,label:field(p.video,'label')},
    nodes:p.geometryNodes && {...image(p.geometryNodes),description:field(p.geometryNodes,'description')},
    galleries:p.galleries.map(g => ({title:field(g,'title'),images:g.images.map(image)})),
  }))
  return { t, works, lang }
}
