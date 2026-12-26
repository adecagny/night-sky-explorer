// Real photos in /photos. Credits are in THIRD_PARTY.md.
const PHOTOS = { // for the Worlds tab and the telescope view
  Sun: ['sun', ['The Sun in ultraviolet light, seen by the SDO spacecraft in 2010. The orange colour was added.', 'Le Soleil en ultraviolet, vu par la sonde SDO en 2010. La couleur orange a été ajoutée.']],
  Mercury: ['mercury', ['Mercury, seen by the MESSENGER probe. The bright lines are material thrown out by impacts.', 'Mercure, vue par la sonde MESSENGER. Les lignes claires sont des débris projetés par des impacts.']],
  Venus: ['venus', ['The clouds of Venus, seen by Mariner 10 in 1974. The contrast was made stronger.', 'Les nuages de Vénus, vus par Mariner 10 en 1974. Le contraste a été renforcé.']],
  Earth: ['earth', ['Earth, photographed by the Apollo 17 astronauts in 1972. Find Africa!', 'La Terre, photographiée par les astronautes d’Apollo 17 en 1972. Trouve l’Afrique !']],
  Moon: ['moon', ['The near side of the Moon, made from many photos by the LRO probe in 2010.', 'La face visible de la Lune, assemblée avec de nombreuses photos de la sonde LRO en 2010.']],
  Mars: ['mars', ['Mars, made from many Viking photos. The long scar is Valles Marineris, a giant canyon.', 'Mars, assemblée avec de nombreuses photos des sondes Viking. La longue cicatrice est Valles Marineris, un canyon géant.']],
  Jupiter: ['jupiter', ['Jupiter and its Great Red Spot, seen by Hubble in 2014.', 'Jupiter et sa Grande Tache rouge, vues par Hubble en 2014.']],
  Saturn: ['saturn', ['Saturn, seen by the Cassini probe. The tiny dots are moons.', 'Saturne, vue par la sonde Cassini. Les petits points sont des lunes.']],
  Uranus: ['uranus', ['Uranus, seen by Voyager 2 in 1986.', 'Uranus, vue par Voyager 2 en 1986.']],
  Neptune: ['neptune', ['Neptune, seen by Voyager 2 in 1989. The blue was made stronger: the real colour is paler.', 'Neptune, vue par Voyager 2 en 1989. Le bleu a été renforcé : la vraie couleur est plus pâle.']],
  Pluto: ['pluto', ['Pluto and its icy heart, seen by New Horizons in 2015.', 'Pluton et son cœur de glace, vus par New Horizons en 2015.']],
  'Voyager 1': ['record', ['The cover of the Golden Record. The drawings explain how to play it and where the Sun is.', "La pochette du disque d'or. Les dessins expliquent comment le lire et où se trouve le Soleil."]],
  'Voyager 2': ['record', ['Voyager 2 carries the same Golden Record as Voyager 1.', "Voyager 2 emporte le même disque d'or que Voyager 1."]],
  M42: ['orion', ['The Orion Nebula, seen by Hubble. Thousands of stars are hidden in this picture.', "La nébuleuse d'Orion, vue par Hubble. Des milliers d'étoiles se cachent dans cette image."]],
  M45: ['pleiades', ['The Pleiades. Dust near the stars reflects their blue light.', 'Les Pléiades. La poussière près des étoiles renvoie leur lumière bleue.']],
  M31: ['andromeda', ['The Andromeda Galaxy in ultraviolet light. The blue rings are full of young, hot stars.', "La galaxie d'Andromède en ultraviolet. Les anneaux bleus sont pleins d'étoiles jeunes et chaudes."]],
  M13: ['m13', ['The heart of the Hercules Cluster, seen by Hubble.', "Le cœur de l'amas d'Hercule, vu par Hubble."]],
  M57: ['ring', ['The Ring Nebula, seen by Hubble. Colours show different gases.', "La nébuleuse de l'Anneau, vue par Hubble. Les couleurs montrent différents gaz."]],
  Crab: ['crab', ['The Crab Nebula: what is left of a star that people saw explode in the year 1054.', "La nébuleuse du Crabe : ce qui reste d'une étoile dont on a vu l'explosion en l'an 1054."]],
  Pillars: ['pillars', ['The Pillars of Creation, in the Eagle Nebula. New stars form inside these clouds of gas and dust.', "Les Piliers de la création, dans la nébuleuse de l'Aigle. Des étoiles se forment dans ces nuages de gaz et de poussière."]],
  Sombrero: ['sombrero', ['The Sombrero Galaxy. We see it almost from the side.', 'La galaxie du Sombrero. On la voit presque de profil.']],
  Whirlpool: ['whirlpool', ['The Whirlpool Galaxy and a smaller galaxy beside it.', 'La galaxie du Tourbillon et une galaxie plus petite à côté.']]
};
const ALBUM = [['M42', ['Orion Nebula', "Nébuleuse d'Orion"]], ['Pillars', ['Pillars of Creation', 'Piliers de la création']], ['Whirlpool', ['Whirlpool Galaxy', 'Galaxie du Tourbillon']], ['Crab', ['Crab Nebula', 'Nébuleuse du Crabe']], ['Sombrero', ['Sombrero Galaxy', 'Galaxie du Sombrero']], ['M57', ['Ring Nebula', "Nébuleuse de l'Anneau"]], ['M31', ['Andromeda Galaxy', "Galaxie d'Andromède"]], ['M45', ['Pleiades', 'Pléiades']], ['M13', ['Hercules Cluster', "Amas d'Hercule"]]];
function photoSheet(id, name) { const p = PHOTOS[id]; sheet(`<h2></h2><img class="photo" src="photos/${p[0]}.webp" alt="${esc(T(p[1]))}"><p style="margin:12px 0">${esc(T(p[1]))}</p><button class="ghost" data-close style="width:100%">${T('close')}</button>`).querySelector('h2').textContent = name; }
