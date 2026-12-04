// The snow dictionary: every word SNOWBALL knows, grouped by length.
// A word grows into a word one letter longer that keeps all of its
// letters in order: exactly one letter is inserted, none is changed
// or moved. The seed chains the game is built around live here:
// AND -> SAND -> STAND -> STRAND -> STRANDS, SIN -> SING -> STING ->
// STRING -> STRINGS, PAN -> PLAN -> PLANE -> PLANET -> PLANETS,
// TEA -> TEAM -> STEAM -> STREAM -> STREAMS, RAN -> RAIN -> TRAIN ->
// STRAIN -> STRAINS, PIN -> PINT -> PRINT -> SPRINT -> SPRINTS,
// BAT -> BEAT -> BEAST -> BREAST -> BREASTS, CAT -> CAST -> CASTLE ->
// CASTLES and EAR -> HEAR -> HEART -> HEARTH -> HEARTHS. Branching
// words such as BAND, BLAND and HANDS are real growths too, but
// some of them melt:
// no growth in this dictionary carries them to seven letters, so the
// player has to choose a path that stays alive. Only common words
// are listed, so a player is never asked to know an obscure one.

export const WORDS_BY_LENGTH = {
  3: [
    'ACT', 'AGE', 'AGO', 'AID', 'AIM', 'AIR', 'ALE', 'ALL', 'AND', 'ANT',
    'APE', 'ARC', 'ARE', 'ARM', 'ART', 'ASH', 'ASK', 'ATE', 'AXE', 'BAD',
    'BAG', 'BAN', 'BAR', 'BAT', 'BAY', 'BED', 'BEE', 'BEG', 'BET', 'BID',
    'BIG', 'BIN', 'BIT', 'BOB', 'BOG', 'BOO', 'BOW', 'BOX', 'BOY', 'BUD',
    'BUG', 'BUN', 'BUS', 'BUT', 'BUY', 'CAB', 'CAN', 'CAP', 'CAR', 'CAT',
    'CAW', 'COD', 'COG', 'CON', 'COO', 'COP', 'COW', 'COY', 'CRY', 'CUB',
    'CUE', 'CUP', 'CUT', 'DAB', 'DAD', 'DAM', 'DAY', 'DEN', 'DEW', 'DID',
    'DIE', 'DIG', 'DIM', 'DIN', 'DIP', 'DOE', 'DOG', 'DOT', 'DRY', 'DUB',
    'DUD', 'DUE', 'DUG', 'DYE', 'EAR', 'EAT', 'EEL', 'EGG', 'ELF', 'ELM',
    'END', 'ERA', 'EVE', 'EWE', 'EYE', 'FAN', 'FAR', 'FAT', 'FED', 'FEE',
    'FEW', 'FIG', 'FIN', 'FIR', 'FIT', 'FIX', 'FLY', 'FOB', 'FOG', 'FOE',
    'FOR', 'FOX', 'FRY', 'FUN', 'FUR', 'GAG', 'GAL', 'GAP', 'GAS', 'GEM',
    'GET', 'GIG', 'GIN', 'GOT', 'GUM', 'GUN', 'GUT', 'GUY', 'GYM', 'HAD',
    'HAM', 'HAS', 'HAT', 'HAY', 'HEN', 'HER', 'HEW', 'HID', 'HIM', 'HIP',
    'HIS', 'HIT', 'HOB', 'HOD', 'HOG', 'HOP', 'HOT', 'HOW', 'HUB', 'HUE',
    'HUG', 'HUM', 'HUT', 'ICE', 'ILL', 'IMP', 'INK', 'INN', 'ION', 'IRE',
    'IRK', 'ITS', 'IVY', 'JAB', 'JAG', 'JAM', 'JAR', 'JAW', 'JAY', 'JET',
    'JIG', 'JOB', 'JOG', 'JOT', 'JOY', 'JUG', 'JUT', 'KEG', 'KEN', 'KEY',
    'KID', 'KIN', 'KIP', 'KIT', 'LAB', 'LAD', 'LAG', 'LAM', 'LAP', 'LAW',
    'LAY', 'LEA', 'LED', 'LEE', 'LEG', 'LET', 'LID', 'LIE', 'LIP', 'LIT',
    'LOG', 'LOO', 'LOP', 'LOT', 'LOW', 'LUG', 'MAD', 'MAN', 'MAP', 'MAR',
    'MAT', 'MAW', 'MAY', 'MEN', 'MET', 'MEW', 'MIX', 'MOB', 'MOO', 'MOP',
    'MOW', 'MUD', 'MUG', 'MUM', 'NAB', 'NAG', 'NAP', 'NAY', 'NET', 'NEW',
    'NIB', 'NIL', 'NIP', 'NIT', 'NOB', 'NOD', 'NOG', 'NOR', 'NOT', 'NOW',
    'NUB', 'NUN', 'NUT', 'OAK', 'OAR', 'OAT', 'ODD', 'ODE', 'OFF', 'OIL',
    'OLD', 'OLE', 'ONE', 'OPT', 'ORB', 'ORE', 'OUR', 'OUT', 'OWE', 'OWL',
    'OWN', 'PAD', 'PAL', 'PAN', 'PAP', 'PAR', 'PAT', 'PAW', 'PAY', 'PEA',
    'PEE', 'PEG', 'PEN', 'PEP', 'PER', 'PET', 'PEW', 'PIE', 'PIG', 'PIN',
    'PIP', 'PIT', 'PLY', 'POD', 'POP', 'POT', 'POW', 'POX', 'PRY', 'PUB',
    'PUG', 'PUN', 'PUP', 'PUT', 'RAG', 'RAM', 'RAN', 'RAP', 'RAT', 'RAW',
    'RAY', 'RED', 'REF', 'RIB', 'RID', 'RIG', 'RIM', 'RIP', 'ROB', 'ROD',
    'ROE', 'ROT', 'ROW', 'RUB', 'RUE', 'RUG', 'RUM', 'RUN', 'RUT', 'RYE',
    'SAD', 'SAG', 'SAM', 'SAP', 'SAT', 'SAW', 'SAY', 'SEA', 'SEE', 'SET', 'SEW',
    'SEX', 'SHE', 'SHY', 'SIN', 'SIP', 'SIR', 'SIS', 'SIT', 'SIX', 'SKI',
    'SKY', 'SLY', 'SOB', 'SOD', 'SON', 'SOP', 'SOT', 'SOW', 'SOY', 'SPA',
    'SPY', 'STY', 'SUB', 'SUE', 'SUM', 'SUN', 'SUP', 'TAB', 'TAD', 'TAG',
    'TAM', 'TAN', 'TAP', 'TAR', 'TAT', 'TAX', 'TEA', 'TED', 'TEE', 'TEN',
    'THE', 'THY', 'TIC', 'TIE', 'TIM', 'TIN', 'TIP', 'TIT', 'TOE', 'TOG',
    'TOM', 'TON', 'TOO', 'TOP', 'TOT', 'TOW', 'TOY', 'TRY', 'TUB', 'TUG',
    'TUN', 'TUT', 'TUX', 'TWO', 'URN', 'USE', 'VAN', 'VAT', 'VET', 'VEX',
    'VIA', 'VIE', 'VIM', 'VOW', 'WAD', 'WAG', 'WAN', 'WAR', 'WAS', 'WAX',
    'WAY', 'WEB', 'WED', 'WEE', 'WEN', 'WET', 'WHO', 'WHY', 'WIG', 'WIN',
    'WIT', 'WOE', 'WOK', 'WON', 'WOO', 'WOW', 'WRY', 'YAK', 'YAM', 'YAP',
    'YAW', 'YEA', 'YEN', 'YEP', 'YES', 'YET', 'YEW', 'YIN', 'YIP', 'YON',
    'YOU', 'YOW', 'YUM', 'YUP', 'ZAG', 'ZAP', 'ZED', 'ZEE', 'ZEN', 'ZIG',
    'ZIP', 'ZIT', 'ZOO',
  ],
  4: [
    'BAIT', 'BAND', 'BATH', 'BATS', 'BEAR', 'BEAT', 'BEET', 'BELT',
    'BENT', 'BEST', 'BETA', 'BOAT', 'BRAN', 'BRAT', 'CAST', 'CATS',
    'COAT', 'EAST', 'EATS', 'FEAR', 'GEAR', 'HAND', 'HEAR', 'HEAT',
    'LAND', 'MEAT', 'PAIN', 'PANE', 'PANG', 'PANS', 'PEAT', 'PINE',
    'PING', 'PINK', 'PINS', 'PINT', 'PLAN', 'RAIN', 'RANG', 'RANK',
    'RANT', 'REAR', 'SAME', 'SAND', 'SCAM', 'SEAL', 'SEAM', 'SEAR',
    'SEAS', 'SEAT', 'SECT', 'SENT', 'SETS', 'SIGN', 'SINE', 'SING',
    'SINK', 'SINS', 'SKIN', 'SLAM', 'SPAM', 'SPAN', 'SPIN', 'SWAM',
    'TEAK', 'TEAL', 'TEAM', 'TEAR', 'TEAS', 'TINE', 'TING', 'TINS',
    'TINT', 'WAND', 'WEAR',
  ],
  5: [
    'BAITS', 'BANDS', 'BASTE', 'BATHE', 'BATHS', 'BEARD', 'BEARS', 'BEAST',
    'BEATS', 'BEETS', 'BELTS', 'BETAS', 'BLAND', 'BLEAT', 'BLOAT', 'BOATS',
    'BRAIN', 'BRAND', 'BRATS', 'CASTE', 'CASTS', 'COAST', 'COATS', 'CRANK',
    'DRAIN', 'DRANK', 'FEARS', 'FEAST', 'FRANK', 'GEARS', 'GLAND', 'GRAIN',
    'GRANT', 'HANDS', 'HEARS', 'HEART', 'HEATH', 'HEATS', 'LANDS', 'LEAST',
    'MEATS', 'PAINS', 'PAINT', 'PANED', 'PANEL', 'PANES', 'PANGS', 'PANSY',
    'PEATS', 'PEATY', 'PINES', 'PINGS', 'PINKS', 'PINTS', 'PLAIN', 'PLANE',
    'PLANK', 'PLANS', 'PLANT', 'PLEAT', 'PLINK', 'PRANK', 'PRINT', 'RAINS',
    'RAINY', 'RANGE', 'RANKS', 'RANTS', 'REARS', 'SANDS', 'SCAMP', 'SCAMS',
    'SCENT', 'SCRAM', 'SEALS', 'SEAMS', 'SEARS', 'SEATS', 'SECTS', 'SHAME',
    'SIGNS', 'SINES', 'SINEW', 'SINGE', 'SINGS', 'SINKS', 'SKINS', 'SLAMS',
    'SLING', 'SMEAR', 'SPANS', 'SPAWN', 'SPEAR', 'SPENT', 'SPINE', 'SPINS',
    'STAND', 'STEAK', 'STEAL', 'STEAM', 'STING', 'STINT', 'SWAMP', 'SWEAR',
    'SWING', 'TEAKS', 'TEALS', 'TEAMS', 'TEARS', 'TEARY', 'TEASE', 'TINES',
    'TINGE', 'TINGS', 'TINTS', 'TRAIN', 'TWINE', 'WANDS', 'WEARS', 'WHEAT',
    'YEAST',
  ],
  6: [
    'BASTED', 'BASTES', 'BATHED', 'BATHER', 'BATHES', 'BEARDS', 'BEASTS', 'BLEATS',
    'BLOATS', 'BRAINS', 'BRANDS', 'BREAST', 'CASTES', 'CASTLE', 'COASTS', 'CRANKS',
    'DRAINS', 'FEASTS', 'FRANKS', 'GLANDS', 'GRAINS', 'GRANGE', 'GRANTS', 'HEARTH',
    'HEARTS', 'HEATHS', 'PAINTS', 'PANELS', 'PLAINS', 'PLANED', 'PLANER', 'PLANES',
    'PLANET', 'PLANKS', 'PLANTS', 'PLEATS', 'PLINKS', 'PRANKS', 'PRINTS', 'RANGED',
    'RANGER', 'RANGES', 'SCAMPS', 'SCENTS', 'SCRAMS', 'SCREAM', 'SHAMES', 'SINEWS',
    'SINGED', 'SINGER', 'SINGES', 'SLINGS', 'SMEARS', 'SPAWNS', 'SPEARS', 'SPINES',
    'SPRINT', 'STANDS', 'STEAKS', 'STEALS', 'STEAMS', 'STINGS', 'STINGY', 'STINTS',
    'STRAIN', 'STRAND', 'STREAK', 'STREAM', 'STRING', 'SWAMPS', 'SWEARS', 'SWINGS',
    'TEASED', 'TEASES', 'TINGED', 'TINGES', 'TRAINS', 'TWINES', 'WHEATS', 'YEASTS',
    'YEASTY',
  ],
  7: [
    'BATHERS', 'BREASTS', 'CASTLES', 'GRANGES', 'HEARTHS', 'PLANERS', 'PLANETS', 'RANGERS',
    'SCREAMS', 'SINGERS', 'SPRINTS', 'STRAINS', 'STRANDS', 'STREAKS', 'STREAMS', 'STRINGS',
    'STRINGY',
  ],
};

/** The three-letter seeds a snowball can start from. Every seed has at
 * least one path in this dictionary that reaches seven letters. */
export const SEEDS = [
  'AND', 'BAT', 'BET', 'CAT', 'EAT', 'EAR', 'PAN', 'PIN', 'RAN', 'SAM',
  'SEA', 'SIN', 'TEA', 'TIN',
];

/** The length a snowball must reach to be complete. */
export const TARGET_LENGTH = 7;
