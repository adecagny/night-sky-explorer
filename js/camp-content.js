// Five trainings, easy to hard. Every text is a pair: [English, French].
// Curriculum built from: the AFA skills list for the children's "Petite Ourse" course and the next levels, the "Petite Ourse" and "Grande Ourse"
// course pages, a one-week astronomy camp for ages 8-12, and space-camp programmes. Sources are listed in THIRD_PARTY.md.
const CAMP = [
  { id: 1, n: ['Sky guide', 'Guide du ciel'], d: ['Find your way at night, with no telescope', 'Trouve ton chemin la nuit, sans télescope'], c: '#7fdcd2',
    ls: [
      { id: '11', lab: 'bag1', n: ['Get ready', 'Se préparer'], p: [
        ['Your eyes need 20 to 30 minutes in the dark to see faint stars.', 'Tes yeux ont besoin de 20 à 30 minutes dans le noir pour voir les étoiles faibles.'],
        ['One look at a bright white light, and you have to start again. A weak red light is much better.', 'Un seul regard vers une lumière blanche vive, et il faut recommencer. Une faible lumière rouge est bien meilleure.'],
        ['Choose a safe place, far from street lamps, with a wide view of the sky. Always go with an adult.', 'Choisis un endroit sûr, loin des lampadaires, avec une grande vue sur le ciel. Vas-y toujours avec un adulte.']] },
      { id: '12', lab: 'polaris', n: ['Find north', 'Trouver le nord'], p: [
        ['The North Star shows you north. First, find the Big Dipper: seven bright stars, like a saucepan.', "L'étoile Polaire te montre le nord. Trouve d'abord la Grande Casserole : sept étoiles brillantes."],
        ['Take the two stars at the end of the bowl. Follow their line for 5 times the distance between them.', 'Prends les deux étoiles au bord de la casserole. Suis leur ligne sur 5 fois la distance entre elles.'],
        ['Is the Dipper too low? Look for Cassiopeia, a big W on the other side of the North Star.', "La Casserole est trop basse ? Cherche Cassiopée, un grand W de l'autre côté de l'étoile Polaire."]] },
      { id: '13', lab: 'fists', n: ['Measure with your hand', 'Mesurer avec ta main'], p: [
        ['Stretch out your arm and close one eye. Your little finger is about 1° wide. Your fist is about 10° wide.', "Tends le bras et ferme un œil. Ton petit doigt mesure environ 1°. Ton poing mesure environ 10°."],
        ['It works for children too: a smaller hand is on a shorter arm!', 'Cela marche aussi pour les enfants : une main plus petite est au bout d’un bras plus court !'],
        ['The Moon is only half a degree wide. Your little finger can hide it.', 'La Lune ne mesure qu’un demi-degré. Ton petit doigt peut la cacher.']] },
      { id: '14', lab: 'lights', n: ['What is that light?', "C'est quoi, cette lumière ?"], p: [
        ['Stars twinkle. Planets usually shine with a steady light.', 'Les étoiles scintillent. Les planètes brillent en général sans trembler.'],
        ['A plane has flashing lights. A satellite glides without flashing, and can vanish when it enters the shadow of Earth.', "Un avion a des lumières qui clignotent. Un satellite glisse sans clignoter, et peut disparaître en entrant dans l'ombre de la Terre."],
        ['A shooting star is gone in the blink of an eye.', "Une étoile filante disparaît en un clin d'œil."]] }],
    out: ['Outside, find the Big Dipper and the North Star. Then count how many fists there are from the horizon to the North Star.', "Dehors, trouve la Grande Casserole et l'étoile Polaire. Compte ensuite combien de poings il y a entre l'horizon et l'étoile Polaire."] },

  { id: 2, n: ['Earth, Moon and Sun', 'Terre, Lune et Soleil'], d: ['Days, seasons, phases and eclipses', 'Jours, saisons, phases et éclipses'], c: '#ffc24a',
    ls: [
      { id: '21', lab: 'gnomon', n: ['The shadow stick', "Le bâton d'ombre"], p: [
        ['The Sun seems to cross the sky from east to west. In fact, it is Earth that turns.', "Le Soleil semble traverser le ciel d'est en ouest. En réalité, c'est la Terre qui tourne."],
        ['Put a stick in the ground: this is a gnomon, one of the oldest tools in astronomy. Its shadow moves all day.', "Plante un bâton dans le sol : c'est un gnomon, l'un des plus vieux outils de l'astronomie. Son ombre bouge toute la journée."],
        ['When the shadow is shortest, the Sun is at its highest. This is solar noon. It is often not at 12:00 on your watch!', "Quand l'ombre est la plus courte, le Soleil est au plus haut. C'est le midi solaire. Souvent, ta montre n'indique pas 12 h 00 !"]] },
      { id: '22', lab: 'season', n: ['Why we have seasons', 'Pourquoi il y a des saisons'], p: [
        ['Earth leans by about 23.4°. It keeps leaning the same way all year, while it goes around the Sun.', "La Terre penche d'environ 23,4°. Elle penche toujours du même côté pendant qu'elle tourne autour du Soleil."],
        ['In June, the north leans towards the Sun: long days, and the Sun is high. It is summer in France.', "En juin, le nord penche vers le Soleil : les jours sont longs et le Soleil est haut. C'est l'été en France."],
        ['At the same time, it is winter in Australia.', "Au même moment, c'est l'hiver en Australie."]] },
      { id: '23', lab: 'phase', n: ['Phases of the Moon', 'Les phases de la Lune'], p: [
        ['The Sun always lights one half of the Moon. The Moon goes around us, so we see more or less of that half.', "Le Soleil éclaire toujours une moitié de la Lune. Elle tourne autour de nous : on voit plus ou moins cette moitié."],
        ['From one full Moon to the next takes about 29.5 days.', "D'une pleine Lune à la suivante, il se passe environ 29,5 jours."],
        ['Sometimes you can see the dark part of a thin Moon, very faintly. It is lit by sunlight that bounced off Earth!', "Parfois, on devine la partie sombre d'un fin croissant. Elle est éclairée par la lumière du Soleil renvoyée par la Terre !"]] },
      { id: '24', lab: 'eclipse', n: ['Make an eclipse', 'Fabriquer une éclipse'], p: [
        ['In a solar eclipse, the Moon is between the Sun and Earth. In a lunar eclipse, the Moon goes into the shadow of Earth.', "Dans une éclipse de Soleil, la Lune est entre le Soleil et la Terre. Dans une éclipse de Lune, elle passe dans l'ombre de la Terre."],
        ['Why not every month? The orbit of the Moon is tilted by about 5°, so its shadow usually misses us.', "Pourquoi pas chaque mois ? L'orbite de la Lune est inclinée d'environ 5° : son ombre nous rate presque toujours."],
        ['You can watch a lunar eclipse with your eyes. For the Sun, you need certified eclipse glasses.', "On peut regarder une éclipse de Lune à l'œil nu. Pour le Soleil, il faut des lunettes d'éclipse certifiées."]] }],
    out: ['On a sunny day, push a stick into the ground. Mark the end of its shadow every hour. Look at the ground, never at the Sun.', "Un jour de soleil, plante un bâton dans le sol. Marque le bout de son ombre toutes les heures. Regarde le sol, jamais le Soleil."] },

  { id: 3, n: ['Telescope pilot', 'Pilote de télescope'], d: ['Set up, aim, focus and follow', 'Installer, viser, mettre au point, suivre'], c: '#a9c8ff',
    ls: [
      { id: '31', lab: 'light', n: ['A bucket for light', 'Un seau à lumière'], p: [
        ['The main job of a telescope is not to make things bigger. It is to collect light.', "Le premier travail d'un télescope n'est pas de grossir. C'est de récolter de la lumière."],
        ['In the dark, the pupil of a young eye opens to about 7 mm. A telescope mirror is much wider.', "Dans le noir, la pupille d'un œil jeune s'ouvre à environ 7 mm. Le miroir d'un télescope est bien plus large."],
        ['Newton finished his first telescope with a mirror in 1668. Yours works in the same way.', 'Newton a terminé son premier télescope à miroir en 1668. Le tien marche de la même façon.']] },
      { id: '32', lab: 'power', n: ['Choose your power', 'Choisir le grossissement'], p: [
        ['Divide the focal length of the telescope by the number on the eyepiece. Here: 500 ÷ 25 = 20×.', "Divise la focale du télescope par le nombre écrit sur l'oculaire. Ici : 500 ÷ 25 = 20×."],
        ['A 2× Barlow lens doubles the power.', 'Une lentille de Barlow 2× double le grossissement.'],
        ['Start with the weakest eyepiece: it shows more sky. Then go stronger. Too much power gives a dark, blurry picture.', "Commence par l'oculaire le plus faible : il montre plus de ciel. Ensuite, grossis. Trop grossir donne une image sombre et floue."]] },
      { id: '33', lab: 'finder', n: ['Set the finder', 'Régler le chercheur'], p: [
        ['The finder is the small aiming tool on the tube. It must point exactly like the telescope.', "Le chercheur est le petit viseur sur le tube. Il doit viser exactement au même endroit que le télescope."],
        ['Set it by day. Point the telescope at something far away, like the top of a tower. Then move the finder until it shows the same thing.', "Règle-le le jour. Pointe le télescope vers quelque chose de lointain, comme le haut d'une tour. Puis bouge le chercheur pour viser la même chose."],
        ['By day, never point it near the Sun, and never leave the telescope alone.', 'Le jour, ne vise jamais près du Soleil, et ne laisse jamais le télescope seul.']] },
      { id: '34', lab: 'focus', n: ['Focus and follow', 'Mettre au point et suivre'], p: [
        ['Turn the focus wheel slowly. When a star is the smallest point possible, the picture is sharp.', "Tourne doucement la molette. Quand une étoile devient le plus petit point possible, l'image est nette."],
        ['Earth turns by 15° every hour. So the Moon slides out of your view, and you have to follow it.', "La Terre tourne de 15° par heure. La Lune sort donc de l'image, et il faut la suivre."],
        ['For a faint cloud, look a little to one side of it. The side of your eye sees better in the dark.', "Pour un nuage faible, regarde un peu à côté. Le côté de ton œil voit mieux dans le noir."]] }],
    out: ['With an adult, set the finder by day, away from the Sun. At night, find the Moon with 25 mm, then with 9 mm.', 'Avec un adulte, règle le chercheur le jour, loin du Soleil. La nuit, trouve la Lune avec le 25 mm, puis avec le 9 mm.'] },

  { id: 4, n: ['Space mission', 'Mission spatiale'], d: ['Distances, orbits, rockets and life on board', 'Distances, orbites, fusées et vie à bord'], c: '#ff7a5c',
    ls: [
      { id: '41', lab: 'scale', n: ['Walk the solar system', 'Marcher dans le système solaire'], p: [
        ['Earth is about 150 million km from the Sun. Astronomers call this distance 1 astronomical unit.', 'La Terre est à environ 150 millions de km du Soleil. Les astronomes appellent cette distance 1 unité astronomique.'],
        ['Shrink everything 10 billion times. The Sun is now a ball 14 cm wide, and 1 step of 1 metre is 10 million km.', 'Réduis tout 10 milliards de fois. Le Soleil devient une boule de 14 cm, et un pas de 1 mètre fait 10 millions de km.'],
        ['Earth is then a tiny bead, 1.3 mm wide. Space is mostly empty!', "La Terre est alors une perle minuscule de 1,3 mm. L'espace est surtout vide !"]] },
      { id: '42', lab: 'cannon', n: ['How to stay in orbit', 'Comment rester en orbite'], p: [
        ['Newton imagined a cannon on a very high mountain. Shoot a ball: it falls. Shoot faster: it falls farther away.', 'Newton a imaginé un canon sur une très haute montagne. Tire un boulet : il tombe. Tire plus vite : il tombe plus loin.'],
        ['Fast enough, the ball keeps falling, but Earth curves away under it. It never lands: it is in orbit.', "Assez vite, le boulet tombe toujours, mais la Terre s'arrondit sous lui. Il n'atterrit jamais : il est en orbite."],
        ['The Space Station does this at about 28,000 km/h, 400 km above us.', 'La Station spatiale fait cela à environ 28 000 km/h, à 400 km au-dessus de nous.']] },
      { id: '43', lab: 'stages', n: ['Why rockets drop parts', "Pourquoi une fusée s'allège"], p: [
        ['A rocket pushes gas down, and the gas pushes the rocket up. Newton called this action and reaction.', "Une fusée pousse du gaz vers le bas, et le gaz pousse la fusée vers le haut. Newton appelle cela l'action et la réaction."],
        ['Most of a rocket is fuel. Empty tanks are useless weight, so the rocket drops them. Each part is called a stage.', "Une fusée est surtout remplie de carburant. Les réservoirs vides sont un poids inutile, alors elle les lâche. Chaque partie s'appelle un étage."],
        ['Until now, only rockets with several stages have reached orbit.', "Jusqu'ici, seules des fusées à plusieurs étages ont atteint l'orbite."]] },
      { id: '44', lab: 'bag2', n: ['Life on the Space Station', 'Vivre dans la Station spatiale'], p: [
        ['On board, everything floats: water, crumbs and people. So astronauts do many things differently.', "À bord, tout flotte : l'eau, les miettes et les gens. Les astronautes font donc beaucoup de choses autrement."],
        ['Muscles and bones get weaker when you float. Astronauts exercise for about 2 hours every day.', "Les muscles et les os s'affaiblissent quand on flotte. Les astronautes font environ 2 heures de sport par jour."],
        ['Water is precious. The Station can recycle about 98% of it, even from sweat, breath and urine.', "L'eau est précieuse. La Station peut en recycler environ 98 %, même celle de la sueur, de la respiration et de l'urine."]] }],
    out: ['Use a 14 cm ball as the Sun. Walk 15 big steps of 1 metre and put down a 1 mm dot: this is Earth. Jupiter is at 78 steps!', "Prends une balle de 14 cm pour le Soleil. Fais 15 grands pas de 1 mètre et pose un point de 1 mm : c'est la Terre. Jupiter est à 78 pas !"] },

  { id: 5, n: ['Astrophysics', 'Astrophysique'], d: ['Read starlight like a scientist', 'Lis la lumière des étoiles comme les scientifiques'], c: '#d8a8ff',
    ls: [
      { id: '51', lab: 'heat', n: ['The colour of heat', 'La couleur de la chaleur'], p: [
        ['The colour of a star tells you its temperature. Red stars are the coolest. Blue stars are the hottest.', "La couleur d'une étoile donne sa température. Les étoiles rouges sont les moins chaudes. Les bleues sont les plus chaudes."],
        ['The surface of the Sun is at about 5,500 °C. From space, its light looks white.', "La surface du Soleil est à environ 5 500 °C. Vue de l'espace, sa lumière paraît blanche."],
        ['Astronomers sort stars with letters: O, B, A, F, G, K, M, from hot to cool. The Sun is a G star.', 'Les astronomes classent les étoiles avec des lettres : O, B, A, F, G, K, M, de chaud à froid. Le Soleil est une étoile G.']] },
      { id: '52', lab: 'lines', n: ['The barcode of light', 'Le code-barres de la lumière'], p: [
        ['A prism spreads light into a rainbow. In starlight, this rainbow has thin dark lines.', 'Un prisme étale la lumière en arc-en-ciel. Dans la lumière des étoiles, cet arc-en-ciel a de fines lignes sombres.'],
        ['Each element, like hydrogen, always makes the same lines. It is like a barcode or a fingerprint.', "Chaque élément, comme l'hydrogène, fait toujours les mêmes lignes. C'est comme un code-barres ou une empreinte."],
        ['Helium was seen first in sunlight, in 1868. Its name comes from the Greek word for the Sun.', "L'hélium a d'abord été vu dans la lumière du Soleil, en 1868. Son nom vient du mot grec pour Soleil."]] },
      { id: '53', lab: 'fate', n: ['The life of a star', "La vie d'une étoile"], p: [
        ['The mass of a star decides how it will end. A star like the Sun becomes a white dwarf, about as big as Earth.', "La masse d'une étoile décide de sa fin. Une étoile comme le Soleil devient une naine blanche, à peu près grande comme la Terre."],
        ['A star with more than about 8 times the mass of the Sun can explode as a supernova.', 'Une étoile de plus de 8 fois la masse du Soleil environ peut exploser en supernova.'],
        ['Massive stars make elements like oxygen and iron. The iron in your blood was made in stars!', "Les étoiles massives fabriquent des éléments comme l'oxygène et le fer. Le fer de ton sang a été fabriqué dans des étoiles !"]] },
      { id: '54', lab: 'transit', n: ['Hunt for planets', 'Chasser les planètes'], p: [
        ['Planets around other stars are very hard to photograph: the star is far too bright.', "Les planètes autour d'autres étoiles sont très difficiles à photographier : l'étoile est bien trop brillante."],
        ['So we watch the light of the star. If a planet passes in front, the light drops a little. This is a transit.', "On surveille donc la lumière de l'étoile. Si une planète passe devant, la lumière baisse un peu. C'est un transit."],
        ['In 1995, Michel Mayor and Didier Queloz found the first planet around a star like the Sun: 51 Pegasi b. They used another method: the star wobbled.', "En 1995, Michel Mayor et Didier Queloz ont trouvé la première planète autour d'une étoile comme le Soleil : 51 Pegasi b. Leur méthode était différente : l'étoile bougeait un peu."]] }],
    out: ['Outside, find an orange star and a blue-white star. In winter: Betelgeuse and Rigel, in Orion. Which one is hotter?', "Dehors, trouve une étoile orange et une étoile bleutée. En hiver : Bételgeuse et Rigel, dans Orion. Laquelle est la plus chaude ?"] }
];
Object.assign(UI, {
  camp: ['Training', 'Formation'], ctitle: ['Training camp', 'Camp de formation'], cintro: ['Five trainings, from easy to very hard. Each one has 4 lessons, a mission outside and an exam.', 'Cinq formations, de facile à très difficile. Chacune a 4 leçons, une mission dehors et un examen.'],
  lesson: ['Lesson', 'Leçon'], tryit: ['Your turn', 'À toi de jouer'], check: ['Check', 'Vérifier'], exam: ['Exam', 'Examen'], exnote: ['8 questions. You need 6 right answers to pass.', '8 questions. Il faut 6 bonnes réponses pour réussir.'], startex: ['Start the exam', "Commencer l'examen"],
  outside: ['Mission outside', 'Mission dehors'], didit: ['I did it!', "Je l'ai fait !"], done: ['Done', 'Fait'], nextl: ['Next lesson', 'Leçon suivante'], toexam: ['Go to the exam', "Passer à l'examen"], passed: ['Diploma', 'Diplôme'],
  almost: ['Almost! Read the lessons again and try once more.', 'Presque ! Relis les leçons et essaie encore.'], pickall: ['Choose all the right ones, then check.', 'Choisis tout ce qui convient, puis vérifie.'], notyet2: ['Not yet. Try again!', 'Pas encore. Essaie encore !'], solved: ['Well done!', 'Bravo !'], nextt: ['Next training', 'Formation suivante'], unofficial: ['This is a game, not an official course.', "C'est un jeu, pas une formation officielle."]
});
BADGES.push(['camp', ['Camp graduate', 'Diplôme du camp'], ['Pass all 5 trainings', 'Réussis les 5 formations']]);
TOPICS.push(['camp', ['Training camp', 'Camp de formation'], ['Sky skills, telescopes, rockets, starlight', 'Observer, télescopes, fusées, lumière'], null]);
