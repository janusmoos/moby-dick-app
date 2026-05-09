/**
 * Kuraterede ressourcer til Moby-Dick (privat brug).
 * Billeder: primært Wikimedia Commons med licens/attribution i `imageCredit`.
 * Indlejringer: tredjepart kan blokere iframe — brug altid link-knappen som fallback.
 */

export const RESOURCE_SECTIONS = [
  {
    title: 'Glossarer og annoterede udgaver',
    items: [
      {
        title: 'Melville Electronic Library — ordliste',
        body:
          'Akademisk ordliste over nautiske og hvalfanger-relaterede termer med kapitelkontekst.',
        link: 'https://melville.electroniclibrary.org/editions/versions-of-moby-dick/glossary',
        embed: {
          src: 'https://melville.electroniclibrary.org/editions/versions-of-moby-dick/glossary',
          title: 'Melville Electronic Library glossary',
          height: 420,
        },
        attribution: 'Kilde: Melville Electronic Library (hofstra.edu).',
      },
      {
        title: 'Power Moby-Dick',
        body: 'Annoteret onlineudgave med klikbare noter i teksten — god til førstegangslæsning.',
        link: 'https://www.powermobydick.com/Moby138.html',
        embed: {
          src: 'https://www.powermobydick.com/Moby138.html',
          title: 'Power Moby-Dick',
          height: 480,
        },
        attribution: 'Kilde: powermobydick.com (John B. Olsen m.fl.).',
      },
      {
        title: 'CliffsNotes — Full Glossary',
        body:
          'Studieguide med ord og referencer. Ophavsretsligt beskyttet indhold — kun til personlig brug; indlejring kan være blokeret.',
        link: 'https://www.cliffsnotes.com/literature/m/mobydick/study-help/full-glossary-for-mobydick',
        attribution: 'Kilde: HMH / CliffsNotes. Personlig brug.',
      },
      {
        title: 'Wikipedia — nautisk ordliste (A–L og M–Z)',
        body: 'To store opslagsartikler med maritime termer fra mange epoker.',
        link: 'https://en.wikipedia.org/wiki/Glossary_of_nautical_terms_(A%E2%80%93L)',
        extraLink: {
          label: 'M–Z',
          href: 'https://en.wikipedia.org/wiki/Glossary_of_nautical_terms_(M%E2%80%93Z)',
        },
        attribution: 'Kilde: Wikipedia (CC BY-SA).',
      },
      {
        title: 'Bradlee — Glossary of sea terms (PDF, Internet Archive)',
        body: 'Historisk engelsk søordbog som PDF — indlejret via Internet Archive.',
        link: 'https://archive.org/details/glossaryofseater00brad',
        embed: {
          src: 'https://archive.org/details/glossaryofseater00brad?view=theater&ui=embed&wrapper=false',
          title: 'Internet Archive — glossary of sea terms',
          height: 440,
        },
        attribution: 'Kilde: Internet Archive / Bradley, F.A. *Glossary of sea terms* (public domain).',
      },
    ],
  },
  {
    title: 'Illustrationer og kunst',
    items: [
      {
        title: 'Illustration (1896-udgave, Augustus Burnham Shute)',
        body:
          'Eksempel på ældre bogillustration til *Moby-Dick* — ikke Rockwell Kent, men frit billede på Commons.',
        link: 'https://commons.wikimedia.org/wiki/File:Moby_Dick_p510_illustration.jpg',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Moby_Dick_p510_illustration.jpg/500px-Moby_Dick_p510_illustration.jpg',
          alt: 'Træsnit: hval og robåde',
        },
        imageCredit:
          'Augustus Burnham Shute, 1896 (via Wikimedia Commons — public domain).',
        attribution: 'Fil: Moby_Dick_p510_illustration.jpg på Wikimedia Commons.',
      },
      {
        title: 'Rockwell Kent (1930) — baggrund og værker',
        body:
          'Ikoniske sort-hvide illustrationer til Lakeside/RH-udgaver. Originaltryk er ofte ophavsretsligt beskyttet — her links til overblik, ikke indlejrede scans.',
        link: 'https://en.wikipedia.org/wiki/Rockwell_Kent',
        extraLink: {
          label: 'Moby-Dick (Wikipedia)',
          href: 'https://en.wikipedia.org/wiki/Moby-Dick',
        },
        attribution: 'Kilde: Wikipedia m.fl.',
      },
      {
        title: 'Matt Kish — «Every Page of Moby-Dick Illustrated»',
        body: 'Moderne kunstprojekt: én illustration pr. side — abstrakt og symbolsk.',
        link: 'https://www.mattkish.com/',
        extraLink: { label: 'Wikipedia: Matt Kish', href: 'https://en.wikipedia.org/wiki/Matt_Kish' },
        attribution: 'Kilde: mattkish.com / Wikipedia.',
      },
    ],
  },
  {
    title: 'Museer og visuel kontekst',
    items: [
      {
        title: 'Peabody Museum — hvalfangst',
        body: 'Samlinger relevante for skikkelser, redskaber og visuel kulturhistorie.',
        link: 'https://collections.peabody.harvard.edu/objects/?query=whaling',
        attribution: 'Kilde: Peabody Museum, Harvard.',
      },
      {
        title: 'New Bedford Whaling Museum',
        body: 'Udstillinger og arkiv om amerikansk hvalfangst (Nantucket/New Bedford-miljøet).',
        link: 'https://whalingmuseum.org/',
        attribution: 'Kilde: New Bedford Whaling Museum.',
      },
      {
        title: 'National Park Service — New Bedford',
        body: 'Historisk kontekst for hvalfangerbyer og kulturarv.',
        link: 'https://www.nps.gov/nebe/index.htm',
        attribution: 'Kilde: U.S. National Park Service.',
      },
      {
        title: 'Scrimshaw',
        body: 'Indgraveret hvaltand-kunst — ofte nævnt i romanens materielle kultur.',
        link: 'https://en.wikipedia.org/wiki/Scrimshaw',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Whale_Tooth_Scrimshaw_State_Library_of_New_South_Wales_SAFE_DR_40.jpg/500px-Whale_Tooth_Scrimshaw_State_Library_of_New_South_Wales_SAFE_DR_40.jpg',
          alt: 'Hvaltand med scrimshaw-gravyr',
        },
        imageCredit:
          'State Library of New South Wales (Wikimedia Commons — se filsiden for licens).',
        attribution: 'Kilde: Wikipedia / State Library of NSW.',
      },
    ],
  },
  {
    title: 'Historisk kontekst',
    items: [
      {
        title: 'Mocha Dick',
        body: 'Den virkelige hvidlige kaskelothval, der inspirerede fiktionen.',
        link: 'https://en.wikipedia.org/wiki/Mocha_Dick',
        attribution: 'Kilde: Wikipedia (CC BY-SA).',
      },
      {
        title: 'Essex-katastrofen',
        body: 'Skib sænket af hval (1820) — central inspirationskilde til romanen.',
        link: 'https://en.wikipedia.org/wiki/Essex_(whaleship)',
        extraLink: {
          label: 'In the Heart of the Sea',
          href: 'https://en.wikipedia.org/wiki/In_the_Heart_of_the_Sea',
        },
        attribution: 'Kilde: Wikipedia (CC BY-SA).',
      },
    ],
  },
  {
    title: 'Naturvidenskab og dyr',
    items: [
      {
        title: 'Kaskelothval (sperm whale)',
        body: 'Anatomi, adfærd og økonomisk betydning i hvalfangstens tid.',
        link: 'https://en.wikipedia.org/wiki/Sperm_whale',
        image: {
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Mother_and_baby_sperm_whale.jpg/500px-Mother_and_baby_sperm_whale.jpg',
          alt: 'Mor og unge kaskelothval under vandet',
        },
        imageCredit:
          'Wikimedia Commons — tjek filsiden for fotograf og licens.',
        attribution: 'Kilde: Wikipedia / Wikimedia Commons.',
      },
      {
        title: 'Smithsonian Ocean — sperm whale',
        body: 'Populærvidenskabelig introduktion.',
        link: 'https://ocean.si.edu/ocean-life/marine-mammals/sperm-whale',
        attribution: 'Kilde: Smithsonian National Museum of Natural History.',
      },
    ],
  },
  {
    title: 'Temaer og læsestrategi (kort)',
    items: [
      {
        title: 'Nyttige hjælpemidler ved læsning',
        body:
          'Skibdiagram, maritime termer, billeder af fangst, kort over ruten, kapiteloversigt, bibelske spor. Brug fanerne Personer, Kapitler og Opslag sammen med ressourcerne her.',
        link: 'https://en.wikisource.org/wiki/Moby-Dick_(1851)_US_edition',
        attribution: 'Tip samlet fra intern notat + Wikisource som fuldtekst.',
      },
      {
        title: 'Bibelske og shakespeareanske spor',
        body: 'Søg selvstændigt efter referencer og monologer — gode søgeord: «Moby Dick biblical references», «Shakespeare influences».',
        link: 'https://en.wikipedia.org/wiki/Moby-Dick',
        attribution: 'Kilde: Wikipedia som udgangspunkt.',
      },
    ],
  },
];
