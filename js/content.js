// All words in the app. Every text is a pair: [English, French].
const UI = {
  title: ['Night sky explorer', 'Explorateur du ciel'],
  loading: ['Loading 2,500 real stars…', 'Chargement de 2 500 vraies étoiles…'],
  loadfail: ['The star data did not load. Please reload the page.', "Les étoiles n'ont pas pu être chargées. Recharge la page."],
  sky: ['Sky', 'Ciel'], worlds: ['Worlds', 'Mondes'], quiz: ['Quiz', 'Quiz'], missions: ['Missions', 'Missions'],
  place: ['Place', 'Lieu'], gps: ['Use my GPS', 'Utiliser mon GPS'], here: ['My position', 'Ma position'],
  gpsfail: ['GPS did not work. Choose a city instead.', "Le GPS n'a pas marché. Choisis une ville."],
  find: ['Find', 'Trouver'], findq: ['Star, planet or constellation', 'Étoile, planète ou constellation'], nothing: ['Nothing found', 'Rien trouvé'],
  now: ['Now', 'Direct'], tonight: ['Tonight', 'Ce soir'], prev: ['Day before', 'Jour précédent'], next: ['Day after', 'Jour suivant'],
  lines: ['Lines', 'Lignes'], art: ['Pictures', 'Dessins'], artfail: ['The pictures could not be loaded on this device.', "Les dessins n'ont pas pu être chargés sur cet appareil."], point: ['Point phone', 'Viser'], pointhelp: ['Hold your phone flat, then lift it to the sky.', 'Tiens ton téléphone à plat, puis lève-le vers le ciel.'],
  pointfail: ['The motion sensor is not available here.', "Le capteur de mouvement n'est pas disponible ici."],
  day: ['The Sun is up, so you cannot see these stars. Tap Tonight.', 'Le Soleil est levé : ces étoiles sont invisibles. Touche Ce soir.'],
  dusk: ['The sky is not fully dark yet.', "Le ciel n'est pas encore tout à fait noir."],
  look: ['Look', 'Direction'], up: ['up', 'de hauteur'], below: ['Below the horizon now', "Sous l'horizon en ce moment"],
  rises: ['Rises', 'Lever'], sets: ['Sets', 'Coucher'], always: ['Never sets here', 'Ne se couche jamais ici'], never: ['Never rises here', 'Ne se lève jamais ici'],
  visit: ['Visit', 'Visiter'], close: ['Close', 'Fermer'],
  launch: ['Launched', 'Lancement'], visits: ['Planets visited', 'Planètes visitées'], inter: ['In interstellar space since', "Dans l'espace interstellaire depuis"], far: ['Distance, December 2026', 'Distance en décembre 2026'],
  lightleft: ['Its light left', 'Sa lumière est partie il y a'], ago: ['ago', ''],
  constellation: ['Constellation', 'Constellation'], star: ['Star', 'Étoile'], planet: ['Planet', 'Planète'],
  orbitnote: ['Real positions. Distances are squeezed to fit.', 'Positions réelles. Les distances sont réduites.'],
  date: ['Choose a date', 'Choisir une date'], follow: ['Follow the Voyagers', 'Suivre les Voyager'], seetrip: ['See its journey', 'Voir son voyage'],
  slow: ['1 month / s', '1 mois / s'], fast: ['1 year / s', '1 an / s'], speed: ['Speed', 'Vitesse'],
  notyet: ['still on Earth', 'encore sur Terre'], fromsun: ['from the Sun', 'du Soleil'], trip: ['Journey date', 'Date du voyage'],
  tripnote: ['Real paths, seen from above. The map zooms out as they go.', 'Vraies trajectoires, vues du dessus. La carte dézoome au fil du voyage.'],
  play: ['Play', 'Lancer'], pause: ['Pause', 'Pause'], today: ['Today', "Aujourd'hui"],
  width: ['Width', 'Diamètre'], dayl: ['One day', 'Un jour'], year: ['One year', 'Une année'], temp: ['Temperature', 'Température'], moons: ['Known moons', 'Lunes connues'],
  light: ['Light from here to Earth, today', "Trajet de la lumière jusqu'à la Terre, aujourd'hui"],
  jump: ['A 30 cm jump becomes', 'Un saut de 30 cm devient'], age: ['Your age on Earth', 'Ton âge sur Terre'], agethere: ['Your age here', 'Ton âge ici'], years: ['years', 'ans'],
  size: ['Beside Earth', 'À côté de la Terre'], facts: ['For experts', 'Pour les experts'], drawn: ['The globes are drawings, not photos. Moon counts: December 2026.', 'Les globes sont des dessins, pas des photos. Nombre de lunes : décembre 2026.'],
  inside: ['We are here, on Earth!', 'On est ici, sur Terre !'],
  points: ['points', 'points'], nextrank: ['points to', 'points avant'], top: ['Top rank!', 'Rang maximum !'],
  topics: ['Choose a topic', 'Choisis un thème'], round: ['8 questions per round. Harder levels give more points.', '8 questions par partie. Les niveaux difficiles donnent plus de points.'],
  easy: ['Easy', 'Facile'], medium: ['Medium', 'Moyen'], hard: ['Hard', 'Difficile'], new: ['New', 'Nouveau'], levelup: ['Try the next level', 'Essaie le niveau suivant'],
  spothard: ['No lines! Which constellation is this?', 'Sans les lignes ! Quelle est cette constellation ?'],
  spotq: ['Which constellation is this?', 'Quelle est cette constellation ?'],
  right: ['Correct!', 'Bravo !'], wrong: ['Not this time.', 'Pas cette fois.'], cont: ['Next', 'Suivant'], finish: ['See my score', 'Voir mon score'], quit: ['Stop the round', 'Arrêter la partie'],
  score: ['You got', 'Tu as'], of: ['out of', 'sur'], again: ['Play again', 'Rejouer'], back: ['Back', 'Retour'], level: ['Level', 'Niveau'],
  badges: ['Badges', 'Badges'], means: ['means', 'veut dire'],
  tabT: ['Tonight', 'Ce soir'], tabC: ['Calendar', 'Calendrier'], tabS: ['Telescope', 'Télescope'], prevm: ['Previous month', 'Mois précédent'], nextm: ['Next month', 'Mois suivant'],
  calnote: ['Every date is calculated for', 'Chaque date est calculée pour'],
  scopenote: ['What you can expect to see in a 114/500 telescope, to scale.', "Ce que tu peux espérer voir dans un télescope 114/500, à l'échelle."],
  fieldis: ['The circle is about', 'Le cercle mesure environ'], moonis: ['The Moon is half a degree wide.', 'La Lune fait un demi-degré de large.'],
  loupe: ['Closer look 4×', 'Vue de près 4×'], flipped: ['Upside down', "À l'envers"], photo: ['Photo from space', "Photo de l'espace"], inscope: ['In my telescope', 'Dans mon télescope'],
  scopesmall: ['Your eye sees finer details than this screen: tap “Closer look” to see them. This telescope turns the picture upside down. Planets and bright stars are in their real places; faint stars and clouds are drawn by hand.', "Ton œil voit des détails plus fins que cet écran : touche « Vue de près » pour les voir. Ce télescope montre l'image à l'envers. Les planètes et les étoiles brillantes sont à leur vraie place ; les étoiles faibles et les nuages sont dessinés à la main."],
  realphoto: ['Real photo', 'Vraie photo'], album: ['Space album', "Album de l'espace"],
  mtitle: ["Tonight's missions", 'Missions de ce soir'], sunwarn: ['Never point a telescope or binoculars at the Sun. It can blind you in an instant.', 'Ne pointe jamais un télescope ou des jumelles vers le Soleil. Tu peux perdre la vue en un instant.'],
  adult: ['Go out with an adult. Let your eyes get used to the dark for 20 minutes.', "Sors avec un adulte. Laisse tes yeux s'habituer au noir pendant 20 minutes."],
  evening: ['Best this evening', 'À voir ce soir'], late: ['Only late at night', 'Seulement tard dans la nuit'], notup: ['Not up tonight', 'Pas visible ce soir'],
  best: ['Best at', 'Idéal à'], show: ['Show in the sky', 'Montrer dans le ciel'], saw: ['I saw it!', "Je l'ai vu !"], seen: ['Seen', 'Vu'],
  note: ['What did you see?', "Qu'as-tu vu ?"], save: ['Save', 'Enregistrer'], cancel: ['Cancel', 'Annuler'], logbook: ['My logbook', 'Mon carnet'], empty: ['Your first discovery will appear here.', 'Ta première découverte apparaîtra ici.'],
  copy: ['Copy my logbook', 'Copier mon carnet'], copied: ['Copied', 'Copié'], remove: ['Delete', 'Supprimer'],
  stored: ['Your points and logbook are saved only on this device.', 'Tes points et ton carnet sont gardés seulement sur cet appareil.'],
  eyes: ['Eyes', 'Yeux'], binoculars: ['Binoculars', 'Jumelles'], telescope: ['Telescope', 'Télescope'],
  moonsnow: ['Its four big moons at that time', 'Ses quatre grandes lunes à cette heure-là'], flip: ['Many telescopes turn the picture upside down.', "Beaucoup de télescopes montrent l'image à l'envers."],
  lit: ['lit', 'éclairée'], rings: ['The rings are tilted by', 'Les anneaux sont inclinés de'],
  flat: ['Times are for a flat horizon, so mountains can hide low objects.', 'Heures pour un horizon plat : les montagnes peuvent cacher les objets bas.']
};
const DIRS = [['North', 'Nord'], ['North-East', 'Nord-Est'], ['East', 'Est'], ['South-East', 'Sud-Est'], ['South', 'Sud'], ['South-West', 'Sud-Ouest'], ['West', 'Ouest'], ['North-West', 'Nord-Ouest']];
const CARD = [['N', 'N'], ['NE', 'NE'], ['E', 'E'], ['SE', 'SE'], ['S', 'S'], ['SW', 'SO'], ['W', 'O'], ['NW', 'NO']];
const CITIES = [['Grenoble', 45.188, 5.724, 'Europe/Paris'], ['Paris', 48.857, 2.352, 'Europe/Paris'], ['Lyon', 45.764, 4.836, 'Europe/Paris'], ['Marseille', 43.296, 5.37, 'Europe/Paris'], ['Toulouse', 43.605, 1.444, 'Europe/Paris'], ['Nice', 43.71, 7.262, 'Europe/Paris'], ['Bordeaux', 44.838, -0.579, 'Europe/Paris'], ['Nantes', 47.218, -1.554, 'Europe/Paris'], ['Lille', 50.629, 3.057, 'Europe/Paris'], ['Strasbourg', 48.573, 7.752, 'Europe/Paris'], ['London', 51.507, -0.128, 'Europe/London'], ['New York', 40.713, -74.006, 'America/New_York'], ['Tokyo', 35.677, 139.65, 'Asia/Tokyo'], ['Sydney', -33.869, 151.209, 'Australia/Sydney']];

// w = width in km, g = gravity compared with Earth, y = year in Earth years
// g = gravity compared to Earth at the equator, spin included (NASA Planetary Fact Sheet, Nov 2026)
const WORLDS = [
  { id: 'Sun', n: ['Sun', 'Soleil'], w: 1392700, c: '#ffc24a', day: ['about 25 days (equator)', 'environ 25 jours (équateur)'], temp: ['5,500 °C on the surface', '5 500 °C en surface'], f: [
    ['The Sun holds 99.8% of all the mass in the solar system.', 'Le Soleil contient 99,8 % de toute la masse du système solaire.'],
    ['Sunspots look dark because they are cooler, but they are still about 3,500 °C.', 'Les taches solaires paraissent sombres car elles sont plus froides, mais elles font encore environ 3 500 °C.'],
    ['In its core, at about 15 million °C, hydrogen turns into helium. This is fusion.', "Dans son cœur, à environ 15 millions de °C, l'hydrogène devient de l'hélium. C'est la fusion."]] },
  { id: 'Mercury', n: ['Mercury', 'Mercure'], w: 4879, c: '#b9aa99', g: .38, y: .2408, m: 0, day: ['176 Earth days', '176 jours terrestres'], temp: ['−180 to 430 °C', '−180 à 430 °C'], f: [
    ['From one sunrise to the next takes two whole Mercury years.', "D'un lever de Soleil au suivant, il se passe deux années entières de Mercure."],
    ['There is probably ice at its poles, in craters that never see the Sun.', "Il y a sans doute de la glace à ses pôles, dans des cratères qui ne voient jamais le Soleil."],
    ['Mercury has shrunk: as it cooled down, its surface wrinkled into giant cliffs.', 'Mercure a rétréci : en refroidissant, sa surface s’est plissée en falaises géantes.']] },
  { id: 'Venus', n: ['Venus', 'Vénus'], w: 12104, c: '#efd08a', g: .91, y: .6152, m: 0, day: ['117 Earth days', '117 jours terrestres'], temp: ['about 465 °C', 'environ 465 °C'], f: [
    ['Venus is hotter than Mercury because its thick air traps the heat.', "Vénus est plus chaude que Mercure, car son air épais garde la chaleur."],
    ['It spins backwards, so the Sun rises in the west.', "Elle tourne à l'envers : le Soleil s'y lève à l'ouest."],
    ['The air pressure is more than 90 times ours, like being 900 m under the sea.', "La pression de l'air y est plus de 90 fois la nôtre, comme à 900 m sous la mer."]] },
  { id: 'Earth', n: ['Earth', 'Terre'], w: 12756, c: '#4aa6c9', g: 1, y: 1, m: 1, day: ['24 hours', '24 heures'], temp: ['about 15 °C on average', 'environ 15 °C en moyenne'], f: [
    ["Earth's centre is about as hot as the surface of the Sun.", 'Le centre de la Terre est à peu près aussi chaud que la surface du Soleil.'],
    ['Earth is a little fat at the equator, so a volcano in Ecuador, Chimborazo, is farther from the centre than Everest.', "La Terre est un peu renflée à l'équateur : le volcan Chimborazo, en Équateur, est plus loin du centre que l'Everest."],
    ['Seen from Mars, Earth is just a bright point of light.', "Vue de Mars, la Terre n'est qu'un point brillant."]] },
  { id: 'Moon', n: ['Moon', 'Lune'], w: 3475, c: '#d8d6cd', g: .165, y: 1, day: ['29.5 Earth days', '29,5 jours terrestres'], temp: ['−173 to 127 °C', '−173 à 127 °C'], f: [
    ['The Moon moves away from us by 3.8 cm every year.', "La Lune s'éloigne de nous de 3,8 cm chaque année."],
    ['It is about 400 times smaller than the Sun, but about 400 times closer. That is why total eclipses work.', "Elle est environ 400 fois plus petite que le Soleil, mais environ 400 fois plus proche. C'est pour cela qu'il y a des éclipses totales."],
    ['We always see the same side, because it spins once per orbit.', 'On voit toujours la même face, car elle fait un tour sur elle-même par orbite.']] },
  { id: 'Mars', n: ['Mars', 'Mars'], w: 6792, c: '#d9754a', g: .38, y: 1.881, m: 2, day: ['24 h 40 min', '24 h 40 min'], temp: ['about −65 °C on average', 'environ −65 °C en moyenne'], f: [
    ['Sunsets on Mars are blue.', 'Les couchers de Soleil sur Mars sont bleus.'],
    ['Olympus Mons is the tallest volcano we know: more than twice as high as Everest.', "Olympus Mons est le plus haut volcan connu : plus de deux fois l'Everest."],
    ['Its moon Phobos is slowly falling. In about 50 million years it may break into a ring.', 'Sa lune Phobos tombe lentement. Dans environ 50 millions d’années, elle pourrait former un anneau.']] },
  { id: 'Jupiter', n: ['Jupiter', 'Jupiter'], w: 142984, c: '#dcae82', g: 2.36, y: 11.86, m: 115, day: ['9 h 56 min', '9 h 56 min'], temp: ['about −110 °C in the clouds', 'environ −110 °C dans les nuages'], f: [
    ['Jupiter has more than twice the mass of all the other planets together.', 'Jupiter a plus de deux fois la masse de toutes les autres planètes réunies.'],
    ['Its Great Red Spot is a storm wider than Earth.', 'Sa Grande Tache rouge est une tempête plus large que la Terre.'],
    ['Voyager 1 found erupting volcanoes on its moon Io: the first ones seen beyond Earth.', "Voyager 1 a découvert des volcans en éruption sur sa lune Io : les premiers vus ailleurs que sur Terre."]] },
  { id: 'Saturn', n: ['Saturn', 'Saturne'], w: 120536, c: '#e6cd97', g: .92, y: 29.45, m: 293, day: ['about 10 h 40 min', 'environ 10 h 40 min'], temp: ['about −140 °C in the clouds', 'environ −140 °C dans les nuages'], f: [
    ['Saturn is less dense than water. It would float, if you had a big enough bath!', "Saturne est moins dense que l'eau. Elle flotterait, avec une baignoire assez grande !"],
    ['The main rings are about 280,000 km wide, but often only about 10 m thick.', "Les anneaux principaux font environ 280 000 km de large, mais souvent seulement 10 m d'épaisseur."],
    ['A storm with six sides, a hexagon, turns around its north pole.', 'Une tempête à six côtés, un hexagone, tourne autour de son pôle Nord.']] },
  { id: 'Uranus', n: ['Uranus', 'Uranus'], w: 51118, c: '#9fdfe0', g: .89, y: 84.02, m: 29, day: ['17 h 14 min', '17 h 14 min'], temp: ['about −195 °C in the clouds', 'environ −195 °C dans les nuages'], f: [
    ['Uranus lies on its side. Each pole gets about 42 years of light, then 42 years of night.', 'Uranus est couchée sur le côté. Chaque pôle a environ 42 ans de jour, puis 42 ans de nuit.'],
    ['It was the first planet found with a telescope, by William Herschel in 1781.', "C'est la première planète découverte au télescope, par William Herschel en 1781."],
    ['Only one spacecraft has visited it: Voyager 2, in 1986.', "Une seule sonde l'a visitée : Voyager 2, en 1986."]] },
  { id: 'Neptune', n: ['Neptune', 'Neptune'], w: 49528, c: '#6fb1e6', g: 1.12, y: 164.8, m: 16, day: ['16 h 6 min', '16 h 6 min'], temp: ['about −200 °C in the clouds', 'environ −200 °C dans les nuages'], f: [
    ['Neptune was found with maths. Urbain Le Verrier calculated where to look, in 1846.', "Neptune a été trouvée grâce aux maths. Urbain Le Verrier a calculé où regarder, en 1846."],
    ['Its winds are the fastest in the solar system: about 2,000 km/h.', 'Ses vents sont les plus rapides du système solaire : environ 2 000 km/h.'],
    ['Its big moon Triton goes round the wrong way. It was probably captured.', "Sa grande lune Triton tourne à l'envers. Elle a sans doute été capturée."]] },
  { id: 'Pluto', n: ['Pluto', 'Pluton'], w: 2377, c: '#d3b592', g: .063, y: 248, m: 5, day: ['6.4 Earth days', '6,4 jours terrestres'], temp: ['about −230 °C', 'environ −230 °C'], f: [
    ['Pluto is smaller than our Moon. It has been called a dwarf planet since 2006.', "Pluton est plus petite que notre Lune. On l'appelle planète naine depuis 2006."],
    ['It has a giant heart made of nitrogen ice.', "Elle a un cœur géant fait de glace d'azote."],
    ['Pluto and its moon Charon always show each other the same face.', 'Pluton et sa lune Charon se montrent toujours la même face.']] },
  { id: 'Voyager 1', n: ['Voyager 1', 'Voyager 1'], c: '#fff2d6', probe: 1, launch: ['5 September 1977', '5 septembre 1977'], visits: [['Jupiter', 1979], ['Saturn', 1980]], inter: '2012', far: ['about 26 billion km', 'environ 26 milliards de km'], lt: ['about 1 day', 'environ 1 jour'], f: [
    ['On 18 November 2026 it was the first spacecraft one light-day from Earth: 25.9 billion km.', "Le 18 novembre 2026, c'est la première sonde à un jour-lumière de la Terre : 25,9 milliards de km."],
    ['It carries a Golden Record with greetings in 55 languages, music and whale sounds.', 'Elle emporte un disque d’or avec des saluts en 55 langues, de la musique et des chants de baleines.'],
    ['All its computers together have less than 70 KB of memory. One photo on your phone needs much more.', 'Tous ses ordinateurs réunis ont moins de 70 Ko de mémoire. Une photo sur ton téléphone en demande bien plus.'],
    ['It flies at about 61,000 km/h, but it needs about 40,000 years to come near another star.', 'Elle vole à environ 61 000 km/h, mais il lui faut environ 40 000 ans pour approcher une autre étoile.']] },
  { id: 'Voyager 2', n: ['Voyager 2', 'Voyager 2'], c: '#d9e6df', probe: 1, launch: ['20 August 1977', '20 août 1977'], visits: [['Jupiter', 1979], ['Saturn', 1981], ['Uranus', 1986], ['Neptune', 1989]], inter: '2018', far: ['about 21.8 billion km', 'environ 21,8 milliards de km'], lt: ['about 20 hours', 'environ 20 heures'], f: [
    ['It is the only spacecraft that has visited all four giant planets.', "C'est la seule sonde qui a visité les quatre planètes géantes."],
    ['It left Earth 16 days before Voyager 1. But Voyager 1 took a faster path and overtook it.', 'Elle a quitté la Terre 16 jours avant Voyager 1. Mais Voyager 1 a pris une route plus rapide et l’a dépassée.'],
    ['At Uranus, it found 10 new moons and 2 new rings.', "Autour d'Uranus, elle a découvert 10 nouvelles lunes et 2 nouveaux anneaux."],
    ['It flies south, towards the constellation Pavo, the Peacock. From France, it is always below the horizon.', "Elle vole vers le sud, vers la constellation du Paon. Depuis la France, elle est toujours sous l'horizon."]] }
];

// Voyager milestones: [date, probe, short name, sentence]
const TRIP = [
  ['1977-08-20', 2, ['Launch 2', 'Départ 2'], ['Voyager 2 leaves Earth first.', 'Voyager 2 quitte la Terre en premier.']],
  ['1977-09-05', 1, ['Launch 1', 'Départ 1'], ['Voyager 1 leaves 16 days later, on a faster path.', 'Voyager 1 part 16 jours plus tard, sur une route plus rapide.']],
  ['1979-03-05', 1, ['Jupiter', 'Jupiter'], ['Voyager 1 flies past Jupiter.', 'Voyager 1 survole Jupiter.']],
  ['1979-07-09', 2, ['Jupiter', 'Jupiter'], ['Voyager 2 flies past Jupiter.', 'Voyager 2 survole Jupiter.']],
  ['1980-11-12', 1, ['Saturn', 'Saturne'], ["Voyager 1 passes Saturn. Its gravity bends the path up, out of the planets' plane.", 'Voyager 1 passe près de Saturne. Sa gravité dévie la sonde vers le haut, hors du plan des planètes.']],
  ['1981-08-26', 2, ['Saturn', 'Saturne'], ['Voyager 2 uses Saturn to turn towards Uranus.', 'Voyager 2 utilise Saturne pour tourner vers Uranus.']],
  ['1986-01-24', 2, ['Uranus', 'Uranus'], ['Voyager 2 is the first visitor to Uranus.', 'Voyager 2 est la première visiteuse d’Uranus.']],
  ['1989-08-25', 2, ['Neptune', 'Neptune'], ['Voyager 2 is the first visitor to Neptune, then turns south.', 'Voyager 2 est la première visiteuse de Neptune, puis part vers le sud.']],
  ['1990-02-14', 1, ['Pale Blue Dot', 'Point bleu pâle'], ['Voyager 1 looks back and photographs Earth as a tiny dot.', 'Voyager 1 se retourne et photographie la Terre : un tout petit point.']],
  ['2012-08-25', 1, ['Interstellar 1', 'Interstellaire 1'], ['Voyager 1 enters interstellar space.', "Voyager 1 entre dans l'espace interstellaire."]],
  ['2018-11-05', 2, ['Interstellar 2', 'Interstellaire 2'], ['Voyager 2 enters interstellar space.', "Voyager 2 entre dans l'espace interstellaire."]],
  ['2026-11-18', 1, ['One light-day', 'Un jour-lumière'], ['Voyager 1 is one light-day from Earth.', 'Voyager 1 est à un jour-lumière de la Terre.']]
];

// Extra stories for bright stars: [light-years as text, story]
const STARS = {
  Sirius: [['8.6 years', '8,6 ans'], ['The brightest star in the night sky. It has a tiny partner, a white dwarf the size of Earth.', "L'étoile la plus brillante de la nuit. Elle a une minuscule compagne, une naine blanche de la taille de la Terre."]],
  Vega: [['25 years', '25 ans'], ['In about 12,000 years, Vega will be near the pole of the sky, where Polaris is today.', "Dans environ 12 000 ans, Véga sera près du pôle du ciel, là où se trouve l'étoile Polaire."]],
  Arcturus: [['37 years', '37 ans'], ['An orange giant. Follow the curve of the Big Dipper handle to find it.', "Une géante orange. Suis la courbe du manche de la Grande Casserole pour la trouver."]],
  Capella: [['43 years', '43 ans'], ['It looks like one star, but it is really four stars.', 'On dirait une seule étoile, mais il y en a quatre.']],
  Rigel: [['about 860 years', 'environ 860 ans'], ["A blue supergiant: Orion's foot. Much hotter than the Sun.", "Une supergéante bleue : le pied d'Orion. Bien plus chaude que le Soleil."]],
  Betelgeuse: [['about 600 years', 'environ 600 ans'], ['A red supergiant. One day it will explode as a supernova, maybe in 100,000 years.', "Une supergéante rouge. Un jour, elle explosera en supernova, peut-être dans 100 000 ans."]],
  Procyon: [['11.5 years', '11,5 ans'], ['Its name means “before the dog”, because it often rises before Sirius.', "Son nom veut dire « avant le chien », car elle se lève souvent avant Sirius."]],
  Altair: [['17 years', '17 ans'], ['It spins so fast, about once in 8 hours, that it is squashed.', "Elle tourne si vite, un tour en 8 heures environ, qu'elle est aplatie."]],
  Aldebaran: [['about 65 years', 'environ 65 ans'], ['The orange eye of the Bull.', "L'œil orange du Taureau."]],
  Spica: [['about 250 years', 'environ 250 ans'], ['Two hot blue stars, so close that they go round each other in 4 days.', "Deux étoiles bleues très chaudes, si proches qu'elles se tournent autour en 4 jours."]],
  Antares: [['about 550 years', 'environ 550 ans'], ['Its name means “rival of Mars”, because both look red.', 'Son nom veut dire « rivale de Mars », car les deux sont rouges.']],
  Pollux: [['34 years', '34 ans'], ['A giant star. It probably has a planet heavier than Jupiter.', 'Une étoile géante. Elle a sans doute une planète plus lourde que Jupiter.']],
  Castor: [['about 50 years', 'environ 50 ans'], ['Six stars dancing together! A telescope can show two of them.', 'Six étoiles qui dansent ensemble ! Un télescope peut en montrer deux.']],
  Deneb: [['perhaps 1,500 to 2,600 years', 'peut-être 1 500 à 2 600 ans'], ['One of the most powerful stars you can see with your eyes. Its distance is hard to measure.', "Une des étoiles les plus puissantes visibles à l'œil nu. Sa distance est difficile à mesurer."]],
  Regulus: [['79 years', '79 ans'], ['The heart of the Lion.', 'Le cœur du Lion.']],
  Polaris: [['about 430 years', 'environ 430 ans'], ['The North Star. The whole sky seems to turn around it.', "L'étoile Polaire. Tout le ciel semble tourner autour d'elle."]],
  Algol: [['about 90 years', 'environ 90 ans'], ['The “demon star”. It gets dimmer every 2.9 days, when a partner star passes in front.', "L'« étoile du démon ». Elle faiblit tous les 2,9 jours, quand sa compagne passe devant."]],
  Mizar: [['about 80 years', 'environ 80 ans'], ['Good eyes can see a small star beside it: Alcor.', 'Avec de bons yeux, on voit une petite étoile à côté : Alcor.']],
  Fomalhaut: [['25 years', '25 ans'], ['A young star with a huge ring of dust around it.', 'Une jeune étoile entourée d’un immense anneau de poussière.']],
  Bellatrix: [['about 250 years', 'environ 250 ans'], ["Orion's shoulder. Compare its blue-white light with orange Betelgeuse.", "L'épaule d'Orion. Compare sa lumière bleutée avec Bételgeuse, orange."]]
};
const STARFR = { Polaris: 'Étoile Polaire', Betelgeuse: 'Bételgeuse', Vega: 'Véga', Altair: 'Altaïr', Aldebaran: 'Aldébaran', Capella: 'Capella', Spica: 'Spica', Regulus: 'Régulus', Antares: 'Antarès' };

// Telescope and naked-eye missions. e = tool, p = points
const MISSIONS = [
  { id: 'Moon', b: 1, e: 'telescope', p: 20, n: ['Craters of the Moon', 'Les cratères de la Lune'], d: ['Look along the line between light and dark. Shadows there make craters look deep.', "Regarde la limite entre la lumière et l'ombre. Les ombres y creusent les cratères."] },
  { id: 'Jupiter', b: 1, e: 'telescope', p: 40, n: ["Jupiter's four big moons", 'Les quatre grandes lunes de Jupiter'], d: ['Find small dots in a line beside Jupiter. Galileo saw them in 1610. Look again tomorrow: they move!', 'Cherche des petits points alignés près de Jupiter. Galilée les a vus en 1610. Regarde demain : ils bougent !'] },
  { id: 'Saturn', b: 1, e: 'telescope', p: 40, n: ['The rings of Saturn', 'Les anneaux de Saturne'], d: ['Use your strongest eyepiece last. Saturn is tiny, but you can see that it is not round.', "Commence par le plus faible grossissement. Saturne est minuscule, mais on voit bien qu'elle n'est pas ronde."] },
  { id: 'Mars', b: 1, e: 'telescope', p: 30, n: ['The red planet', 'La planète rouge'], d: ['First compare its colour with the stars around it. A dark mark or a white pole is a bonus.', "Compare d'abord sa couleur avec les étoiles voisines. Une tache sombre ou un pôle blanc, c'est un bonus."] },
  { id: 'Venus', b: 1, e: 'telescope', p: 30, n: ['The phase of Venus', 'La phase de Vénus'], d: ['Venus has phases, like the Moon. Wait until the Sun is completely gone.', 'Vénus a des phases, comme la Lune. Attends que le Soleil soit complètement couché.'] },
  { id: 'M42', r: [83.82, -5.39], e: 'telescope', p: 40, n: ['Orion Nebula', "Nébuleuse d'Orion"], k: ['about 1,300 years', 'environ 1 300 ans'], d: ["A cloud where stars are born, below Orion's belt. Look for four tiny stars in the middle.", "Un nuage où naissent des étoiles, sous la ceinture d'Orion. Cherche quatre petites étoiles au milieu."] },
  { id: 'M45', r: [56.75, 24.12], e: 'eyes', p: 20, n: ['The Pleiades', 'Les Pléiades'], k: ['about 440 years', 'environ 440 ans'], d: ['How many stars can you count with your eyes? Six is normal. Binoculars show dozens.', "Combien d'étoiles comptes-tu à l'œil nu ? Six, c'est normal. Les jumelles en montrent des dizaines."] },
  { id: 'M31', r: [10.68, 41.27], e: 'binoculars', p: 50, n: ['Andromeda Galaxy', "Galaxie d'Andromède"], k: ['2.5 million years', "2,5 millions d'années"], d: ['A soft, grey oval. It is hundreds of billions of stars, far outside our galaxy.', 'Un ovale gris et flou. Ce sont des centaines de milliards d’étoiles, loin de notre galaxie.'] },
  { id: 'Double Cluster', r: [34.75, 57.13], e: 'binoculars', p: 30, n: ['The Double Cluster', 'Le double amas de Persée'], k: ['about 7,500 years', 'environ 7 500 ans'], d: ['Two groups of young stars, side by side, between Perseus and Cassiopeia.', "Deux groupes d'étoiles jeunes, côte à côte, entre Persée et Cassiopée."] },
  { id: 'M44', r: [130.1, 19.67], e: 'binoculars', p: 30, n: ['The Beehive', 'La Ruche'], k: ['about 600 years', 'environ 600 ans'], d: ['In Cancer. It looks like a swarm of bees made of stars.', "Dans le Cancer. On dirait un essaim d'abeilles fait d'étoiles."] },
  { id: 'Castor', r: [113.65, 31.89], e: 'telescope', p: 40, n: ['Split Castor', 'Dédoubler Castor'], k: ['about 50 years', 'environ 50 ans'], d: ['One star for your eyes, two in a telescope. Use a strong eyepiece.', "Une étoile à l'œil nu, deux au télescope. Utilise un fort grossissement."] },
  { id: 'Mizar', r: [200.98, 54.93], e: 'eyes', p: 20, n: ['The eye test: Mizar and Alcor', "Le test des yeux : Mizar et Alcor"], k: ['about 80 years', 'environ 80 ans'], d: ['In the handle of the Big Dipper. Can you see two stars? A telescope shows three.', "Dans le manche de la Grande Casserole. Vois-tu deux étoiles ? Un télescope en montre trois."] },
  { id: 'Albireo', r: [292.68, 27.96], e: 'telescope', p: 40, n: ['Albireo, gold and blue', 'Albiréo, or et bleu'], k: ['about 400 years', 'environ 400 ans'], d: ['The head of the Swan. Two stars with two very different colours.', "La tête du Cygne. Deux étoiles de couleurs très différentes."] },
  { id: 'M13', r: [250.42, 36.46], e: 'telescope', p: 50, n: ['Hercules Cluster', "Amas d'Hercule"], k: ['22,000 to 25,000 years', '22 000 à 25 000 ans'], d: ['A ball of several hundred thousand very old stars. It looks like a fuzzy snowball.', "Une boule de plusieurs centaines de milliers d'étoiles très vieilles. On dirait une boule de neige floue."] },
  { id: 'M57', r: [283.4, 33.03], e: 'telescope', p: 50, n: ['Ring Nebula', "Nébuleuse de l'Anneau"], k: ['about 2,600 years', 'environ 2 600 ans'], d: ['The gas from a dying star, near Vega. It looks like a tiny smoke ring.', "Le gaz d'une étoile mourante, près de Véga. On dirait un petit rond de fumée."] }
];
const RANKS = [[0, ['Stargazer', "Observatrice d'étoiles"], ["Stargazer", "Rêve d'étoiles"]], [100, ['Moon walker', 'Pas sur la Lune']], [250, ['Planet hopper', 'Saute-planètes']], [500, ['Star navigator', 'Boussole stellaire']], [900, ['Mission commander', 'Chef de mission']], [1500, ['Interstellar', 'Interstellaire']], [3000, ['Galactic legend', 'Légende galactique']]];
RANKS[0] = [0, ['Stargazer', "Rêve d'étoiles"]];
const BADGES = [
  ['first', ['First light', 'Première lumière'], ['Complete one mission', 'Réussis une mission']],
  ['perfect', ['Perfect round', 'Sans faute'], ['8 out of 8 in a quiz', '8 sur 8 à un quiz']],
  ['streak', ['On fire', 'En feu'], ['5 right answers in a row', '5 bonnes réponses de suite']],
  ['tour', ['Grand tour', 'Grand Tour'], ['Visit all 13 worlds', 'Visite les 13 mondes']],
  ['spotter', ['Pattern hunter', 'Œil de lynx'], ['Name 15 constellations', 'Trouve 15 constellations']],
  ['solar', ['Planet master', 'Pro des planètes'], ['7 out of 8 in hard solar system', '7 sur 8 en système solaire difficile']],
  ['cosmos', ['Black hole brain', 'Cerveau cosmique'], ['7 out of 8 in hard deep space', '7 sur 8 en espace lointain difficile']],
  ['pilot', ['Mission control', 'Centre de contrôle'], ['7 out of 8 in hard exploration', '7 sur 8 en exploration difficile']],
  ['deep', ['Out of the galaxy', 'Hors de la galaxie'], ['See Andromeda', 'Observe Andromède']]
];
// Quiz topics: [id, name, description, badge for 7/8 on hard]
const TOPICS = [
  ['solar', ['Planets and moons', 'Planètes et lunes'], ['Our solar system', 'Notre système solaire'], 'solar'],
  ['deep', ['Deep space', 'Espace lointain'], ['Stars, galaxies, nebulas, black holes', 'Étoiles, galaxies, nébuleuses, trous noirs'], 'cosmos'],
  ['explore', ['Space explorers', 'Explorateurs'], ['Astronauts, probes and telescopes', 'Astronautes, sondes et télescopes'], 'pilot'],
  ['spot', ['Constellations', 'Constellations'], ['Real star patterns. Hard has no lines!', 'Vrais dessins d’étoiles. Difficile : sans les lignes !'], null]
];
// Easy constellation level: the shapes most people learn first
const FAMOUS = ['Ori', 'UMa', 'UMi', 'Cas', 'Cyg', 'Leo', 'Sco', 'Gem', 'Tau', 'Peg', 'Lyr', 'Aql', 'CMa', 'And'];
