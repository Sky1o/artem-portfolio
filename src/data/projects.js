import lobby from '../lobby.png';
import logo from '../logo.png';
import beachNodes from '../project-media/beach-nodes.webp';
import beachPoster from '../project-media/beach-poster.webp';
import beachVideo from '../project-media/beach-scene.mp4';
import castleInterior from '../project-media/castle-interior.webp';
import castleOverview from '../project-media/castle-overview.webp';
import characterModel from '../project-media/character-model.webp';
import characterPose from '../project-media/character-pose.webp';
import momentumDesert from '../project-media/momentum-desert.webp';
import momentumDesertMap from '../project-media/momentum-desert-map.webp';
import momentumForest from '../project-media/momentum-forest.webp';
import momentumForestMap from '../project-media/momentum-forest-map.webp';
import momentumForestView from '../project-media/momentum-forest-view.webp';
import momentumGameplay from '../project-media/momentum-gameplay.mp4';
import momentumMenu from '../project-media/momentum-menu.webp';
import momentumRacing from '../project-media/momentum-racing.webp';
import momentumWinter from '../project-media/momentum-winter.webp';
import momentumWinterMap from '../project-media/momentum-winter-map.webp';
import momentumWinterView from '../project-media/momentum-winter-view.webp';
import samuraiNodes from '../project-media/samurai-nodes.webp';
import samuraiPoster from '../project-media/samurai-poster.webp';
import samuraiScene from '../project-media/samurai-scene.webp';
import samuraiVideo from '../project-media/samurai-scene.mp4';
import secretsGame from '../project-media/secrets-game.webp';
import secretsLab from '../project-media/secrets-lab.webp';
import secretsModels from '../project-media/secrets-models.webp';
import secretsRoom from '../project-media/secrets-room.webp';
import studyCamp from '../project-media/study-camp.webp';
import studyProps from '../project-media/study-props.webp';

export const projectCategories = [
  { id: 'games', label: 'Žaidimai' },
  { id: 'scenes', label: 'Scenos' },
  { id: 'characters', label: 'Personažai' },
  { id: 'other', label: 'Kiti projektai' }
];

export const projects = [
  {
    slug: 'momentum',
    title: 'Momentum',
    subtitle: 'Lenktynių žaidimas',
    category: 'games',
    tags: ['Unity', 'Blender', 'Lygių dizainas'],
    cover: { src: momentumDesert, alt: 'Lenktynių trasa uolėtoje dykumoje' },
    video: { src: momentumGameplay, poster: momentumRacing, label: '„Momentum“ žaidimo eiga' },
    description: [
      '„Momentum“ – mano pirmasis žaidimų kūrimo projektas. Atsakiau už visų lygių dizainą. Suprojektavau trasas, surinkau ir stilizavau žemėlapius „Unity“ variklyje. Reljefą nuo nulio sumodeliavau „Blender“. Didžiąją dalį aplinkos objektų parinkau iš nemokamų 3D modelių rinkinių.',
      'Labiausiai išskirčiau miško trasą, kuri driekiasi per didelį tiltą ir vingiuoja per kalnus.'
    ],
    galleries: [
      {
        title: 'Miško trasa',
        images: [
          { src: momentumForest, alt: 'Miško trasos vingiai šalia upės' },
          { src: momentumForestView, alt: 'Miško aplinka ir tiltas iš kito rakurso' },
          { src: momentumRacing, alt: 'Automobilis miško trasoje', ratio: 1249 / 553 },
          { src: momentumForestMap, alt: 'Miško trasos planas iš viršaus', ratio: 676 / 661 }
        ]
      },
      {
        title: 'Dykumos trasa',
        images: [
          { src: momentumDesert, alt: 'Dykumos trasos posūkiai tarp uolų', ratio: 1279 / 662 },
          { src: momentumDesertMap, alt: 'Dykumos trasos planas iš viršaus', ratio: 734 / 623 }
        ]
      },
      {
        title: 'Žiemos trasa',
        images: [
          { src: momentumWinter, alt: 'Žiemos trasa prie užšalusios upės', ratio: 1316 / 784 },
          { src: momentumWinterView, alt: 'Žiemos trasos tiltas ir pastatai', ratio: 1312 / 788 },
          { src: momentumWinterMap, alt: 'Žiemos trasos planas iš viršaus', ratio: 537 / 512 }
        ]
      },
      {
        title: 'Žaidimo meniu',
        images: [{ src: momentumMenu, alt: 'Automobilio pasirinkimo meniu' }]
      }
    ]
  },
  {
    slug: 'secrets',
    title: 'Secrets',
    subtitle: 'Žaidimo aplinkos dizainas',
    category: 'games',
    tags: ['Blender', '3D modeliavimas', 'Lygių dizainas'],
    cover: { src: lobby, alt: 'Darbo stalas ir įranga žaidimo „Secrets“ laboratorijoje' },
    description: [
      '„Secrets“ žaidime robotas bando ištrūkti iš slaptos laboratorijos. Nuo nulio suprojektavau visą žaidimo žemėlapį, suplanavau laboratorijos erdves ir kūriau jų vizualinį stilių.',
      'Beveik visus aplinkos objektus sumodeliavau „Blender“. Kūriau baldus, laboratorijos įrangą ir smulkias interjero detales. Žaidimo animacijos sukurtos „Unity“.'
    ],
    galleries: [
      {
        title: 'Žaidimo aplinka ir modeliai',
        images: [
          { src: secretsGame, alt: 'Robotas laboratorijos patalpoje' },
          { src: secretsRoom, alt: 'Laboratorijos patalpos išdėstymas' },
          { src: secretsLab, alt: 'Laboratorijos darbo vietos ir baldai' },
          { src: secretsModels, alt: 'Žaidimui sukurti baldų ir įrangos 3D modeliai' }
        ]
      }
    ]
  },
  {
    slug: 'samurajai',
    title: 'Samurajų scena',
    subtitle: '3D animacija dideliems ekranams',
    category: 'scenes',
    tags: ['Blender', 'Geometry Nodes', '3D animacija'],
    cover: { src: samuraiPoster, alt: 'Du samurajai saulėlydyje po žydinčiu medžiu' },
    video: { src: samuraiVideo, poster: samuraiPoster, label: 'Samurajų scenos animacija' },
    description: [
      'Šią sceną nuo nulio sukūriau „Blender“ programoje. Animacija buvo skirta rodyti dideliuose ekranuose. Kadre du samurajai stovi skirtingose uolėto šlaito pusėse, o tarp jų saulėlydžio šviesoje iškyla žydintis medis.'
    ],
    geometryNodes: {
      src: samuraiNodes,
      alt: 'Samurajų scenos „Geometry Nodes“ mazgų schema',
      description: 'Žolę kūriau procedūriškai su „Geometry Nodes“. Mazgais formavau stiebelius ir reguliavau jų storį, žolei pritaikiau spalvų gradientą. Imituodamas vėjo poveikį pridėjau stiebelių siūbavimą, kuris matomas visame šlaite.'
    },
    galleries: [
      {
        title: 'Scenos kompozicija',
        images: [{ src: samuraiScene, alt: 'Visa samurajų scenos kompozicija' }]
      }
    ]
  },
  {
    slug: 'papludimys',
    title: 'Paplūdimio scena',
    subtitle: 'Stilizuota 3D aplinka',
    category: 'scenes',
    tags: ['Blender', 'Geometry Nodes', 'Low-poly'],
    cover: { src: beachPoster, alt: 'Stilizuota pakrantė su bokšteliais, palapinėmis ir skėčiais' },
    video: { src: beachVideo, poster: beachPoster, label: 'Paplūdimio scenos vaizdo įrašas' },
    description: [
      'Šią „low-poly“ paplūdimio sceną kūriau praktikuodamasis su „Blender“ įrankiu „Geometry Nodes“.'
    ],
    geometryNodes: {
      src: beachNodes,
      alt: 'Paplūdimio scenos „Geometry Nodes“ mazgų schema',
      description: 'Mazgais sumodeliavau kelis scenos statinius ir nustačiau, kada objektai atsiranda ir kaip laikui bėgant keičiasi jų forma.'
    },
    galleries: []
  },
  {
    slug: 'pilies-scena',
    title: 'Pilies scena',
    subtitle: '3D interjeras',
    category: 'scenes',
    tags: ['Blender', '3D modeliavimas'],
    cover: { src: castleInterior, alt: 'Pilies puotų salė su ilgu stalu ir aukštais langais' },
    description: [
      'Visą stilizuotą pilies puotų salę sukūriau nuo nulio. Sumodeliavau visus scenos objektus, išdėsčiau baldus bei stalo detales ir sukūriau apšvietimą.',
      'Interjero kadre matyti, kaip šviesa išryškina puotos stalą ir salės detales. Apžvalgos vaizde matyti visos erdvės kompozicija.'
    ],
    galleries: [
      {
        title: 'Scenos apžvalga',
        images: [{ src: castleOverview, alt: 'Pilies salės modelis, matomas iš išorės' }]
      }
    ]
  },
  {
    slug: 'personazas',
    title: '3D personažas',
    subtitle: 'Pagrindinis žaidimo „Secrets“ antagonistas',
    category: 'characters',
    tags: ['Blender', '3D modeliavimas'],
    cover: { src: characterPose, alt: 'Žilaplaukio personažo modelis pakelta ranka', position: 'center 12%' },
    portrait: true,
    description: [
      'Nuo nulio sukūriau pagrindinį žaidimo „Secrets“ antagonistą. „Blender“ sumodeliavau personažą, sukūriau tekstūras ir skeletą, nustatiau viršūnių svorius bei paruošiau pozas.'
    ],
    galleries: [
      {
        title: 'Personažo modelis',
        images: [
          { src: characterPose, alt: 'Personažas pozoje pakelta ranka' },
          { src: characterModel, alt: 'Personažas neutralioje pozoje su matomu skeletu' }
        ]
      }
    ]
  },
  {
    slug: 'kiti-projektai',
    title: 'Teminės scenos ir 3D modeliai',
    subtitle: 'Studijų darbai',
    category: 'other',
    tags: ['Blender', '3D modeliavimas'],
    cover: { src: studyCamp, alt: 'Stilizuota miško stovykla su palapine ir laužaviete' },
    description: [
      'Studijų metu nuo nulio sukurti 3D modeliai ir kompozicijos. Miško stovyklos scenoje tyrinėjau objektų išdėstymą erdvėje, o atskiruose modeliuose eksperimentavau su formomis ir medžiagomis.'
    ],
    galleries: [
      {
        title: 'Objektų modeliai',
        images: [{ src: studyProps, alt: 'Studijų užduotims sukurtų objektų modelių rinkinys' }]
      }
    ]
  },
  {
    slug: 'logo-projektas',
    title: 'Asmeninis logotipas',
    subtitle: 'Vizualinis identitetas',
    category: 'other',
    tags: ['Logotipo dizainas'],
    cover: { src: logo, alt: 'Metalo tekstūros asmeninė monograma' },
    description: [
      'Šiai svetainei sukūriau Y2K estetikos monogramą. Norėjau elegantiško chromuoto logotipo, kuris derėtų prie minimalistinio svetainės dizaino.'
    ],
    galleries: []
  }
];

export function projectPath(slug) {
  return `/darbai/${slug}`;
}
