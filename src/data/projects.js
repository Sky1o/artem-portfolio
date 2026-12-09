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

export const projectCategories = ['games', 'scenes', 'characters', 'other'];

export const projects = [
  {
    slug: 'momentum',
    title: 'Momentum',
    subtitle: 'Lenktynių žaidimas',
    subtitleEn: 'Racing game',
    category: 'games',
    tags: ['Unity', 'Blender', 'Lygių dizainas'],
    cover: { src: momentumDesert, alt: 'Lenktynių trasa uolėtoje dykumoje', altEn: 'Racetrack in a rocky desert' },
    video: { src: momentumGameplay, poster: momentumRacing, label: '„Momentum“ žaidimo eiga', labelEn: 'Momentum gameplay' },
    description: [
      '„Momentum“ – mano pirmasis žaidimų kūrimo projektas. Atsakiau už visų lygių dizainą. Suprojektavau trasas, surinkau ir stilizavau žemėlapius „Unity“ variklyje. Reljefą nuo nulio sumodeliavau „Blender“. Didžiąją dalį aplinkos objektų parinkau iš nemokamų 3D modelių rinkinių.',
      'Labiausiai išskirčiau miško trasą, kuri driekiasi per didelį tiltą ir vingiuoja per kalnus.'
    ],
    descriptionEn: [
      'Momentum was my first game development project. I designed all the levels, planned the racetracks, and assembled and styled the maps in Unity. I modelled the terrain from scratch in Blender and used free 3D asset packs for most of the environment props.',
      'The forest track is my favourite. It crosses a large bridge and winds through the mountains.'
    ],
    galleries: [
      {
        title: 'Miško trasa',
        titleEn: 'Forest track',
        images: [
          { src: momentumForest, alt: 'Miško trasos vingiai šalia upės', altEn: 'Forest track winding beside the river' },
          { src: momentumForestView, alt: 'Miško aplinka ir tiltas iš kito rakurso', altEn: 'The forest and bridge seen from another angle' },
          { src: momentumRacing, alt: 'Automobilis miško trasoje', altEn: 'Car racing on the forest track', ratio: 1249 / 553 },
          { src: momentumForestMap, alt: 'Miško trasos planas iš viršaus', altEn: 'Overhead map of the forest track', ratio: 676 / 661 }
        ]
      },
      {
        title: 'Dykumos trasa',
        titleEn: 'Desert track',
        images: [
          { src: momentumDesert, alt: 'Dykumos trasos posūkiai tarp uolų', altEn: 'Desert track bends between rock formations', ratio: 1279 / 662 },
          { src: momentumDesertMap, alt: 'Dykumos trasos planas iš viršaus', altEn: 'Overhead map of the desert track', ratio: 734 / 623 }
        ]
      },
      {
        title: 'Žiemos trasa',
        titleEn: 'Winter track',
        images: [
          { src: momentumWinter, alt: 'Žiemos trasa prie užšalusios upės', altEn: 'Winter track beside a frozen river', ratio: 1316 / 784 },
          { src: momentumWinterView, alt: 'Žiemos trasos tiltas ir pastatai', altEn: 'Bridge and buildings on the winter track', ratio: 1312 / 788 },
          { src: momentumWinterMap, alt: 'Žiemos trasos planas iš viršaus', altEn: 'Overhead map of the winter track', ratio: 537 / 512 }
        ]
      },
      {
        title: 'Žaidimo meniu',
        titleEn: 'Game menu',
        images: [{ src: momentumMenu, alt: 'Automobilio pasirinkimo meniu', altEn: 'Car selection menu' }]
      }
    ]
  },
  {
    slug: 'secrets',
    title: 'Secrets',
    subtitle: 'Žaidimo aplinkos dizainas',
    subtitleEn: 'Game environment design',
    category: 'games',
    tags: ['Blender', '3D modeliavimas', 'Lygių dizainas'],
    cover: { src: lobby, alt: 'Darbo stalas ir įranga žaidimo „Secrets“ laboratorijoje', altEn: 'Workstation and equipment in the Secrets laboratory' },
    description: [
      '„Secrets“ žaidime robotas bando ištrūkti iš slaptos laboratorijos. Nuo nulio suprojektavau visą žaidimo žemėlapį, suplanavau laboratorijos erdves ir kūriau jų vizualinį stilių.',
      'Beveik visus aplinkos objektus sumodeliavau „Blender“. Kūriau baldus, laboratorijos įrangą ir smulkias interjero detales. Žaidimo animacijos sukurtos „Unity“.'
    ],
    descriptionEn: [
      'In Secrets, a robot tries to escape from a hidden laboratory. I designed the entire map from scratch, planned the laboratory spaces and developed their visual style.',
      'I modelled nearly all the environment assets in Blender, from furniture and laboratory equipment to smaller interior details. The game’s animations were made in Unity.'
    ],
    galleries: [
      {
        title: 'Žaidimo aplinka ir modeliai',
        titleEn: 'Game environment and assets',
        images: [
          { src: secretsGame, alt: 'Robotas laboratorijos patalpoje', altEn: 'Robot inside the laboratory' },
          { src: secretsRoom, alt: 'Laboratorijos patalpos išdėstymas', altEn: 'Laboratory room layout' },
          { src: secretsLab, alt: 'Laboratorijos darbo vietos ir baldai', altEn: 'Laboratory workstations and furniture' },
          { src: secretsModels, alt: 'Žaidimui sukurti baldų ir įrangos 3D modeliai', altEn: '3D furniture and equipment modelled for the game' }
        ]
      }
    ]
  },
  {
    slug: 'samurajai',
    title: 'Samurajų scena',
    titleEn: 'Samurai Scene',
    subtitle: '3D animacija dideliems ekranams',
    subtitleEn: '3D animation for large screens',
    category: 'scenes',
    tags: ['Blender', 'Geometry Nodes', '3D animacija'],
    cover: { src: samuraiPoster, alt: 'Du samurajai saulėlydyje po žydinčiu medžiu', altEn: 'Two samurai beneath a flowering tree at sunset' },
    video: { src: samuraiVideo, poster: samuraiPoster, label: 'Samurajų scenos animacija', labelEn: 'Samurai Scene animation' },
    description: [
      'Šią sceną nuo nulio sukūriau „Blender“ programoje. Animacija buvo skirta rodyti dideliuose ekranuose. Kadre du samurajai stovi skirtingose uolėto šlaito pusėse, o tarp jų saulėlydžio šviesoje iškyla žydintis medis.'
    ],
    descriptionEn: [
      'I built this scene from scratch in Blender for playback on large screens. Two samurai stand on opposite sides of a rocky slope, with a flowering tree between them in the sunset light.'
    ],
    geometryNodes: {
      src: samuraiNodes,
      alt: 'Samurajų scenos „Geometry Nodes“ mazgų schema',
      altEn: 'Blender Geometry Nodes graph for the Samurai Scene',
      description: 'Žolę kūriau procedūriškai su „Geometry Nodes“. Mazgais formavau stiebelius ir reguliavau jų storį, žolei pritaikiau spalvų gradientą. Imituodamas vėjo poveikį pridėjau stiebelių siūbavimą, kuris matomas visame šlaite.',
      descriptionEn: 'I created the grass procedurally with Geometry Nodes. I used the node graph to shape the blades, adjust their thickness and give the grass a colour gradient. I simulated the effect of wind so the blades sway across the slope.'
    },
    galleries: [
      {
        title: 'Scenos kompozicija',
        titleEn: 'Scene composition',
        images: [{ src: samuraiScene, alt: 'Visa samurajų scenos kompozicija', altEn: 'Full composition of the Samurai Scene' }]
      }
    ]
  },
  {
    slug: 'papludimys',
    title: 'Paplūdimio scena',
    titleEn: 'Beach Scene',
    subtitle: 'Stilizuota 3D aplinka',
    subtitleEn: 'Stylised 3D environment',
    category: 'scenes',
    tags: ['Blender', 'Geometry Nodes', 'Low-poly'],
    cover: { src: beachPoster, alt: 'Stilizuota pakrantė su bokšteliais, palapinėmis ir skėčiais', altEn: 'Stylised beach with lifeguard towers, tents and umbrellas' },
    video: { src: beachVideo, poster: beachPoster, label: 'Paplūdimio scenos vaizdo įrašas', labelEn: 'Beach Scene video' },
    description: [
      'Šią „low-poly“ paplūdimio sceną kūriau praktikuodamasis su „Blender“ įrankiu „Geometry Nodes“.'
    ],
    descriptionEn: ['I built this low-poly beach scene to practise using Geometry Nodes in Blender.'],
    geometryNodes: {
      src: beachNodes,
      alt: 'Paplūdimio scenos „Geometry Nodes“ mazgų schema',
      altEn: 'Blender Geometry Nodes graph for the Beach Scene',
      description: 'Mazgais sumodeliavau kelis scenos statinius ir nustačiau, kada objektai atsiranda ir kaip laikui bėgant keičiasi jų forma.',
      descriptionEn: 'I used nodes to model several structures and control when objects appear and how their shapes change over time.'
    },
    galleries: []
  },
  {
    slug: 'pilies-scena',
    title: 'Pilies scena',
    titleEn: 'Castle Hall',
    subtitle: '3D interjeras',
    subtitleEn: '3D interior',
    category: 'scenes',
    tags: ['Blender', '3D modeliavimas'],
    cover: { src: castleInterior, alt: 'Pilies puotų salė su ilgu stalu ir aukštais langais', altEn: 'Castle banquet hall with a long table and tall windows' },
    description: [
      'Visą stilizuotą pilies puotų salę sukūriau nuo nulio. Sumodeliavau visus scenos objektus, išdėsčiau baldus bei stalo detales ir sukūriau apšvietimą.',
      'Interjero kadre matyti, kaip šviesa išryškina puotos stalą ir salės detales. Apžvalgos vaizde matyti visos erdvės kompozicija.'
    ],
    descriptionEn: [
      'I created this stylised castle banquet hall from scratch. I modelled every object, arranged the furniture and table props, and lit the scene.',
      'The interior shot shows how the lighting picks out the banquet table and details of the hall. The wider view shows the layout of the entire room.'
    ],
    galleries: [
      {
        title: 'Scenos apžvalga',
        titleEn: 'Scene overview',
        images: [{ src: castleOverview, alt: 'Pilies salės modelis, matomas iš išorės', altEn: 'Castle hall model viewed from the outside' }]
      }
    ]
  },
  {
    slug: 'personazas',
    title: '3D personažas',
    titleEn: '3D Character',
    subtitle: 'Pagrindinis žaidimo „Secrets“ antagonistas',
    subtitleEn: 'Main antagonist in Secrets',
    category: 'characters',
    tags: ['Blender', '3D modeliavimas'],
    cover: { src: characterPose, alt: 'Žilaplaukio personažo modelis pakelta ranka', altEn: 'White-haired character model with one hand raised', position: 'center 12%' },
    portrait: true,
    description: [
      'Nuo nulio sukūriau pagrindinį žaidimo „Secrets“ antagonistą. „Blender“ sumodeliavau personažą, sukūriau tekstūras ir skeletą, nustatiau viršūnių svorius bei paruošiau pozas.'
    ],
    descriptionEn: [
      'I created the main antagonist for Secrets from scratch. In Blender, I modelled and textured the character, built the rig, painted the skin weights and posed the model.'
    ],
    galleries: [
      {
        title: 'Personažo modelis',
        titleEn: 'Character model',
        images: [
          { src: characterPose, alt: 'Personažas pozoje pakelta ranka', altEn: 'Character posing with one hand raised' },
          { src: characterModel, alt: 'Personažas neutralioje pozoje su matomu skeletu', altEn: 'Character in a neutral pose with the rig visible' }
        ]
      }
    ]
  },
  {
    slug: 'kiti-projektai',
    title: 'Teminės scenos ir 3D modeliai',
    titleEn: 'Themed Scenes and 3D Models',
    subtitle: 'Studijų darbai',
    subtitleEn: 'Coursework',
    category: 'other',
    tags: ['Blender', '3D modeliavimas'],
    cover: { src: studyCamp, alt: 'Stilizuota miško stovykla su palapine ir laužaviete', altEn: 'Stylised forest camp with a tent and campfire pit' },
    description: [
      'Studijų metu nuo nulio sukurti 3D modeliai ir kompozicijos. Miško stovyklos scenoje tyrinėjau objektų išdėstymą erdvėje, o atskiruose modeliuose eksperimentavau su formomis ir medžiagomis.'
    ],
    descriptionEn: [
      'I built these 3D models and scenes from scratch for my coursework. The forest camp is an exercise in arranging objects in a scene. In the individual models, I experimented with shapes and materials.'
    ],
    galleries: [
      {
        title: 'Objektų modeliai',
        titleEn: 'Prop models',
        images: [{ src: studyProps, alt: 'Studijų užduotims sukurtų objektų modelių rinkinys', altEn: 'Collection of prop models made for coursework' }]
      }
    ]
  },
  {
    slug: 'logo-projektas',
    title: 'Asmeninis logotipas',
    titleEn: 'Personal Logo',
    subtitle: 'Vizualinis identitetas',
    subtitleEn: 'Visual identity',
    category: 'other',
    tags: ['Logotipo dizainas'],
    cover: { src: logo, alt: 'Metalo tekstūros asmeninė monograma', altEn: 'Personal monogram with a chrome finish' },
    description: [
      'Šiai svetainei sukūriau Y2K estetikos monogramą. Norėjau elegantiško chromuoto logotipo, kuris derėtų prie minimalistinio svetainės dizaino.'
    ],
    descriptionEn: [
      'I designed a Y2K-inspired monogram for this site. I wanted a refined chrome logo that would sit comfortably with the site’s minimalist design.'
    ],
    galleries: []
  }
];

const englishTags = {
  'Lygių dizainas': 'Level design',
  '3D modeliavimas': '3D modelling',
  '3D animacija': '3D animation',
  'Logotipo dizainas': 'Logo design'
};

const englishProjects = projects.map((project) => ({
  ...project,
  title: project.titleEn ?? project.title,
  subtitle: project.subtitleEn,
  description: project.descriptionEn,
  tags: project.tags.map((tag) => englishTags[tag] ?? tag),
  cover: { ...project.cover, alt: project.cover.altEn },
  video: project.video && { ...project.video, label: project.video.labelEn },
  geometryNodes: project.geometryNodes && {
    ...project.geometryNodes,
    alt: project.geometryNodes.altEn,
    description: project.geometryNodes.descriptionEn
  },
  galleries: project.galleries.map((gallery) => ({
    ...gallery,
    title: gallery.titleEn,
    images: gallery.images.map((image) => ({ ...image, alt: image.altEn }))
  }))
}));

export const projectsByLanguage = { lt: projects, en: englishProjects };

export function projectPath(slug) {
  return `/darbai/${slug}`;
}
