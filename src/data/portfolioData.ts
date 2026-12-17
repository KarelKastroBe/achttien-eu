export type ProjectFilterCategory = 'alles' | 'web' | 'branding' | 'campagnes';
export type ItemCategory = Exclude<ProjectFilterCategory, 'alles'> | 'collectief';

export interface CaseStudySection {
  heading: string;
  paragraphs: string[];
}

export interface CaseStudyGalleryItem {
  url: string;
  alt: string;
  caption: string;
  layout: 'wide' | 'square' | 'tall';
}

export interface CaseStudyVideo {
  title: string;
  caption: string;
  durationSec: number;
  posterUrl: string;
  slides: {
    imageUrl: string;
    kicker: string;
    headline: string;
  }[];
}

export interface CaseStudyContent {
  lead: string;
  tags: string[];
  sections: CaseStudySection[];
  pullQuote: {
    title: string;
    body: string;
    variant: 'mint' | 'cobalt';
  };
  gallery: CaseStudyGalleryItem[];
  video: CaseStudyVideo;
}

export interface PortfolioItem {
  id: string;
  category: ItemCategory;
  title: string;
  tag: string;
  displayLabel: string;
  summary: string;
  year: string;
  client: string;
  disciplines: string[];
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
  shapeClass: string;
  staggerClass?: string;
  isDuotone?: boolean;
  duotoneVariant?: 'bram' | 'lotte';
  calloutBefore?: {
    title: string;
    body: string;
    variant: 'mint';
    icon?: string;
  };
  calloutAfter?: {
    title: string;
    body: string;
    variant: 'cobalt';
  };
  caseStudy?: CaseStudyContent;
}

export const BLENDER_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCEbqp3Qo0B2iIGzoKE80PT1Zcgi8CkVFMIj6rTKrOdya2_enqe064nqelOcP8iJnvYXwzI8nkKmb_OTK_mBdjWLdWNYc8XSBwaiNErum_aQzdwMAPaj61-JL8dd-LZtIE43lpJZiukqIcWhG520-ycYbSoHC-Gq3CYz1DjdNhhwfEti4hpK3EYYFYGWfVj-uLrRjHJ9TitaVaaymKYLN1MiT6v9v5a-oImkrXZVuFAlNd0Rc_bV5E7Pg';

const GALLERY_RISO_SPREAD =
  `${import.meta.env.BASE_URL}src/assets/images/gallery_riso_print_spread_1797498218521.jpg`;
const GALLERY_DIGITAL_STUDIO =
  `${import.meta.env.BASE_URL}src/assets/images/gallery_digital_product_studio_1797498217214.jpg`;
const GALLERY_URBAN_CAMPAIGN =
  `${import.meta.env.BASE_URL}src/assets/images/gallery_urban_poster_campaign_1797498218937.jpg`;

const IMG_KINETIK =
  'https://lh3.googleusercontent.com/aida/ALJJyrAt414he_hVuVvqi_htACtsHutnIxbYF03-KOGafGxy0LSTFklbHzhmxrLhb2cXiiyYB2L_1cQ3wpJwJNPkuSRB_WFvWEtxfjZnu5wMK5Mu2b0ZoTFtsxQzJSLhHhDaYgNtYYY7NwIOk7FleV217shF8FKNvzXDIF4nUK0QFwVI0gqey1vCNvz31LmWKn8Rz_a5KZEHJb_7GM4IRIvchgRoLJHhdUfSEmAECmjc6LhOllZqlx92yICRj61f5xYOPQ';
const IMG_SAPPIG =
  'https://lh3.googleusercontent.com/aida/ALJJyrDMUeODZmxUYq1flOAJylkWSOyxJDEvopDFsEHMt4bEzo2Ff9CX0mb4b_pZ43pnIJoa_q0GqczWA9LJssZnpmOcNhvaBZzBUN55Fb3JvXPaXUt5fsu3CYQLlE9WTblBK1fkZV_6Q3sxDtpQcKxLCF0qSmdt6MV6ZkKzzc_R_6nyvliXWQSbaAZtx8kkfjYMiWi6F77m2SBw5e0NKr756he-EmYKFnTruopShi4dqwd6JiY1KpJGpxunEwux6tOl';
const IMG_VONDEL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBULv_jLEP4hT7Ts3Xa7UanXmdWX5YIdE2-tyBqvNYHTXXmdM07yH5RGK1l2CxCA6uPtjCgKeT7UD4PvtatjQUiEUEIbaOKoyVRslbRnJg22j6WHcbEuQeowBwsRIIqbij_K5Ni114g7stmquCmwe9gQLstk_zGNnzIYd2swjTF3Iwmgewh8V2r-2Js4V1kbyUJtSMKdi2PrQGGfEZB48JQCdWR4qVJ_fzs7SuiEuNHkRiK9pS_E1a2YQ';
const IMG_MOKKA =
  'https://lh3.googleusercontent.com/aida/ALJJyrB3OC4UwIOxYGAYCqA9PtX2k9QAbaCGJtmUUZ2BaHrTica6OhZLxSiYm1Hk4vwNIB-GzzCd_B5ISJbob_HUvklOTsKZ4caEHWGLBbzDvBFrihAoDi0K_6eZ_oCy_E64OQdN6VjBNOS7ZhoRH3BM8sQjVcT9174-XS7Pbghu1HZxppote7bTBeGgZfcFSHjYAahlogYx4SVHFWi1SimALlwf6Z_Ed_JaQj0Gth6ywe0MuWh-TJWrbQqCnh8xHDvo';
const IMG_KUNSTHAL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD0znkoJ50fBGvp1-UjVpp6iEVAaSLEsUNKkDIX2SR7UBWh_dcSVNnZafde1UNpyRXABCfuSIhNto3YfNqESAaRl6t0g44CYQFG0Qmf5bByb6YtooKZDsKQm_Hw47jF3mxQsFYEMBB7n7uupPxg30Nzao0xDSaz-HpCIDuJFDapQjGyU9x9JKq5ippbw4gpsbwhmY1gKu0jPEZ5r8vzFDWs-HbE6geKM6hzsosQ2JA1vZHLAbK3uSR7nn6px81mxw';
const IMG_BLOK =
  'https://lh3.googleusercontent.com/aida/ALJJyrBysYIj0g7azilGCgO4KnsLTN50rMHUXOtXUSczSRl7lmlEwmOJbMdONn07uG19vxmpS8EAWYo0kFdbh1a-bcc9tj3iG3sJpIn4gwdNrGmTbbxz1cM23jvNJaejshyHqorJQB2CitLUgI0krCjAqarTQs8RO9y9EhjUHw10J68nYKyjqppQb8jVlHnyWQVB3Ur09371LmSos7kzqbr85X-ifqFfmKq-gz1YF6voveqLQaxWj66CJkm1i5HYPw';

export const BLEND_RECIPES: string[] = [
  'Vers geblend: 2 delen strategie + 1 scheut eigenwijs',
  'Mix compleet: Kobaltblauw lef met mintgroene scherpte',
  'Nieuwe batch: Digitaal vakwerk zonder saaie poeha',
  'Straffe blend: Collage-energie recht uit de studio',
];

export interface HeroBlendBatch {
  projectIds: [string, string, string];
  words: [string, string, string];
}

export const HERO_BLEND_BATCHES: HeroBlendBatch[] = [
  {
    projectIds: ['kinetik-studio', 'sappig-festival', 'mokka-club'],
    words: ['IDEEËN', 'BRANDING', 'WEB'],
  },
  {
    projectIds: ['kunsthal-open', 'vondel-cultuur-app', 'blok-meubels'],
    words: ['CAMPAGNES', 'APPS', 'LEF'],
  },
  {
    projectIds: ['marie-wynants', 'toon-ingels', 'karel-strosse'],
    words: ['COLLECTIEF', 'CREATIE', 'MIX'],
  },
  {
    projectIds: ['blok-meubels', 'vondel-cultuur-app', 'kunsthal-open'],
    words: ['STRATEGIE', 'COLLAGE', 'STIJL'],
  },
];

export const FILTER_OPTIONS: { id: ProjectFilterCategory; label: string }[] = [
  { id: 'alles', label: 'Alles' },
  { id: 'web', label: 'Web & Apps' },
  { id: 'branding', label: 'Branding' },
  { id: 'campagnes', label: 'Campagnes' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'kinetik-studio',
    category: 'branding',
    title: 'Kinetik Studio',
    tag: 'Branding',
    displayLabel: 'Branding',
    summary:
      'Eigenwijze riso-identiteit, posterserie en tactiel drukwerk voor een bewegingslab.',
    year: '2026',
    client: 'Kinetik Bewegingslab',
    disciplines: ['Visuele identiteit', 'Riso-drukwerk', 'Posterserie'],
    imageUrl: IMG_KINETIK,
    imageAlt: 'Kinetik Studio branding posters en drukwerk',
    aspectClass: 'aspect-[3/4]',
    shapeClass: 'rounded-md',
    caseStudy: {
      lead: 'Hoe geef je een experimenteel bewegingslab een merkidentiteit die zelfs op papier lijkt te trillen? Met scherp gedoseerde typografie, tastbaar riso-drukwerk en een ritme dat niet stilzit.',
      tags: ['Branding', 'Visuele identiteit', 'Riso-drukwerk', 'Posterserie'],
      sections: [
        {
          heading: 'De uitdaging',
          paragraphs: [
            'Kinetik Studio brengt dansers, ontwerpers en fysiotherapeuten samen rond één vraag: hoe beweegt het lichaam in een steeds digitalere wereld? Hun oude uitstraling voelde te klinisch en deed geen recht aan de rauwe, speelse energie op de vloer.',
            'We gingen op zoek naar een visueel systeem dat zowel in de straat als in de studio direct herkenbaar is, zonder ooit in voorspelbare sportclichés te vervallen.',
          ],
        },
        {
          heading: 'De straffe blend',
          paragraphs: [
            'We ontwikkelden een modulair typografisch raster geïnspireerd op bewegingsnotatie en overdruk in risografie. Door kobaltblauw en fris mintgroen bewust licht te laten verschuiven, krijgt elke poster een eigen spanning en diepte.',
            'Van visitekaartjes op ongestreken katoenpapier tot genummerde zaalaffiches en digitale motion-loops: elk dragerformaat spreekt dezelfde directe, ritmische taal.',
          ],
        },
      ],
      pullQuote: {
        title: 'Geen statisch logo, maar een levend ritme',
        body: 'Binnen 8 weken na de lancering groeide het aantal workshop-inschrijvingen met 64% en werden de eerste twee posterreeksen volledig uitverkocht.',
        variant: 'mint',
      },
      gallery: [
        {
          url: GALLERY_RISO_SPREAD,
          alt: 'Overzicht van riso-drukwerk, kaarten en posters voor Kinetik Studio',
          caption: 'Tactiele drukwerkset in tweekleuren risografie op zwaar katoenpapier.',
          layout: 'wide',
        },
        {
          url: IMG_KINETIK,
          alt: 'Kinetik Studio affiches in detail',
          caption: 'Posterserie met overlappende lettervormen voor het voorjaarsprogramma.',
          layout: 'tall',
        },
        {
          url: GALLERY_URBAN_CAMPAIGN,
          alt: 'Buitenposters van de identiteit in de stad',
          caption: 'Straatbeeld en wildplakreeks rond culturele hotspots.',
          layout: 'square',
        },
      ],
      video: {
        title: 'Kinetik Studio — Identity Motion Reel',
        caption: 'Korte showreel met kinetische typografie, overdruk-overgangen en posters in beweging.',
        durationSec: 15,
        posterUrl: GALLERY_RISO_SPREAD,
        slides: [
          {
            imageUrl: IMG_KINETIK,
            kicker: '01 · Visuele identiteit',
            headline: 'Typografie die nooit stilstaat',
          },
          {
            imageUrl: GALLERY_RISO_SPREAD,
            kicker: '02 · Riso-drukwerk',
            headline: 'Kobalt & mint in twee lagen',
          },
          {
            imageUrl: GALLERY_URBAN_CAMPAIGN,
            kicker: '03 · In de stad',
            headline: 'Van studio naar straatbeeld',
          },
        ],
      },
    },
  },
  {
    id: 'sappig-festival',
    category: 'campagnes',
    title: 'Sappig Festival',
    tag: 'Campagnes',
    displayLabel: 'Campagnes',
    summary:
      'Zomerse campagne vol collage-energie, buitenreclame en festivalmerchandise.',
    year: '2026',
    client: 'Sappig Open Air',
    disciplines: ['Campagnebeeld', 'Buitenreclame', 'Merchandise'],
    imageUrl: IMG_SAPPIG,
    imageAlt: 'Sappig Festival visuele campagne',
    aspectClass: 'aspect-square',
    shapeClass: 'rounded-full',
    staggerClass: 'lg:mt-gutter-xl',
    caseStudy: {
      lead: 'Een driedaags zomerfestival verdient geen brave line-upposter. Voor Sappig Festival bouwden we een explosieve collagecampagne die de hele stad in beweging zette.',
      tags: ['Campagnes', 'Campagnebeeld', 'Buitenreclame', 'Merchandise'],
      sections: [
        {
          heading: 'De uitdaging',
          paragraphs: [
            'Met tientallen zomerfestivals op de kalender moest Sappig Open Air in één oogopslag opvallen tussen de visuele ruis op sociale media én op abri’s in de binnenstad.',
            'De organisatie zocht een herkenbare beeldtaal die de mix van elektronische muziek, lokale foodtrucks en ongedwongen zomersfeer meteen voelbaar maakte.',
          ],
        },
        {
          heading: 'De straffe blend',
          paragraphs: [
            'We knipten, plakten en combineerden analoge fotoprints met felle kleurvlakken en uitgesproken display-typografie. Zo ontstond een campagnesysteem waarmee de organisatie moeiteloos tientallen artiestenkaarten, stories en posters kon genereren.',
            'Op het festivalterrein zelf trokken we de lijn door in bewegwijzering, herbruikbare bekers en een gelimiteerde merch-collectie.',
          ],
        },
      ],
      pullQuote: {
        title: 'Uitverkocht in 11 dagen',
        body: 'De volledige eerste editie ging ruim voor de zomer over de toonbank, gedragen door een organische deelgolf op Instagram.',
        variant: 'cobalt',
      },
      gallery: [
        {
          url: GALLERY_URBAN_CAMPAIGN,
          alt: 'Sappig Festival buitenposters in de stad',
          caption: 'Affiches in het straatbeeld: maximaal contrast op zonnig beton.',
          layout: 'wide',
        },
        {
          url: IMG_SAPPIG,
          alt: 'Sappig Festival kernbeeld',
          caption: 'Het centrale campagnebeeld voor socials, tickets en polsbandjes.',
          layout: 'square',
        },
        {
          url: GALLERY_RISO_SPREAD,
          alt: 'Gedrukte festivalgids en kaarten',
          caption: 'Drukwerk, programmafolders en verzamelkaarten voor de line-up.',
          layout: 'square',
        },
      ],
      video: {
        title: 'Sappig Festival — Campagne Teaser',
        caption: 'Snelle collage-montage gebruikt voor de line-up drop en ticketlancering.',
        durationSec: 15,
        posterUrl: IMG_SAPPIG,
        slides: [
          {
            imageUrl: IMG_SAPPIG,
            kicker: '01 · Line-up drop',
            headline: 'Zomer in volle collage-energie',
          },
          {
            imageUrl: GALLERY_URBAN_CAMPAIGN,
            kicker: '02 · Buitenreclame',
            headline: 'Niet te missen op elke hoek',
          },
          {
            imageUrl: GALLERY_RISO_SPREAD,
            kicker: '03 · Merch & print',
            headline: 'Tastbare herinneringen aan de zomer',
          },
        ],
      },
    },
  },
  {
    id: 'vondel-cultuur-app',
    category: 'web',
    title: 'Vondel Cultuur App',
    tag: 'Web & Apps',
    displayLabel: 'Web & Apps',
    summary:
      'Een speelse stads-app die verborgen exposities, filmavonden en live muziek in één oogopslag serveert.',
    year: '2026',
    client: 'Stichting Vondel Cultuur',
    disciplines: ['Productontwerp', 'iOS & Android UI', 'Motion'],
    imageUrl: IMG_VONDEL,
    imageAlt: 'Vondel Cultuur App op smartphone',
    aspectClass: 'aspect-[4/3]',
    shapeClass: 'rounded-md',
    calloutBefore: {
      title: '100% vers geblend',
      body: 'Geen saaie templates, alleen scherp digitaal werk met karakter.',
      variant: 'mint',
      icon: 'auto_awesome',
    },
    caseStudy: {
      lead: 'De beste concerten, expo’s en filmavonden ontdek je meestal pas de dag erna. Met de Vondel Cultuur App maakten we een zakgids die aanvoelt als een tip van je best geïnformeerde vriend.',
      tags: ['Web & Apps', 'Productontwerp', 'iOS & Android UI', 'Motion'],
      sections: [
        {
          heading: 'De uitdaging',
          paragraphs: [
            'Kleine cultuurhuizen en onafhankelijke makers hebben zelden het budget om op te boksen tegen grote ticketplatformen. Tegelijk raken bezoekers verdwaald in eindeloze kalenderlijsten zonder persoonlijkheid.',
            'We kregen de opdracht om een mobiele ervaring te ontwerpen die sneller filtert op stemming en buurt, én het eigenzinnige karakter van elk cultuurhuis overeind houdt.',
          ],
        },
        {
          heading: 'De straffe blend',
          paragraphs: [
            'We ontwierpen een intuïtieve kaart- en lijstinterface met directe duimbediening, duidelijke typografische hiërarchie en subtiele micro-animaties bij het bewaren van favorieten.',
            'Het resultaat is een app die in twee tikken een complete avond uit samenstelt — inclusief wandelroute, laatste tickets en achtergrondverhalen van de makers.',
          ],
        },
      ],
      pullQuote: {
        title: 'Van agenda naar ontdekkingstocht',
        body: 'Gemiddeld bewaren gebruikers 4,2 evenementen per week en komen 71% van de bezoekers maandelijks terug.',
        variant: 'mint',
      },
      gallery: [
        {
          url: GALLERY_DIGITAL_STUDIO,
          alt: 'Vondel Cultuur App op laptop en smartphone in de studio',
          caption: 'Web- en app-ecosysteem op één modulair design system.',
          layout: 'wide',
        },
        {
          url: IMG_VONDEL,
          alt: 'Close-up van de Vondel Cultuur App interface',
          caption: 'Heldere dag- en avondkaarten met directe ticketkoppeling.',
          layout: 'square',
        },
        {
          url: GALLERY_URBAN_CAMPAIGN,
          alt: 'Lanceringscampagne voor de cultuur-app',
          caption: 'QR-posters bij deelnemende cinema’s en galeries.',
          layout: 'square',
        },
      ],
      video: {
        title: 'Vondel Cultuur App — Product Walkthrough',
        caption: 'Overzicht van de flows, transitie-animaties en het ontwerp van de cultuurgids.',
        durationSec: 15,
        posterUrl: GALLERY_DIGITAL_STUDIO,
        slides: [
          {
            imageUrl: IMG_VONDEL,
            kicker: '01 · Mobiele ervaring',
            headline: 'Cultuurtips in twee tikken',
          },
          {
            imageUrl: GALLERY_DIGITAL_STUDIO,
            kicker: '02 · Design System',
            headline: 'Naadloos tussen web en app',
          },
          {
            imageUrl: GALLERY_URBAN_CAMPAIGN,
            kicker: '03 · Lancering',
            headline: 'Direct gekoppeld aan de stad',
          },
        ],
      },
    },
  },
  {
    id: 'mokka-club',
    category: 'branding',
    title: 'Mokka Club',
    tag: 'Branding',
    displayLabel: 'Branding',
    summary:
      'Verpakkingsontwerp en sticker-systeem voor ambachtelijke cold brew blikjes.',
    year: '2025',
    client: 'Mokka Club Roasters',
    disciplines: ['Packaging', 'Illustratie', 'Sticker-systeem'],
    imageUrl: IMG_MOKKA,
    imageAlt: 'Mokka Club blikjes verpakkingsontwerp',
    aspectClass: 'aspect-square',
    shapeClass: 'rounded-md',
    staggerClass: 'lg:-mt-gutter-lg',
    caseStudy: {
      lead: 'Koude koffie verdient meer dan een bruin craft-etiket. Voor Mokka Club creëerden we een brutaal blik- en stickersysteem dat uit elke koeltoog springt.',
      tags: ['Branding', 'Packaging', 'Illustratie', 'Sticker-systeem'],
      sections: [
        {
          heading: 'De uitdaging',
          paragraphs: [
            'Mokka Club brandt kleine, seizoensgebonden batches single-origin cold brew. Omdat de smaken elk kwartaal wisselen, was een traditionele voorgedrukte bliklijn te duur en te traag.',
            'Er was nood aan een slimme, schaalbare verpakkingsarchitectuur die er toch uitziet als een verzamelobject.',
          ],
        },
        {
          heading: 'De straffe blend',
          paragraphs: [
            'We ontwierpen een strak basisblik gecombineerd met verwisselbare, gestanste smaakstickers vol karakteristieke typografie en smaaknotities. Zo kan elke nieuwe oogst in enkele dagen de winkel in.',
            'Rond de blikjes bouwden we ook de verzenddozen, tapkraan-badges en speelse raamstickers voor koffiebars.',
          ],
        },
      ],
      pullQuote: {
        title: 'Klaar voor elke nieuwe batch',
        body: 'Mokka Club ligt intussen in meer dan 90 speciaalzaken en koffiebars, met 40% lagere drukkosten per seizoenseditie.',
        variant: 'cobalt',
      },
      gallery: [
        {
          url: IMG_MOKKA,
          alt: 'Mokka Club cold brew blikjes',
          caption: 'De kernreeks blikjes met hoog contrast en directe smaakcodering.',
          layout: 'wide',
        },
        {
          url: GALLERY_RISO_SPREAD,
          alt: 'Sticker- en kaartensysteem voor Mokka Club',
          caption: 'Gestanste smaakstickers en proefkaarten voor barista’s.',
          layout: 'square',
        },
        {
          url: GALLERY_DIGITAL_STUDIO,
          alt: 'Digitale lookbook en groothandelspagina',
          caption: 'Online bestelplatform voor horecapartners.',
          layout: 'square',
        },
      ],
      video: {
        title: 'Mokka Club — Packaging & Sticker System',
        caption: 'Korte productreel met de blikjes, seizoensstickers en merkwereld.',
        durationSec: 15,
        posterUrl: IMG_MOKKA,
        slides: [
          {
            imageUrl: IMG_MOKKA,
            kicker: '01 · Packaging',
            headline: 'Cold brew met karakter',
          },
          {
            imageUrl: GALLERY_RISO_SPREAD,
            kicker: '02 · Sticker-systeem',
            headline: 'Flexibel voor elke nieuwe oogst',
          },
          {
            imageUrl: GALLERY_DIGITAL_STUDIO,
            kicker: '03 · Groothandel',
            headline: 'Van branderij tot koeltoog',
          },
        ],
      },
    },
  },
  {
    id: 'kunsthal-open',
    category: 'campagnes',
    title: 'Kunsthal Open',
    tag: 'Campagnes',
    displayLabel: 'Campagnes',
    summary:
      'Straatcampagne en buitenposters die voorbijgangers midden in de stad stil laten staan.',
    year: '2025',
    client: 'Kunsthal Rotterdam',
    disciplines: ['Straatcampagne', 'OOH Posters', 'Art Direction'],
    imageUrl: IMG_KUNSTHAL,
    imageAlt: 'Kunsthal Open straatcampagne',
    aspectClass: 'aspect-[3/4]',
    shapeClass: 'rounded-md',
    staggerClass: 'lg:mt-gutter-xl',
    caseStudy: {
      lead: 'Tijdens Kunsthal Open worden de deuren wijd opengezet voor een nieuw publiek. Onze straatcampagne bracht die open blik rechtstreeks naar de muren, pleinen en tramhaltes.',
      tags: ['Campagnes', 'Straatcampagne', 'OOH Posters', 'Art Direction'],
      sections: [
        {
          heading: 'De uitdaging',
          paragraphs: [
            'Museumposters spreken vaak vooral mensen aan die toch al regelmatig naar tentoonstellingen gaan. Voor Kunsthal Open wilden we juist voorbijgangers raken die normaal niet zomaar binnenstappen.',
            'De campagne moest tegelijk artistiek gelaagd én ontwapenend toegankelijk zijn — leesbaar vanaf de overkant van de straat.',
          ],
        },
        {
          heading: 'De straffe blend',
          paragraphs: [
            'We ontwierpen een modulaire reeks van twaalf affiches die naast elkaar een grafisch landschap vormen. Grote geometrische uitsneden, directe vragen en onverwachte kleurcombinaties nodigen uit om even stil te staan.',
            'Digitale schermen in het openbaar vervoer versterkten de statische muren met ritmische, kortgekapte motion-loops.',
          ],
        },
      ],
      pullQuote: {
        title: 'Recordopkomst tijdens het openingsweekend',
        body: 'Ruim 14.000 bezoekers vonden de weg naar Kunsthal Open, waarvan 38% voor het eerst binnenstapte.',
        variant: 'mint',
      },
      gallery: [
        {
          url: GALLERY_URBAN_CAMPAIGN,
          alt: 'Kunsthal Open posterwand op een plein',
          caption: 'Wildplak-installatie waar losse affiches samensmelten tot één muurwerk.',
          layout: 'wide',
        },
        {
          url: IMG_KUNSTHAL,
          alt: 'Kunsthal Open hoofdposter in detail',
          caption: 'Hoofdaffiche met gelaagde typografie en krachtig kleurkader.',
          layout: 'tall',
        },
        {
          url: GALLERY_RISO_SPREAD,
          alt: 'Bezoekersgids en ansichtkaarten',
          caption: 'Gedrukte zaalgids en verzamelkaarten in de museumshop.',
          layout: 'square',
        },
      ],
      video: {
        title: 'Kunsthal Open — Street & Motion Loop',
        caption: 'Sfeerbeeld van de buitenposters en geanimeerde stadsborden.',
        durationSec: 15,
        posterUrl: GALLERY_URBAN_CAMPAIGN,
        slides: [
          {
            imageUrl: GALLERY_URBAN_CAMPAIGN,
            kicker: '01 · Straatbeeld',
            headline: 'Twaalf posters, één visueel ritme',
          },
          {
            imageUrl: IMG_KUNSTHAL,
            kicker: '02 · Art Direction',
            headline: 'Gelaagd en direct leesbaar',
          },
          {
            imageUrl: GALLERY_RISO_SPREAD,
            kicker: '03 · Print & gids',
            headline: 'Doorgetrokken tot in de zaal',
          },
        ],
      },
    },
  },
  {
    id: 'blok-meubels',
    category: 'web',
    title: 'Blok Meubels',
    tag: 'Web & Apps',
    displayLabel: 'Web & Apps',
    summary:
      'Interactieve 3D-configurator en webshop voor modulair design.',
    year: '2026',
    client: 'Blok Studio',
    disciplines: ['3D Configurator', 'E-commerce', 'Design System'],
    imageUrl: IMG_BLOK,
    imageAlt: 'Blok Meubels modulaire stoel',
    aspectClass: 'aspect-[4/3]',
    shapeClass: 'rounded-md',
    calloutAfter: {
      title: '18+ ideeën per uur',
      body: 'Van snelle schets tot live digitaal product — altijd met lef.',
      variant: 'cobalt',
    },
    caseStudy: {
      lead: 'Modulair meubelontwerp vraagt om een digitale winkel waarin je zelf kunt bouwen, schuiven en combineren — zonder keuzestress en met de tactiliteit van een showroom.',
      tags: ['Web & Apps', '3D Configurator', 'E-commerce', 'Design System'],
      sections: [
        {
          heading: 'De uitdaging',
          paragraphs: [
            'Met honderden mogelijke combinaties van modules, stoffen en kleuren raakten klanten op de oude webshop snel het overzicht kwijt. Bestellingen bleven hangen in e-mailverkeer met de showroom.',
            'Blok Studio vroeg ons een vlaggenschip-webshop te ontwerpen die de eenvoud van hun meubels vertaalt naar een speelse, razendsnelle configurator.',
          ],
        },
        {
          heading: 'De straffe blend',
          paragraphs: [
            'We bouwden een rustig, architecturaal canvas waarop de meubels en materialen alle ruimte krijgen. Met één klik wissel je bekleding, zie je direct de levertijd en prijs, en bewaar je jouw opstelling om thuis te bespreken.',
            'Het onderliggende design system koppelt editorial verhalen moeiteloos aan conversiegerichte productpagina’s.',
          ],
        },
      ],
      pullQuote: {
        title: 'Van inspiratie naar directe bestelling',
        body: 'De online conversie op modulaire opstellingen verdubbelde binnen drie maanden na livegang.',
        variant: 'cobalt',
      },
      gallery: [
        {
          url: GALLERY_DIGITAL_STUDIO,
          alt: 'Blok Meubels webshop en configurator op laptop en mobiel',
          caption: 'Responsieve configurator ontworpen voor zowel desktop als tablet in de showroom.',
          layout: 'wide',
        },
        {
          url: IMG_BLOK,
          alt: 'Blok Meubels modulaire stoel in detail',
          caption: 'Rijke productfotografie met directe stalen- en kleurkeuze.',
          layout: 'square',
        },
        {
          url: GALLERY_RISO_SPREAD,
          alt: 'Stalenboek en gedrukte catalogus',
          caption: 'Fysieke stalenkit die naadloos aansluit op de digitale configuratie.',
          layout: 'square',
        },
      ],
      video: {
        title: 'Blok Meubels — Configurator Showcase',
        caption: 'Demonstratie van de interactieve opstellingen, kleurwissels en checkout-flow.',
        durationSec: 15,
        posterUrl: GALLERY_DIGITAL_STUDIO,
        slides: [
          {
            imageUrl: IMG_BLOK,
            kicker: '01 · Modulair design',
            headline: 'Bouw jouw eigen opstelling',
          },
          {
            imageUrl: GALLERY_DIGITAL_STUDIO,
            kicker: '02 · Webshop & 3D',
            headline: 'Direct prijs, kleur en levertijd',
          },
          {
            imageUrl: GALLERY_RISO_SPREAD,
            kicker: '03 · Showroom & print',
            headline: 'Digitaal en tactiel in balans',
          },
        ],
      },
    },
  },
];

export const COLLECTIVE_MEMBERS: PortfolioItem[] = [
  {
    id: 'marie-wynants',
    category: 'collectief',
    title: 'Marie Wynants',
    tag: 'Het Collectief',
    displayLabel: 'Achttien',
    summary: 'Lid van Achttien Creatief Collectief.',
    year: 'Achttien',
    client: 'Achttien Collectief',
    disciplines: ['Creatief Collectief', 'Concept & Creatie'],
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/Marie_888952ce.gif`,
    imageAlt: 'Portret van Marie Wynants',
    aspectClass: 'aspect-square',
    shapeClass: 'rounded-md',
  },
  {
    id: 'toon-ingels',
    category: 'collectief',
    title: 'Toon Ingels',
    tag: 'Het Collectief',
    displayLabel: 'Achttien',
    summary: 'Lid van Achttien Creatief Collectief.',
    year: 'Achttien',
    client: 'Achttien Collectief',
    disciplines: ['Creatief Collectief', 'Concept & Creatie'],
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/Toon_1e2d1b63.gif`,
    imageAlt: 'Portret van Toon Ingels',
    aspectClass: 'aspect-square',
    shapeClass: 'rounded-md',
  },
  {
    id: 'karel-strosse',
    category: 'collectief',
    title: 'Karel Strosse',
    tag: 'Het Collectief',
    displayLabel: 'Achttien',
    summary: 'Lid van Achttien Creatief Collectief.',
    year: 'Achttien',
    client: 'Achttien Collectief',
    disciplines: ['Creatief Collectief', 'Concept & Creatie'],
    imageUrl: `${import.meta.env.BASE_URL}assets/aistudio/Karel_11062349.gif`,
    imageAlt: 'Portret van Karel Strosse',
    aspectClass: 'aspect-square',
    shapeClass: 'rounded-md',
  },
];
