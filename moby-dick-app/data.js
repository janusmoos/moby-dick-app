/**
 * Personer: ch = første gang figuren indgår (styre hvem der vises).
 * notes[] = tekstbidder der låses op fra og med note.ch (ingen spoilere for senere kapitler).
 */
export const CHARS = [
  {
    name: 'Ishmael',
    ch: 1,
    role: 'Fortæller',
    notes: [
      {
        ch: 1,
        text: 'En ung, filosofisk mand fra Manhattan, der søger til søs for at flygte fra livets tristesse. Han er bogens jeg-fortæller og læserens guide om bord på Pequod.',
      },
      {
        ch: 15,
        text: 'Han tegner sig på et hvalfartøj med både ærefrygt og ironi — og finder i bunkkammeraten et uventet venskab, der sætter hans fordomme under pres.',
      },
    ],
  },
  {
    name: 'Queequeg',
    ch: 3,
    role: 'Harpuner',
    notes: [
      {
        ch: 3,
        text: 'En dygtig harpuner fra den fiktive Stillehavsø Kokovoko. Trods sit vilde udseende er han generøs og modig, og han bliver Ishmaels nære ven.',
      },
      {
        ch: 10,
        text: 'Som harpuner bærer han sit håndværk med ro; hans værdighed og loyalitet viser sig i handling mere end i lange forklaringer.',
      },
    ],
  },
  {
    name: 'Captain Peleg',
    ch: 16,
    role: 'Medejer af Pequod',
    notes: [
      {
        ch: 16,
        text: 'En pensioneret hvalfangerkaptajn og en af Pequods Quaker-ejere. Bister men retfærdig – han tager sig af hyringen af besætningen.',
      },
    ],
  },
  {
    name: 'Captain Bildad',
    ch: 16,
    role: 'Medejer af Pequod',
    notes: [
      {
        ch: 16,
        text: 'Den anden Quaker-medejer af Pequod. Berygtet for sin gerrighed med mandskabers hyre, men dybt from i ord og fremtoning.',
      },
    ],
  },
  {
    name: 'Elijah',
    ch: 19,
    role: 'Profet',
    notes: [
      {
        ch: 19,
        text: 'En dunkel, tilsyneladende sindssyg fremmede på kajen i Nantucket, der antyder uhyggelige ting om kaptajn Ahab og den kommende sejlads.',
      },
    ],
  },
  {
    name: 'Starbuck',
    ch: 26,
    role: 'Førstyrmand',
    notes: [
      {
        ch: 26,
        text: 'En mager, stødig nantucketer og Pequods førstyrmand. Dybt moralsk og religiøs – han sætter forsigtighed og fornuft over dumdristighed.',
      },
      {
        ch: 36,
        text: 'Hans pligtfølelse over for skibet og mandskabet står i spænding til kaptajnens vilje — en konflikt der ulmer under overfladen.',
      },
    ],
  },
  {
    name: 'Stubb',
    ch: 27,
    role: 'Andenstyrmand',
    notes: [
      {
        ch: 27,
        text: 'Pequods godmodige andenstyrmand fra Cape Cod, altid med piben i munden. Han møder fare med afslappet humor og livsglæde.',
      },
    ],
  },
  {
    name: 'Flask',
    ch: 27,
    role: 'Tredjestyrman',
    notes: [
      {
        ch: 27,
        text: 'Pequods korte, kampivrige tredjestyrman fra Marthas Vineyard. Aggressiv og fantasiløs – for ham er hvalfangst ren sport.',
      },
    ],
  },
  {
    name: 'Tashtego',
    ch: 27,
    role: 'Harpuner',
    notes: [
      {
        ch: 27,
        text: 'En stolt Gay Head-indianer (Wampanoag) og harpuner i Stubbs båd. Dygtig og frygtløs i jagten.',
      },
    ],
  },
  {
    name: 'Daggoo',
    ch: 27,
    role: 'Harpuner',
    notes: [
      {
        ch: 27,
        text: 'En høj afrikansk harpuner i Flasks båd. Værdig og imponerende – en af Pequods mest markante skikkelser.',
      },
    ],
  },
  {
    name: 'Pip',
    ch: 27,
    role: 'Kahytdreng',
    notes: [
      {
        ch: 27,
        text: 'En ung og lystig sort dreng fra Alabama, der tjener som skibets kahytdreng og tamburinspiller.',
      },
    ],
  },
  {
    name: 'Captain Ahab',
    ch: 28,
    role: 'Kaptajn på Pequod',
    notes: [
      {
        ch: 28,
        text: 'Pequods mørke, magnetiske kaptajn. En erfaren hvalfanger fra Nantucket, der går på et proteseben af hvalben. Hans tilstedeværelse mærkes, længe inden han viser sig.',
      },
      {
        ch: 36,
        text: 'På dækket folder hans autoritet sig ud: besætningen føler både frygt og fascination, og hans mål træder tydeligere frem for dem, der lytter.',
      },
    ],
  },
  {
    name: 'Fedallah',
    ch: 48,
    role: 'Ahabs harpuner',
    notes: [
      {
        ch: 48,
        text: 'En gådefuld parsee med en lang hvidstribet turban, skjult i Ahabs hemmelige bådbesætning. Stille og fremmed for denne verden.',
      },
    ],
  },
];

export const GLOSSARY = [
  { word: 'Ambergris', def: 'Et sjældent, voksagtigt stof produceret i spermhvalens tarme. Meget værdifuldt som fiksativ i parfume.' },
  { word: 'Binnacle', def: 'En holder på dækket til skibets kompas, placeret så rorsmanden nemt kan aflæse det.' },
  { word: 'Blubber', def: 'Det tykke fedtlag under hvalens hud, der skæres af og smeltes ned til olie.' },
  { word: 'Capstan', def: 'En stor lodret roterende cylinder på dækket, brugt til at hale tunge tove eller ankre ind.' },
  { word: 'Fluke', def: 'En af de to lapper af hvalens vandrette halefinne. Når hvalen fluker, løfter den halen inden den dykker.' },
  { word: "Fo'c'sle", def: 'Forkortelse for forecastle – den forreste del af skibet under dæk, hvor sømændene bor. Udtales FOHK-sul.' },
  { word: 'Gam', def: 'Et socialt møde på åbent hav mellem besætningerne fra to skibe, hvor kaptajner og sømænd udveksler nyheder.' },
  { word: 'Harpoon', def: 'Et slebet spyd kastet i hånden for at ramme og fastholde en hval. Forbundet med en lang line.' },
  { word: 'Lance', def: 'Et langt, tyndt spyd brugt til at dræbe en harponeret hval ved at nå dens vitale organer.' },
  { word: 'Larboard', def: 'Gammelt ord for venstre side af skibet set fremad. Nu erstattet af bagbord (eng: port).' },
  { word: 'Lay', def: 'Sømænds andel af fortjenesten fra togtet, udtrykt som en brøkdel (fx 1/300) i stedet for fast løn.' },
  { word: 'Leviathan', def: 'Et bibelsk havuhyre – brugt poetisk i Moby Dick om hvaler generelt, særligt spermhvalen.' },
  { word: 'Nantucket', def: 'En ø ud for Massachusetts, centrum for den amerikanske hvalfangerindustri i 1800-tallet.' },
  { word: 'Pequod', def: 'Navnet på Ahabs hvalfangerskib, sandsynligvis opkaldt efter Pequot-folket i New England.' },
  { word: 'Quarterdeck', def: 'Den bagerste del af øverste dæk – traditionelt officerernes og kaptajnens domæne.' },
  { word: 'Spermaceti', def: 'Et voksagtigt stof fra spermhvalens hovedhule, eftertragtede til stearinlys og lampeolier.' },
  { word: 'Spout', def: 'Den damp som en hval udånder gennem sit blæsehul. Formen afslørede hvilken hvalart det var.' },
  { word: 'Starboard', def: 'Højre side af skibet set fremad (styrbord).' },
  { word: 'Stave', def: 'Et vers eller omkvæd (Stubb synger staves); også en planke i en tønde.' },
  { word: 'Try-works', def: 'Store jerngryder på en murstensovn på dækket, brugt til at udsmelte hvalspæk til olie.' },
];
