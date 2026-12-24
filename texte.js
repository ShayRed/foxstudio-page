// Alle längeren Texte der Seite, immer [Deutsch, Englisch].
const SPOTS=[
  [43.2,1.7,['Studio und Welt','Studio and World'],['Hier wechselst du den Modus. Im Studio bearbeitest du Chars, Mobs, Effekte, Skills und Shinings, in Welt die Maps. Was du offen hast, bleibt beim Wechsel offen.','This switches the mode. In Studio you edit chars, mobs, effects, skills and shinings, in World the maps. Whatever you have open stays open.']],
  [31,5.2,['Werkzeuge','Tools'],['Auswahl, Höhe, Textur, Wasser, Attribute, Streuen, Mobs und Wege. Die Tasten 1 bis 8 gehen auch.','Select, height, texture, water, attributes, scatter, mobs and paths. Keys 1 to 8 work as well.']],
  [51.6,5.2,['Ebenen','Layers'],['Gelände, Gebäude, Bäume, Wasser, Effekte, Himmel und Nebel blendest du hier einzeln aus. Praktisch, wenn unter einem Baum etwas klemmt.','Hide terrain, buildings, trees, water, effects, sky and fog one by one. Handy when something is stuck under a tree.']],
  [17.6,34,['Karten und Bibliothek','Maps and library'],['Alle Maps aus deinem Client, aus entpackten Ordnern und aus Archiven. Doppelklick öffnet eine. Im Tab daneben liegen Gebäude, Bäume und Effekte als Bilder zum Setzen.','Every map in your client, from unpacked folders and from archives. Double click opens one. The tab next to it holds buildings, trees and effects as pictures, ready to place.']],
  [17.6,80,['Übersicht','Overview'],['Die ganze Map von oben. Ein Klick bringt die Kamera an diese Stelle.','The whole map from above. One click takes the camera there.']],
  [38.6,13.4,['Wo du gerade bist','Where you are'],['Name der Map, Position in Metern und Himmelsrichtung.','Map name, position in metres and compass direction.']],
  [97.6,8.9,['Werkzeug, Karte und Umgebung','Tool, map and environment'],['Rechts stehen die Werte: Pinselgröße, Lage eines Gebäudes, Größe der Map, Tageszeit, Nebel und Himmel. Du ziehst an einer Zahl oder tippst sie ein. Die Panels kannst du lösen und andocken, wo du willst.','The values are on the right: brush size, position of a building, map size, time of day, fog and sky. Drag a number or type it in. Panels can be undocked and docked wherever you like.']]
];

// Taste, Clip, Name, Titel, Text, Einzelheiten
const TOOLS=[
  ['1','setzen',['Objekte','Objects'],['Gebäude aussuchen, hinstellen, drehen','Pick a building, place it, turn it'],['In der Bibliothek siehst du jedes Gebäude als Bild. Anklicken, auf die Map klicken, fertig. Mit R drehst du, mit gedrückter Alt-Taste ziehst du eine Kopie heraus.','The library shows every building as a picture. Click it, click the map, done. R turns it, dragging with Alt pulls out a copy.'],[['Umschalt + Ziehen ändert die Höhe','Shift + drag changes the height'],['Rahmen aufziehen und viele auf einmal bewegen','Draw a box and move many at once'],['Strg+C und Strg+V, auch in eine andere Map','Ctrl+C and Ctrl+V, even into another map']]],
  ['2','hoehe',['Höhe','Height'],['Berg hochziehen, dann Regen drüber','Raise a hill, then let it rain'],['Mit dem Pinsel hebst und senkst du den Boden. Danach nimmst du Erosion: Sie wäscht Rinnen in den Hang, und der Berg sieht nicht mehr nach Pinsel aus.','The brush raises and lowers the ground. Then you switch to erosion: it washes grooves into the slope, so the hill stops looking like a brush stroke.'],[['Ebnen, Glätten, Rauschen, Rampe und Terrassen','Level, smooth, noise, ramp and terraces'],['Klonen überträgt eine Bodenform an eine andere Stelle','Clone copies a ground shape somewhere else'],['Strg senkt, Umschalt glättet','Ctrl lowers, Shift smooths']]],
  ['3','textur',['Textur','Texture'],['Weg ins Gras malen','Paint a path into the grass'],['Alle Bodentexturen der Map liegen rechts als Kacheln. Farbe wählen, malen, und mit Gras holst du dir die Kanten zurück.','All ground textures of the map are tiles on the right. Pick one, paint, and use grass to clean up the edges.'],[['Regeln: nur an Hängen, nur ab einer Höhe, nur auf einer bestimmten Textur','Rules: only on slopes, only above a height, only on one texture'],['Ganze Map nach Neigung und Höhe bemalen lassen','Let it paint the whole map by slope and height'],['Eigene Texturen dazunehmen','Add your own textures']]],
  ['4','wasser',['Wasser','Water'],['Mulde graben, Teich füllen','Dig a hollow, fill a pond'],['Boden absenken, Wasserhöhe einstellen, in die Mulde klicken. Das Wasser läuft bis zum Ufer und hört dort auf.','Lower the ground, set the water height, click into the hollow. The water runs up to the shore and stops there.'],[['Wasser auch frei malen oder radieren','Paint or erase water freely'],['Alles Wasser der Map auf einmal heben oder senken','Raise or lower all water at once']]],
  ['5','attribute',['Attribute','Attributes'],['Sehen, wo keiner durchkommt','See where nobody gets through'],['Rot ist gesperrt. Du malst Sperren, Wasser und Safezone direkt auf die Map und siehst sofort, ob am Haus eine Lücke ist.','Red is blocked. You paint blocked ground, water and safe zones right onto the map and spot a gap next to a house at once.'],[['Steile Hänge und tiefes Wasser automatisch sperren','Block steep slopes and deep water automatically'],['Grundflächen der Gebäude sperren','Block the footprint of buildings'],['server_attr wird passend dazu geschrieben','server_attr is written to match']]],
  ['6','streuen',['Streuen','Scatter'],['Wald in fünf Sekunden','A forest in five seconds'],['Drei Baumarten anklicken und über die Wiese malen. Jeder Baum steht anders gedreht, und im Wasser oder auf gesperrtem Boden landet keiner.','Click three kinds of tree and paint across the meadow. Every tree is turned differently, and none ends up in water or on blocked ground.'],[['Dichte, Mindestabstand und größte Neigung einstellbar','Density, minimum distance and steepest slope'],['Mit Strg radierst du wieder weg','Ctrl erases again'],['Geht genauso mit Steinen und Gebäuden','Works the same with rocks and buildings']]],
  ['7','monster',['Mobs','Mobs'],['Mobs stehen als Modelle auf der Map','Mobs stand on the map as models'],['Name eintippen, Mob wählen, auf die Map klicken. Du siehst den Tiger selbst und dazu die Fläche, in der er spawnt. Geschrieben werden regen.txt, npc.txt, boss.txt und stone.txt.','Type a name, choose the mob, click the map. You see the tiger itself and the area it spawns in. It writes regen.txt, npc.txt, boss.txt and stone.txt.'],[['Anzahl, Wiederkehr, Blickrichtung und Gruppen','Count, respawn time, direction and groups'],['Über die ganze Map verteilen','Spread them across the whole map'],['Werte für alle Einträge auf einmal ändern','Change values for all entries at once']]],
  ['8','wege',['Straßen','Roads'],['Linie ziehen, Straße liegt','Draw a line, get a road'],['Beim Loslassen wird der Boden entlang der Linie eben, und die Textur kommt gleich mit drauf.','When you let go, the ground along the line is levelled and the texture goes on in the same step.'],[['Breite und weicher Rand einstellbar','Width and soft edge adjustable'],['Dasselbe Werkzeug zieht auch Wälle hoch','The same tool raises ridges too']]],
  ['8','fluss',['Flüsse','Rivers'],['Fluss mit Bett und Wasser','A river with bed and water'],['Gleiche Bewegung wie bei der Straße: Linie ziehen, loslassen. FoxStudio gräbt das Bett und füllt es.','Same move as with the road: draw a line, let go. FoxStudio digs the bed and fills it.'],[['Tiefe und Breite vorher einstellen','Set depth and width first'],['Ufer mit eigener Textur','Shore with its own texture']]],
  ['Tab','laufen',['Ablaufen','Walk around'],['Einmal selbst durchlaufen','Walk through it yourself'],['Tab drücken und mit W, A, S, D über die Map laufen, in der Kameraansicht, die du aus dem Spiel kennst. So merkst du, ob ein Durchgang zu eng ist.','Press Tab and walk the map with W, A, S, D, with the camera you know from the game. That is how you notice a passage is too narrow.'],[['Alle neun Chars zur Auswahl','All nine chars to choose from'],['Bleibt auf Wunsch an gesperrtem Boden stehen','Stops at blocked ground if you want']]],
  ['Strg+N','neuekarte',['Neue Map','New map'],['Neue Map, und die Berge sind schon da','New map, mountains included'],['Größe wählen, Geländeform wählen, so lange auf „Andere Variante“ klicken, bis die Vorschau passt. Ladezeit ist im Video herausgeschnitten.','Choose size and land shape, then click for another variant until the preview fits. Loading time is cut from the video.'],[['Sucht einen freien Platz in der Weltkarte','Finds a free spot in the world map'],['Rand wird gleich gesperrt','The border is blocked right away'],['Größe später ändern geht auch','You can change the size later']]],
  ['','pruefung',['Prüfung','Map check'],['Fehler finden, bevor es Spieler tun','Find mistakes before players do'],['Ein Klick, und du bekommst eine Liste: fehlende Modelle, schwebende Bäume, eingesperrte Mobs, falsche Server-Dateien. Klick auf eine Zeile und du stehst davor.','One click gives you a list: missing models, floating trees, trapped mobs, wrong server files. Click a line and you are standing in front of it.'],[['Was eindeutig ist, behebt FoxStudio selbst','Clear cases are fixed for you'],['Auch das lässt sich zurücknehmen','That can be undone as well']]]
];

const COLORS=[['gold','#E9C52A',['Gold','Gold']],['blau','#3FA9F5',['Blau','Blue']],['gruen','#3CC46A',['Grün','Green']],['feuer','#F08A2C',['Feuer','Fire']],['violett','#C94BE0',['Violett','Violet']],['rot','#E23B32',['Rot','Red']]];
const AURA=[['Aura mit Blitzen','Aura with lightning'],['Diese Aura ist komplett neu entstanden, mit eigenen Texturen: 15 Elemente, vom Leuchten am Körper bis zu den kleinen Blitzen. Sie ist ein Rüstungs-Shining.','This aura was made from scratch with its own textures: 15 elements, from the glow on the body to the small bolts of lightning. It is an armour shining.']];
const SHINE=['Die Bilder kommen direkt aus der FoxStudio-Vorschau.','The images come straight from the FoxStudio preview.'];

// Start im Video (Sekunden), Schritt, Erklärung
const MAKE=[
  [0,['Vorlage aussuchen','Pick a template'],['Ein Shining aus der Liste, das deiner Idee nahekommt.','A shining from the list that comes close to your idea.']],
  [4.6,['„Neu aus Auswahl“ klicken','Click “Neu aus Auswahl”'],['Legt Kopien aller Dateien an und sucht eine freie Nummer. Das Original bleibt heil.','Means “new from selection”. Copies all files and finds a free number. The original stays as it is.']],
  [7.8,['Effekt öffnen','Open the effect'],['Links siehst du, aus welchen Partikeln die Flamme besteht.','On the left you see the particles the flame is made of.']],
  [10.8,['Farbe über die Zeit ändern','Change colour over time'],['Rot am Anfang hochziehen, am Ende auf null. Die Flamme ändert sich sofort mit.','Drag red up at the start and down to zero at the end. The flame changes right away.']],
  [29.3,['Speichern','Save'],['Die Effekte und die shiningdata.py landen in deinem Arbeitsordner.','The effects and shiningdata.py go to your work folder.']],
  [31.8,['Von allen Seiten anschauen','Look at it from all sides'],['Dein Shining steht jetzt in der Liste, der Char trägt es schon.','Your shining is in the list now and the char is already wearing it.']]
];

const CHARS=[['warrior_m',['Krieger','Warrior, m']],['warrior_w',['Kriegerin','Warrior, f']],['assassin_m',['Ninja, m','Ninja, m']],['assassin_w',['Ninja, w','Ninja, f']],['sura_m',['Sura, m','Sura, m']],['sura_w',['Sura, w','Sura, f']],['shaman_m',['Schamane','Shaman, m']],['shaman_w',['Schamanin','Shaman, f']],['wolfman_m',['Lykaner','Lycan']]];

const AI=[
  [['Leere Map anlegen','Create an empty map'],'create_map  2 x 2, valley'],
  [['Boden, Wege, Platz, Teich und Fluss','Ground, roads, square, pond and river'],'edit_ground  level, paint, fill_water, river'],
  [['Acht Häuser um den Platz','Eight houses around the square'],'place_objects  8'],
  [['Wald drumherum','Forest around it'],'scatter_objects  density, distance, seed'],
  [['Mobs, NPCs, Schatten und Prüfung','Mobs, NPCs, shadows and check'],'place_monsters, bake_map, check_map']
];

const AREAS=[['alle',['Alles','All']],['map',['Maps','Maps']],['obj',['Objekte','Objects']],['mob',['Mobs','Mobs']],['fx',['Effekte','Effects']],['ani',['Skills','Skills']],['shi',['Shinings','Shinings']],['safe',['Speichern','Saving']],['ki',['KI','AI']]];
const FEATURES=[
  ['map',['Maps öffnen','Open maps'],['Aus entpackten Ordnern und direkt aus den Archiven.','From unpacked folders and straight from the archives.']],
  ['map',['Frei fliegen','Fly freely'],['Rechte Maustaste halten, mit W, A, S, D, Q und E fliegen. Das Mausrad regelt das Tempo.','Hold the right mouse button and fly with W, A, S, D, Q and E. The wheel sets the speed.']],
  ['map',['Übersicht','Overview'],['Map von oben, ein Klick stellt die Kamera dorthin.','The map from above, one click moves the camera.']],
  ['map',['Höhe formen','Shape the ground'],['Anheben, Senken, Ebnen, Glätten, feste Höhe.','Raise, lower, level, smooth, fixed height.']],
  ['map',['Erosion','Erosion'],['Regen wäscht Rinnen in Hänge und füllt Mulden.','Rain washes grooves into slopes and fills hollows.']],
  ['map',['Terrassen und Rampen','Terraces and ramps'],['Hänge in Stufen schneiden oder ein gleichmäßiges Gefälle ziehen.','Cut slopes into steps or draw an even gradient.']],
  ['map',['Klonen','Clone'],['Eine Bodenform an anderer Stelle wiederverwenden.','Reuse a ground shape somewhere else.']],
  ['map',['Spiegeln','Mirror'],['Der Pinsel arbeitet auf Wunsch gleichzeitig auf der anderen Seite der Map. Gut für PvP-Maps.','The brush can work on the opposite side of the map at the same time. Good for PvP maps.']],
  ['map',['Texturen malen','Paint textures'],['Mit weichem Rand, Dichte und Regeln für Hang, Höhe und Untergrund.','With soft edge, density and rules for slope, height and ground.']],
  ['map',['Automatisch bemalen','Paint automatically'],['Fels an Hängen, Gras unten: einmal einstellen, ganze Map fertig.','Rock on slopes, grass below: set it once, the whole map is done.']],
  ['map',['Wasser','Water'],['Bis zum Ufer füllen, frei malen, alles heben oder senken.','Fill to the shore, paint freely, raise or lower all of it.']],
  ['map',['Straßen, Flüsse, Wälle','Roads, rivers, ridges'],['Linie zeichnen, der Boden passt sich an.','Draw a line and the ground follows.']],
  ['map',['Attribute','Attributes'],['Gesperrt, Wasser und Safezone malen oder automatisch setzen lassen.','Paint blocked, water and safe zones or have them set automatically.']],
  ['map',['Tageszeit','Time of day'],['Ein Regler für Sonne, Licht, Nebel und Himmel. Oder jeden Wert einzeln.','One slider for sun, light, fog and sky. Or every value on its own.']],
  ['map',['Neue Map','New map'],['Flach, Talkessel und andere Formen, mit Vorschau vor dem Anlegen.','Flat, valley and other shapes, with a preview before you create it.']],
  ['map',['Größe ändern','Change size'],['Gebiete an jeder Seite anbauen oder abschneiden.','Add or cut sectors on any side.']],
  ['map',['Schatten und Minimap','Shadows and minimap'],['Werden aus der Map berechnet, einzeln oder für alles.','Calculated from the map, per sector or for everything.']],
  ['map',['Map prüfen','Check a map'],['Listet fehlende Dateien und kaputte Stellen und behebt einen Teil davon.','Lists missing files and broken spots and fixes some of them.']],
  ['map',['Ablaufen','Walk around'],['Mit einem Char durch die Map laufen, bevor sie auf den Server geht.','Walk the map with a char before it goes to the server.']],
  ['obj',['Bibliothek mit Bildern','Library with pictures'],['Gebäude, Bäume, Effekte und Töne nach Ordnern, mit Suche.','Buildings, trees, effects and sounds by folder, with search.']],
  ['obj',['Setzen, drehen, neigen','Place, turn, tilt'],['Mit der Maus oder über genaue Zahlen, auf Wunsch am Raster.','With the mouse or exact numbers, on a grid if you like.']],
  ['obj',['Alle dieser Art','All of this kind'],['Alle gleichen Objekte auswählen und zusammen ändern oder löschen.','Select all identical objects and change or delete them together.']],
  ['obj',['Kopieren zwischen Maps','Copy between maps'],['Strg+C in der einen Map, Strg+V in der anderen.','Ctrl+C in one map, Ctrl+V in the other.']],
  ['obj',['Streuen','Scatter'],['Mischung aus mehreren Vorlagen mit Dichte und Abstand.','A mix of several templates with density and distance.']],
  ['obj',['Eigene Vorlagen','Your own templates'],['Eigene Modelle als Vorlage anlegen, auch viele auf einmal.','Turn your own models into templates, many at once if needed.']],
  ['mob',['Mobs, NPCs, Bosse, Metinsteine','Mobs, NPCs, bosses, Metin stones'],['Als Modelle auf der Map, mit Fläche und Namen.','As models on the map, with area and name.']],
  ['mob',['Suche nach Name oder Nummer','Search by name or number'],['„tiger“ tippen und auswählen.','Type “tiger” and choose.']],
  ['mob',['Verteilen','Spread'],['20 Wölfe mit 15 m Abstand über die Map, ohne Klickerei.','20 wolves 15 m apart across the map, without all the clicking.']],
  ['mob',['Alle ändern','Change all'],['Anzahl oder Wiederkehr für jeden Eintrag auf einmal setzen.','Set count or respawn time for every entry in one go.']],
  ['mob',['Server-Ordner laden','Load a server folder'],['Liest regen.txt, npc.txt, boss.txt und stone.txt ein, die du schon hast.','Reads the regen.txt, npc.txt, boss.txt and stone.txt you already have.']],
  ['fx',['Effekte öffnen','Open effects'],['.mse laden und allein oder am Char ansehen.','Load a .mse and view it alone or on the char.']],
  ['fx',['Neu anlegen','Create new'],['Partikel, Meshes und Licht zusammenstellen.','Combine particles, meshes and light.']],
  ['fx',['Kurven','Curves'],['Größe, Farbe oder Tempo über die Zeit. Doppelklick setzt einen Punkt.','Size, colour or speed over time. Double click adds a point.']],
  ['fx',['An Knochen hängen','Attach to a bone'],['Knochen anklicken, Effekt sitzt dort und läuft mit.','Click a bone, the effect sits there and moves along.']],
  ['fx',['Mit der Maus bewegen','Move with the mouse'],['Verschieben, drehen und skalieren direkt in der Vorschau.','Move, rotate and scale right in the preview.']],
  ['fx',['Geschosse','Projectiles'],['Pfeile und Skill-Geschosse fliegen auf ein Ziel vor dem Char.','Arrows and skill projectiles fly at a target ahead of the char.']],
  ['ani',['Animationen abspielen','Play animations'],['Jede Bewegung aus dem Client, mit Schleife und Tempo.','Every motion in the client, with loop and speed.']],
  ['ani',['Zeitleiste','Timeline'],['Effekte, Ton, Geschosse und Hits als Blöcke verschieben.','Move effects, sound, projectiles and hits as blocks.']],
  ['ani',['Einzelbilder','Single frames'],['Mit Komma und Punkt Bild für Bild vor und zurück.','Comma and period step one frame back or forward.']],
  ['ani',['Aussehen','Appearance'],['Rüstung, Haare, Waffe, Haltung und Glanz neben der Vorschau.','Armour, hair, weapon, stance and gloss next to the preview.']],
  ['ani',['Knochen','Bones'],['Skelett einblenden und im Baum auswählen.','Show the skeleton and select in the tree.']],
  ['ani',['Ton','Sound'],['Die Töne der Bewegung laufen in der Vorschau mit.','The sounds of a motion play in the preview.']],
  ['shi',['Shinings ansehen','View shinings'],['Waffe, Rüstung und Spezial einzeln oder zusammen am Char.','Weapon, armour and special, alone or together on the char.']],
  ['shi',['Neu aus Auswahl','New from selection'],['Ein vorhandenes Shining kopieren und umbauen, mit eigenen Dateien.','Copy an existing shining and rebuild it with its own files.']],
  ['shi',['Liste schreiben','Write the list'],['Nummer und Pfade kommen automatisch in die shiningdata.py.','Number and paths go into shiningdata.py automatically.']],
  ['safe',['Undo für alles','Undo for everything'],['Strg+Z gilt für jeden Schritt, auch für die der KI.','Ctrl+Z covers every step, including those of the AI.']],
  ['safe',['Arbeitsordner','Work folder'],['Gespeichert wird in deinem Ordner. Deine Client-Dateien bleiben, wie sie sind.','Files are saved to your own folder. Your client files stay as they are.']],
  ['safe',['In Test Client übernehmen','Copy to test client'],['Kopiert deine Änderungen nach Rückfrage und legt vorher eine Sicherung an. Archive fasst FoxStudio nicht an.','Copies your changes after asking and makes a backup first. FoxStudio never touches archives.']],
  ['safe',['Sicherung jede Minute','Backup every minute'],['Nach einem Absturz fragt FoxStudio, ob du weitermachen willst, wo du warst.','After a crash FoxStudio asks whether to pick up where you were.']],
  ['safe',['Deutsch und Englisch','German and English'],['Umschalten ohne Neustart.','Switch without a restart.']],
  ['ki',['MCP-Server','MCP server'],['40 Werkzeuge für Claude und andere KI-Programme mit MCP.','40 tools for Claude and other AI programs that speak MCP.']],
  ['ki',['Bilder rendern','Render images'],['Die KI kann sich Chars und Maps als Bild ansehen und nachbessern.','The AI can look at chars and maps as images and improve its work.']],
  ['ki',['Ohne Fenster','Without a window'],['Läuft auch im Hintergrund, zum Beispiel zum Prüfen vieler Dateien.','Runs in the background too, for example to check many files.']],
  ['ki',['Nur lokal','Local only'],['Der Zugriff läuft über deinen eigenen Rechner. Überschreiben braucht eine Bestätigung.','Access stays on your own computer. Overwriting needs a confirmation.']]
];

const MS=[['Oberfläche','Interface'],['Chars','Chars'],['Animation','Animation'],['Effekte','Effects'],['Shinings','Shinings'],['MCP-Server','MCP server'],['Maps ansehen','View maps'],['Gelände','Terrain'],['Objekte','Objects'],['Attribute','Attributes'],['Neue Map','New map'],['Mobs, KI','Mobs, AI']];
const ZERO=[
  [0,['Leeren Effekt anlegen','Create an empty effect'],['Datei > Neuer Effekt, Name rein, fertig. Er hängt am Körper des Chars.','File > New effect, type a name, done. It hangs on the body of the char.']],
  [7.5,['Siegel auf den Boden legen','Put the seal on the ground'],['Textur eintragen, flach hinlegen, groß ziehen und langsam drehen lassen.','Enter the texture, lay it flat, make it big and let it turn slowly.']],
  [24.2,['Flammen im Kreis','Flames in a circle'],['Neue Partikel, die nur am Rand starten. Eine Kurve blendet sie weich ein und aus.','New particles that only start at the edge. A curve fades them in and out.']],
  [46.9,['Zweite Flamme dazu','Add a second flame'],['Duplizieren, andere Textur, etwas langsamer. Schon wirkt das Feuer dichter.','Duplicate, another texture, a bit slower. The fire looks thicker right away.']],
  [54.4,['Funken','Sparks'],['Noch mal duplizieren, winzig klein machen und nach oben schicken.','Duplicate again, make them tiny and send them up.']],
  [65.7,['Als Shining eintragen','Add it as a shining'],['Ein Klick auf „Neu aus offenem Effekt“, dann speichern. Die Nummer sucht FoxStudio.','One click on “Neu aus offenem Effekt” (new from open effect), then save. FoxStudio finds the number.']],
  [68.5,['Einmal rundherum','Once around'],['Jetzt in normalem Tempo.','Now at normal speed.']]
];
const DONE=[
  ['Maps von der leeren Fläche bis zum fertigen Dorf bauen, mit Mobs, Wasser und Licht','Build maps from an empty field to a finished village, with mobs, water and light'],
  ['Skills und Bewegungen Bild für Bild bearbeiten','Edit skills and motions frame by frame'],
  ['Effekte und Shinings bauen, auch ganz ohne Vorlage','Build effects and shinings, even without a template'],
  ['Jeden Schritt zurücknehmen und nach einem Absturz weitermachen','Undo every step and carry on after a crash'],
  ['Eine KI mitbauen lassen, wenn du das willst','Let an AI help you build, if you want that']
];
const OPEN=[
  ['Kollision an Gebäuden bearbeiten (.mdatr)','Edit collision on buildings (.mdatr)'],
  ['Gildengebiete auf der Map einzeichnen','Draw guild areas on the map'],
  ['Portale direkt auf der Map anzeigen','Show portals right on the map'],
  ['Was ihr euch im Discord wünscht und was gut reinpasst','What you ask for on Discord, if it fits']
];
const FAQ=[
  [['Kann ich FoxStudio herunterladen?','Can I download FoxStudio?'],['Nein. FoxStudio ist Shays eigenes Tool und steht nicht zum Verkauf. Auf dieser Seite und im Discord kannst du zuschauen, wie es wächst.','No. FoxStudio is Shay\'s own tool and is not for sale. On this page and on Discord you can watch it grow.']],
  [['Ist das wirklich alles in FoxStudio aufgenommen?','Was all of this really recorded in FoxStudio?'],['Ja. Die Videos sind Mitschnitte aus dem laufenden Programm, der Mauszeiger ist nachgezeichnet. Die Bilder von Chars, Shinings und dem Dorf hat FoxStudio selbst gerendert.','Yes. The videos are recordings of the running program with the mouse pointer drawn in. The images of chars, shinings and the village were rendered by FoxStudio itself.']],
  [['Was ist anders als beim World Editor?','What is different from the World Editor?'],['Neu sind zum Beispiel Erosion, das Wege-Werkzeug, Mobs als Modelle, die Prüfung mit Reparatur, die Tageszeit, Kopieren zwischen Maps, die Sicherung nach einem Absturz und Undo für jeden Schritt. Effekte, Skills und Shinings sind im selben Programm.','New are for example erosion, the path tool, mobs as models, the map check with repairs, time of day, copying between maps, recovery after a crash and undo for every step. Effects, skills and shinings live in the same program.']],
  [['Muss ich dafür mit KI arbeiten?','Do I have to use AI?'],['Nein. Alles geht mit Maus und Tastatur. Der MCP-Server ist ein Zusatz für Leute, die sich Arbeit abnehmen lassen wollen.','No. Everything works with mouse and keyboard. The MCP server is an extra for people who want to hand off some work.']],
  [['Kann ich mir etwas wünschen?','Can I request something?'],['Gern, am besten im Discord. Schreib dazu, was dich am World Editor am meisten nervt, das hilft am meisten.','Sure, Discord is the best place. Tell us what bothers you most about the World Editor, that helps the most.']]
];
