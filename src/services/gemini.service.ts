
import { Injectable, inject } from '@angular/core';
import { GoogleGenAI, Chat } from '@google/genai';

// IMPORTANT: The JSON provided in the prompt was malformed.
// It has been corrected here by removing invalid characters and structure.
const PROOFS_JSON = `{
  "document_title": "200 Proofs Earth is Not a Spinning Ball",
  "author": "Eric Dubay",
  "claims": [
    {
      "id": 1,
      "claim_summary_hr": "Horizont je uvijek savršeno ravan u punom krugu, bez obzira na nadmorsku visinu promatrača.",
      "claim_full_text_en": "The horizon always appears perfectly flat 360 degrees around the observer regardless of altitude. [cite: 3] All amateur balloon, rocket, plane and drone footage show a completely flat horizon over 20+ miles high. [cite: 4] Only NASA and other government \\"space agencies\\" show curvature in their fake CGI photos/videos. [cite: 5]",
      "sources": [3, 4, 5]
    },
    {
      "id": 2,
      "claim_summary_hr": "Horizont se uvijek podiže na razinu očiju promatrača kako se visina povećava, što je nemoguće na globusu.",
      "claim_full_text_en": "The horizon always rises to the eye level of the observer as altitude is gained, so you never have to look down to see it. [cite: 17] If Earth were in fact a globe, no matter how large, as you ascended the horizon would stay fixed and the observer / camera would have to tilt looking down further and further to see it. [cite: 18] Over 20 Miles High, Horizon Still 100% Flat [cite: 19] adogcam [cite: 20]",
      "sources": [17, 18, 19, 20]
    },
    {
      "id": 3,
      "claim_summary_hr": "Voda je prirodno nivelirajuća, što je nekonzistentno s globusom koji se vrti.",
      "claim_full_text_en": "The natural physics of water is to find and maintain its level. [cite: 25] If Earth were a giant sphere tilted, wobbling and hurdling through infinite space then truly flat, consistently level surfaces would not exist here. [cite: 26] But since Earth is in fact an extended flat plane, this fundamental physical property of fluids finding and remaining level is consistent with experience and common sense. [cite: 27]",
      "sources": [25, 26, 27]
    },
    {
      "id": 4,
      "claim_summary_hr": "Rijeke teku prema moru, dok bi na rotirajućoj kugli neke morale teći uzbrdo (npr. Mississippi bi morala narasti 11 milja).",
      "claim_full_text_en": "Rivers run down to sea-level finding the easiest course, North, South, East, West and all other intermediary directions over the Earth at the same time. [cite: 6] If Earth were truly a spinning ball then many of these rivers would be impossibly flowing uphill, for example the Mississippi in its 3000 miles would have to ascend 11 miles before reaching the Gulf of Mexico. [cite: 7]",
      "sources": [6, 7]
    },
    {
      "id": 5,
      "claim_summary_hr": "Rijeke poput Nila i Konga imaju ekstremno mali pad na velikim udaljenostima, što bi zahtijevalo uzlazno i silazno kretanje na kugli.",
      "claim_full_text_en": "One portion of the Nile River flows for a thousand miles with a fall of only one foot. [cite: 8] Parts of the West African Congo, according to the supposed inclination and movement of the ball-Earth, would be sometimes running uphill and sometimes down. [cite: 9] This would also be the case for the Parana, Paraguay and other long rivers. [cite: 10] T [cite: 11] 1. [cite: 12] 2. [cite: 13] 3. N [cite: 14] 32 in [cite: 15] 72 [cite: 16]",
      "sources": [8, 9, 10, 11, 12, 13, 14, 15, 16]
    },
    {
      "id": 6,
      "claim_summary_hr": "Stajaća voda bi se trebala spuštati za 8 inča po milji na kvadratu udaljenosti, ali eksperimenti to demantiraju.",
      "claim_full_text_en": "If Earth were a ball 25,000 miles in circumference as NASA and modern astronomy claim, spherical trigonometry dictates the surface of all standing water must curve downward an easily measurable 8 inches per mile multiplied by the square of the distance. [cite: 21] This means along a 6 mile channel of standing water, the Earth would dip 6 feet on either end from the central peak. [cite: 22] Every time such experiments have been conducted, however, standing water has proven to be perfectly level. [cite: 23] Mount Everest [cite: 24]",
      "sources": [21, 22, 23, 24]
    },
    {
      "id": 7,
      "claim_summary_hr": "Geodeti, inženjeri i arhitekti ne uključuju zakrivljenost Zemlje u svoje projekte, poput kanala i željeznica, koje grade horizontalno.",
      "claim_full_text_en": "Surveyors, engineers and architects are never required to factor the supposed curvature of the Earth into their projects. [cite: 28] Canals, railways, bridges and tunnels for example are always cut and laid horizontally, often over hundreds of miles without any allowance for curvature. [cite: 29]",
      "sources": [28, 29]
    },
    {
      "id": 8,
      "claim_summary_hr": "Sueski kanal (100 milja dug) izgrađen je bez uzimanja u obzir zakrivljenosti, s vodenom površinom koja je savršeno ravna.",
      "claim_full_text_en": "The Suez Canal connecting the Mediterranean with the Red Sea is 100 miles long without any locks making the water an uninterrupted continuation of the two seas. [cite: 30] When constructed, the Earth's supposed curvature was not taken into account, it was dug along a horizontal datum line 26 feet below sea-level, passing through several lakes from one sea to the other, with the datum line and water's surface running perfectly parallel over the 100 miles. [cite: 31]",
      "sources": [30, 31]
    },
    {
      "id": 9,
      "claim_summary_hr": "Inženjer W. Winckler tvrdi da inženjeri ne uzimaju u obzir 'apsurdnu' zakrivljenost od 600 stopa na 30 milja.",
      "claim_full_text_en": "Engineer, W. Winckler was published in the Earth Review regarding the Earth's supposed curvature, stating, \\"As an engineer of many years standing, I saw that this absurd allowance is only permitted in school books. No engineer would dream of allowing anything of the kind. I have projected many miles of railways and many more of canals and the allowance has not even been thought of, much less allowed for. This allowance for curvature means this that it is 8\\" for the first mile of a canal, and increasing at the ratio by the square of the distance in miles; [cite: 32] thus a small navigable canal for boats, say 30 miles long, will have, by the above rule an allowance for curvature of 600 feet. [cite: 33] Think of that and then please credit engineers as not being quite such fools. Nothing of the sort is allowed. [cite: 34] We no more think of allowing 600 feet for a line of 30 miles of railway or canal, than of wasting our time trying to square the circle\\" [cite: 35]",
      "sources": [32, 33, 34, 35]
    },
    {
      "id": 10,
      "claim_summary_hr": "Željeznička pruga London-Liverpool (180 milja) s najvišom točkom u Birminghamu (240 stopa iznad mora) bila bi na globusu iznad milje viša u centru.",
      "claim_full_text_en": "The London and Northwestern Railway forms a straight line 180 miles long between London and Liverpool. [cite: 42] The railroad's highest point, midway at Birmingham station, is only 240 feet above sea-level. [cite: 43] If the world were actually a globe, however, curving 8 inches per mile squared, the 180 mile stretch of rail would form an arc with the center point at Birmingham raising over a mile, a full 5,400 feet above London and Liverpool. [cite: 44]",
      "sources": [42, 43, 44]
    },
    {
      "id": 11,
      "claim_summary_hr": "Inženjer kaže da lokomotive ne bi mogle raditi na nagibu od 8 inča po milji, jer su dizajnirane za 'prave razine' ili 'ravne' površine.",
      "claim_full_text_en": "A surveyor and engineer of thirty years published in the Birmingham Weekly Mercury stated, \\"I am thoroughly acquainted with the theory and practice of civil engineering. However bigoted some of our professors may be in the theory of surveying according to the prescribed rules, yet it is well known amongst us that such theoretical measurements are INCAPABLE OF ANY PRACTICAL ILLUSTRATION. All our locomotives are designed to run on what may be regarded as TRUE LEVELS or FLATS. There are, of course, partial inclines or gradients here and there, but they are always accurately defined and must be carefully [cite: 36] traversed. But anything approaching to eight inches in the mile, increasing as the square of the distance, COULD NOT BE WORKED BY ANY ENGINE THAT WAS EVER YET CONSTRUCTED. Taking one station with another all over England and Scotland, it may be stated that all the platforms are ON THE SAME RELATIVE LEVEL. The distance between Eastern and Western coasts of England may be set down as 300 miles. [cite: 37] If the prescribed curvature was indeed as represented, the central stations at Rugby or Warwick ought to be close upon three miles higher than a chord drawn from the two extremities. [cite: 38] If such was the case there is not a driver or stoker within the Kingdom that would be found to take charge of the train. [cite: 39] We can only laugh at those of your readers who seriously give us credit for such venturesome exploits, as running trains round spherical curves. [cite: 40] Horizontal curves on levels are dangerous enough, vertical curves would be a thousand times worse, and with our rolling stock constructed as at present physically impossible.\\" [cite: 41]",
      "sources": [36, 37, 38, 39, 40, 41]
    },
    {
      "id": 12,
      "claim_summary_hr": "Manchester Ship Canal Company potvrđuje da se u projektiranju javnih radova ne prave nikakve korekcije za zakrivljenost Zemlje.",
      "claim_full_text_en": "The Manchester Ship Canal Company published in the Earth Review stated, \\"It is customary in Railway and Canal constructions for all levels to be referred to a datum which is nominally horizontal and is so shown on all sections. It is not the practice in laying out Public Works to make allowances for the curvature of the earth [cite: 45]",
      "sources": [45]
    },
    {
      "id": 13,
      "claim_summary_hr": "Eksperiment s lampom između Španjolske i otoka Iviza (100 milja) pokazao je da svjetlost nije bila 6600 stopa ispod linije vida, kako bi bilo na kugli.",
      "claim_full_text_en": "In a 19th century French experiment by M. M. Biot and Arago a powerful lamp with good reflectors was placed on the summit of Desierto las Palmas in Spain and able to be seen all the way from Camprey on the Island of Iviza. [cite: 46] Since the elevation of the two points were identical and the distance between covered nearly 100 miles, if Earth were a [cite: 48] ball 25,000 miles in circumference, the light should have been more than 6600 feet, a mile and a quarter, below the line of sight! [cite: 48]",
      "sources": [46, 48]
    },
    {
      "id": 14,
      "claim_summary_hr": "Eksperiment s reflektorima na St. George's Channelu (108 milja) pokazao je da svjetlost nije bila skrivena ispod 1.5 milje zakrivljenosti.",
      "claim_full_text_en": "The Lieutenant-Colonel Portlock experiment used oxy- hydrogen Drummond's lights and heliostats to reflect the sun's rays across stations set up across 108 miles of St. George's Channel. [cite: 49] If the Earth were actually a ball 25,000 miles in circumference, Portlock's light should have remained hidden under a mile and a half of curvature. [cite: 50]",
      "sources": [49, 50]
    },
    {
      "id": 15,
      "claim_summary_hr": "Piloti bi morali stalno spuštati nos aviona kako bi ostali u zraku na zakrivljenoj Zemlji, spuštajući se 2777 stopa svake minute, što ne čine.",
      "claim_full_text_en": "If the Earth were truly a sphere 25,000 miles in circumference, airplane pilots would have to constantly correct their altitudes downwards so as to not fly straight off into \\"outer space;\\" [cite: 60] a pilot wishing to simply maintain their altitude at a typical cruising speed of 500 mph, would have to constantly dip their nose downwards and descend 2,777 feet (over half a mile) every minute! [cite: 61] Otherwise, without compensation, in one hour's time the pilot would find themselves 31.5 miles higher than expected. [cite: 62] If we were living on a Giant Ball [cite: 63]",
      "sources": [60, 61, 62, 63]
    },
    {
      "id": 16,
      "claim_summary_hr": "\\"Airyjev neuspjeh\\" (eksperiment teleskopa punjenog vodom) dokazao je da se zvijezde kreću u odnosu na stacionarnu Zemlju, podržavajući geocentrični model.",
      "claim_full_text_en": "The experiment known as \\"Airy's Failure\\" proved that the stars move relative to a stationary Earth and not the other way around. [cite: 64] By first filling a telescope with water to slow down the speed of light inside, then calculating the tilt necessary to get the starlight directly down the tube, Airy failed to prove the heliocentric theory since the starlight was already coming in the correct angle with no change necessary, and instead proved the geocentric model correct. [cite: 65]",
      "sources": [64, 65]
    },
    {
      "id": 17,
      "claim_summary_hr": "\\"Olberov paradoks\\" (da bi noćno nebo bilo puno svjetlosti da postoje milijarde zvijezda) i Airyjev eksperiment opovrgavaju model kugle koja se vrti.",
      "claim_full_text_en": "\\"Olber's Paradox\\" states that if there were billions of stars which are suns the night sky would be filled completely with light. [cite: 66] As Edgar Allen Poe said, \\"Were the succession of stars endless, then the background of the sky would present us a uniform luminosity, since there could exist absolutely no point, in all that background, at which would not exist a star.\\" [cite: 67] In fact Olber's \\"Paradox\\" is no more a paradox than George Airy's experiment was a \\"failure.\\" [cite: 68] Both are actually excellent refutations of the heliocentric spinning ball model. [cite: 69] Olber (1784-1840) [cite: 70] Infinite or Finite Universe? [cite: 70] # of stars R2 [cite: 71] $\\triangle V=4\\pi R^{2}\\Delta R$ [cite: 71] AR [cite: 72] R2 [cite: 72] 4X as many stars [cite: 73] AR [cite: 74] 9X as many [cite: 75] stars [cite: 76]",
      "sources": [66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76]
    },
    {
      "id": 18,
      "claim_summary_hr": "Michelson-Morleyjev i Sagnacov eksperiment nisu uspjeli izmjeriti promjenu brzine svjetlosti uslijed gibanja Zemlje, dokazujući stacionarni geocentrični model.",
      "claim_full_text_en": "The Michelson-Morley and Sagnac experiments attempted to measure the change in speed of light due to Earth's assumed motion through space. [cite: 77] After measuring in every possible different direction in various locations they failed to detect any significant change whatsoever, again proving the stationary geocentric model. [cite: 78] Sagnac's Experiment [cite: 79] In 1913, Sagnac carried out a simple experiment of passing light in opposite directions around a table and recombining them. [cite: 80] This produced interference fringes. He then rotated the whole table at 2 revolutions per second and found that the fringes changed. [cite: 81] This result has very significant implications in science. [cite: 82] Beam splitti [cite: 83] and inconténer [cite: 83] Light sent is [cite: 83] recti [cite: 84] Light source [cite: 85] Whale apparatus rotas [cite: 86] 2 revs/sec [cite: 86] Pig. Sagnac's experiment [cite: 87] Mirror [cite: 88] Photographiz [cite: 89] plate [cite: 89] racorde [cite: 89] Tinges [cite: 90]",
      "sources": [77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90]
    },
    {
      "id": 19,
      "claim_summary_hr": "Tycho Brahe je tvrdio da bi rotacija Zemlje oko Sunca prouzročila paralaksu zvijezda, koja nikad nije izmjerena unatoč navodnom putu od 190,000,000 milja.",
      "claim_full_text_en": "Tycho Brahe famously argued against the heliocentric theory in his time, positing that if the Earth revolved around [cite: 92] the Sun, the change in relative position of the stars after 6 months orbital motion could not fail to be seen. [cite: 92] He argued that the stars should seem to separate as we approach and come together as we recede. [cite: 93] In actual fact, however, after 190,000,000 miles of supposed orbit around the Sun, not a single inch of parallax can be detected in the stars, proving we have not moved at all. [cite: 94]",
      "sources": [92, 93, 94]
    },
    {
      "id": 20,
      "claim_summary_hr": "Topovske kugle ispaljene okomito trebale bi pasti daleko na zapad da se Zemlja okreće 1000 mph prema istoku, ali padaju samo 2 stope od topa.",
      "claim_full_text_en": "If Earth were truly constantly spinning Eastwards at over 1000mph, vertically-fired cannonballs and other projectiles should fall significantly due west. [cite: 98] In actual fact, however, whenever this has been tested, vertically-fired cannonballs shoot upwards an average of 14 seconds ascending, 14 seconds descending, and fall back to the ground no more than 2 feet away from the cannon, often directly back into the muzzle. [cite: 99] B [cite: 100] D [cite: 101] C [cite: 102]",
      "sources": [98, 99, 100, 101, 102]
    },
    {
      "id": 21,
      "claim_summary_hr": "Helikopteri i baloni bi mogli jednostavno lebdjeti i čekati da njihova odredišta dođu do njih zbog rotacije Zemlje.",
      "claim_full_text_en": "If the Earth were truly constantly spinning Eastwards at over 1000mph, helicopters and hot-air balloons should be able to simply hover over the surface of the Earth and wait for their destinations to come to them! [cite: 103] It would be spinning around a centre point, therefore the air closer to the ground will always move slower than the air higher up. [cite: 104]",
      "sources": [103, 104]
    },
    {
      "id": 22,
      "claim_summary_hr": "Felix Baumgartner (Red Bull skok) bi morao sletjeti 2500 milja zapadno u Tihi ocean, a ne samo nekoliko desetaka milja istočno od mjesta polijetanja, da se Zemlja vrti.",
      "claim_full_text_en": "If Earth were truly constantly spinning Eastwards at over 1000mph, during the Red Bull stratosphere dive, Felix Baumgartner, spending 3 hours ascending over New Mexico, should have landed 2500 miles West into the Pacific Ocean but instead landed a few dozen miles East of the take-off point. [cite: 95]",
      "sources": [95]
    },
    {
      "id": 23,
      "claim_summary_hr": "Teorije o 'gravitaciji' koja magično vuče nižu atmosferu u sinkronizaciji s rotacijom opovrgavaju kiša, ptice, avioni i projektili.",
      "claim_full_text_en": "Ball-believers often claim \\"gravity\\" magically and inexplicably drags the entire lower-atmosphere of the Earth in perfect synchronization up to some undetermined height where this progressively faster spinning atmosphere gives way to the non-spinning, non-gravitized, non-atmosphere of infinite vacuum space. [cite: 96] Such non-sensical theories are debunked, however, by rain, fireworks, birds, bugs, clouds, smoke, planes and projectiles all of which would behave very differently if both the ball-Earth and its atmosphere were constantly spinning Eastwards at 1000mph. [cite: 97]",
      "sources": [96, 97]
    },
    {
      "id": 24,
      "claim_summary_hr": "Topovske kugle ispaljene prema istoku trebale bi putovati značajno dalje od onih ispaljenih prema zapadu, ali udaljenost je uvijek ista.",
      "claim_full_text_en": "If Earth and its atmosphere were constantly spinning eastwards over 1000mph then North/South facing cannons should establish a control while East-firing cannonballs should fall significantly farther than all others while West- firing cannonballs should fall significantly closer. [cite: 105] In actual fact, however, regardless of which direction cannons are fired, the distance covered is always the same. [cite: 106]",
      "sources": [105, 106]
    },
    {
      "id": 25,
      "claim_summary_hr": "Komercijalni avioni ne bi mogli dostići istočna odredišta (jer Zemlja vrti brže), a zapadna bi dostići trostruko brže, što nije slučaj.",
      "claim_full_text_en": "If Earth and its atmosphere were constantly spinning eastwards over 1000mph, then the average commercial airliner traveling 500mph should never be able to reach its Eastward destinations before they come speeding up from behind! [cite: 107] Likewise Westward destinations should be arrived at thrice the speed, but this is not the case. [cite: 108]",
      "sources": [107, 108]
    },
    {
      "id": 26,
      "claim_summary_hr": "Gabriele Henriet tvrdi da bi avion koji leti 500 mph prema istoku ostao sve udaljeniji od odredišta na Zemlji koja se vrti 1000 mph.",
      "claim_full_text_en": "Quoting \\"Heaven and Earth\\" by Gabrielle Henriet, \\"If flying had been invented at the time of Copernicus, there is no doubt that he would have soon realized that his contention regarding the rotation of the earth was wrong, on account of the relation existing between the speed of an aircraft and that of the earth's rotation. If the earth rotates, as it is said, at 1,000 miles an hour, and a plane flies in the same direction at only 500 miles, it is obvious that its place of destination will be farther removed every minute. On the other hand, [cite: 110] if flying took place in the direction opposite to that of the rotation, a distance of 1,500 miles would be covered in one hour, instead of 500, since the speed of the rotation is to be added to that of the plane. It could also be pointed out that such a flying speed of 1,000 miles an hour, which is supposed to be that of the earth's rotation, has [cite: 111] recently been achieved, so that an aircraft flying at this rate in the same direction as that of the rotation could not cover any ground at all. [cite: 112] It would remain suspended in mid-air over the spot from which it took off, since both speeds are equal.\\" [cite: 112]",
      "sources": [109, 110, 111, 112]
    },
    {
      "id": 27,
      "claim_summary_hr": "Slijetanje aviona na piste koje se kreću u svim smjerovima bilo bi nemoguće na Zemlji koja se vrti 1000 mph.",
      "claim_full_text_en": "If Earth and its atmosphere were constantly spinning Eastwards over 1000mph, landing airplanes on such fast- moving runways which face all manner of directions North, South, East, West and otherwise would be practically impossible, yet in reality such fictional concerns are completely negligible. [cite: 113] The airplanes orientation and motion is along its landing path and the runway is moving at a different angle and different speed. [cite: 117]",
      "sources": [113, 117]
    },
    {
      "id": 28,
      "claim_summary_hr": "Obrasci oblaka, vjetra i vremena ne bi mogli biti tako slučajni i nepredvidljivi na Zemlji koja se vrti 1000 mph.",
      "claim_full_text_en": "If the Earth and its atmosphere were constantly spinning Eastwards over 1000mph, then clouds, wind and weather patterns could not casually and unpredictably go every which way, with clouds often travelling in opposing directions at varying altitudes simultaneously. [cite: 118]",
      "sources": [118]
    },
    {
      "id": 29,
      "claim_summary_hr": "Nitko u povijesti nikada nije vidio, čuo, osjetio ili izmjerio navodno kretanje prema istoku od 1000 mph.",
      "claim_full_text_en": "If the Earth and its atmosphere were constantly spinning Eastwards over 1000mph, this should somewhere somehow be seen, heard, felt or measured by someone, yet no one in history has ever experienced this alleged Eastward motion; [cite: 119] meanwhile, however, we can hear, feel and experimentally measure even the slightest Westward breeze. [cite: 120]",
      "sources": [119, 120]
    },
    {
      "id": 30,
      "claim_summary_hr": "Sir James Clarke Ross primijetio je da se gornji sloj oblaka kreće u suprotnom smjeru od vjetra, što je kompatibilno samo s činjenicom da Zemlja miruje.",
      "claim_full_text_en": "In his book \\"South Sea Voyages,\\" Arctic and Antarctic explorer Sir James Clarke Ross, described his experience on the night of November 27th, 1839 and his conclusion that the Earth must be motionless: \\"The sky being very clear it enabled us to observe the higher stratum of clouds to be moving in an exactly opposite direction to that of the wind-- a circumstance which is frequently recorded in our meteorological journal both in the north-east and south-east trades, and has also often been observed by former [cite: 122] voyagers. Captain Basil Hall witnessed it from the summit of the Peak of Teneriffe; [cite: 114] and Count Strzelechi, on ascending the volcanic mountain of Kiranea, in Owhyhee, reached at 4000 feet an elevation above that of the trade wind, and experienced the influence of an opposite current of air of a different hygrometric and thermometric condition Count Strzelechi further informed me of the following seemingly anomalous circumstance--that at the height of 6000 feet he found the current of air blowing at right angles to both the lower strata, also of a different hygrometric and thermometric condition, but warmer than the inter-stratum. [cite: 115] Such a state of the atmosphere is compatible only with the fact which other evidence has demonstrated, that the earth is at rest.\\" [cite: 116]",
      "sources": [121, 122, 114, 115, 116]
    },
    {
      "id": 31,
      "claim_summary_hr": "Thomas Winships kaže da bi rotirajuća Zemlja od 8000 milja uzrokovala takav 'strašan nalet vjetra' da se stanovnici ne bi mogli održati na njoj.",
      "claim_full_text_en": "Quoting \\"Zetetic Cosmogeny\\" Thomas Winships states: \\"Let 'imagination' picture to the mind what force air would have which was set in motion by a spherical body of 8,000 miles in diameter, which in one hour was spinning round 1,000 mph, rushing through space at 65,000 mph and gyrating across the heavens? Then let 'conjecture' endeavor to discover whether the inhabitants on such a globe could keep their hair on? If the earth-globe rotates on its axis at the terrific rate of 1,000 miles an hour, such an immense mass would of necessity cause a tremendous rush of wind in [cite: 123] the space it occupied. The wind would go all one way, and anything like clouds which got 'within the sphere of influence of the rotating sphere, would have to go the same way. The fact that the earth is at rest is proved by kite flying.\\" [cite: 123]",
      "sources": [121, 122, 123]
    },
    {
      "id": 32,
      "claim_summary_hr": "Ako je 'gravitacija' dovoljno jaka da drži oceane, zgrade i atmosferu zalijepljene, ne može istovremeno biti preslaba da dopusti pticama i avionima slobodno kretanje.",
      "claim_full_text_en": "If \\"gravity\\" is credited with being a force strong enough to hold the world's oceans, buildings, people and [cite: 125] atmosphere stuck to the surface of a rapidly spinning ball, then it is impossible for \\"gravity\\" to also simultaneously be weak enough to allow little birds, bugs, and planes to take- off and travel freely unabated in any direction. [cite: 125]",
      "sources": [124, 125]
    },
    {
      "id": 33,
      "claim_summary_hr": "Ako je 'gravitacija' dovoljno jaka da zakrivi masivni ocean oko Zemlje, bilo bi nemoguće da ribe i druga stvorenja plivaju kroz tako snažno držanu vodu.",
      "claim_full_text_en": "If \\"gravity\\" is credited with being a force strong enough to curve the massive expanse of oceans around a globular Earth, it would be impossible for fish and other creatures to swim through such forcefully held water. [cite: 126]",
      "sources": [126]
    },
    {
      "id": 34,
      "claim_summary_hr": "Pomorski kapetani ne uzimaju u obzir zakrivljenost Zemlje u navigaciji; koriste ravnu (ne sfernu) trigonometriju.",
      "claim_full_text_en": "Ship captains in navigating great distances at sea never need to factor the supposed curvature of the Earth into their calculations. [cite: 127] Both Plane Sailing and Great Circle Sailing, the most popular navigation methods, use plane, not spherical trigonometry, making all mathematical [cite: 129] calculations on the assumption that the Earth is perfectly flat. [cite: 129] If the Earth were in fact a sphere, such an errant assumption would lead to constant glaring inaccuracies. [cite: 130] Plane Sailing has worked perfectly fine in both theory and practice for thousands of years, however, and plane trigonometry has time and again proven more accurate than spherical trigonometry in determining distances across the oceans. [cite: 131] 59°51987 [cite: 132] 10°37.569 [cite: 132] NONE [cite: 133] 224.6 [cite: 134] 00000000) [cite: 135] VI [cite: 136]",
      "sources": [127, 128, 129, 130, 131, 132, 133, 134, 135, 136]
    },
    {
      "id": 35,
      "claim_summary_hr": "Navigatori u južnoj hemisferi često se nađu daleko od kursa, jer su linije širine u stvarnosti sve veće (što dokazuje ravnu Zemlju), a ne manje, kako bi trebale biti na kugli.",
      "claim_full_text_en": "If the Earth were truly a globe, then every line of latitude south of the equator would have to measure a gradually smaller and smaller circumference the farther South travelled. [cite: 137] If, however, the Earth is an extended plane, then every line of latitude south of the equator should measure a gradually larger and larger circumference the farther South travelled. [cite: 138] The fact that many captains navigating south of the equator assuming the globular theory have found themselves drastically out of reckoning, moreso the farther South travelled, testifies to the fact that the Earth is not a ball. [cite: 139]",
      "sources": [137, 138, 139]
    },
    {
      "id": 36,
      "claim_summary_hr": "Kapetan James Clark Ross je primijetio da su stalno bili izvan proračuna za 12-29 milja dnevno tijekom putovanja oko Antarktika.",
      "claim_full_text_en": "During Captain James Clark Ross's voyages around the Antarctic circumference, he often wrote in his journal perplexed at how they routinely found themselves out of accordance with their charts, stating that they found themselves an average of 12-16 miles outside their reckoning every day, later on further south as much as 29 miles. [cite: 151]",
      "sources": [151]
    },
    {
      "id": 37,
      "claim_summary_hr": "Poručnik Charles Wilkes je također izvijestio da je bio istočno od svog proračuna, ponekad i preko 20 milja u manje od 18 sati, tijekom ekspedicije na Antarktik.",
      "claim_full_text_en": "Lieutenant Charles Wilkes commanded a United States Navy exploration expedition to the Antarctic from 1838 to 1842, and in his journals also mentioned being consistently east of his reckoning, sometimes over 20 miles in less than 18 hours. [cite: 142]",
      "sources": [142]
    },
    {
      "id": 38,
      "claim_summary_hr": "Reverend Thomas Milner citira slučajeve brodova koji su se nasukali jer su mislili da su istočno od Rta, a bili su još zapadno, što ukazuje na pogrešne karte.",
      "claim_full_text_en": "To quote Reverend Thomas Milner, \\"In the southern hemisphere, navigators to India have often fancied themselves east of the Cape when still west, and have been driven ashore on the African coast, which, according to their reckoning, lay behind them. This misfortune happened to a fine frigate, the Challenger, in 1845. How came Her Majesty's Ship 'Conqueror,' to be lost? How have so many other noble vessels, perfectly sound, perfectly manned, perfectly navigated, been wrecked in calm weather, not only in dark night, or in a fog, but in broad daylight and sunshine - in the former case upon [cite: 144] the coasts, in the latter, upon sunken rocks - from being 'out of reckoning?\\" [cite: 144] The simple answer is that Earth is not a ball. [cite: 145] THE FLAT EARTH MAP [cite: 146] REAL WORLD [cite: 146] MOUTH ICE [cite: 147] SEA [cite: 148] SEA [cite: 149] Dawn [cite: 150]",
      "sources": [143, 144, 145, 146, 147, 148, 149, 150]
    },
    {
      "id": 39,
      "claim_summary_hr": "Udaljenost između Sydneya i Nelsona izmjerena je kao 1550 milja, što rezultira opsegom od 25,182 milje na toj širini, što je veće nego što bi trebalo biti na kugli.",
      "claim_full_text_en": "Practical distance measurements taken from \\"The Australian Handbook, Almanack, Shippers' and Importers' Directory\\" state that the straight line distance between Sydney and Nelson is 1550 statute miles. [cite: 152] Their given difference in longitude is 22 degrees 2'14\\". Therefore if 22 degrees 2'14\\" out of 360 is 1550 miles, the entirety would measure 25,182 miles. [cite: 153] This is not only larger than the ball- Earth is said to be at the equator, but a whole 4262 miles greater than it would be at Sydney's southern latitude on a globe of said proportions. [cite: 154]",
      "sources": [152, 153, 154]
    },
    {
      "id": 40,
      "claim_summary_hr": "Izračuni udaljenosti u Južnoj Americi i Australiji daju opseg od 26,430 milja na toj širini, što je daleko šire nego što bi trebalo biti na globusu.",
      "claim_full_text_en": "From near Cape Horn, Chile to Port Philip in Melbourne, Australia the distance is 10,500 miles, or 143 degrees of longitude away. [cite: 155] Factoring in the remaining degrees to 360 makes for a total distance of 26,430 miles [cite: 157] around this particular latitude, which is over 1500 miles wider than Earth is supposed to be at the equator, and many more thousands of miles wider than it is supposed to be at such Southern latitudes. [cite: 157]",
      "sources": [155, 156, 157]
    },
    {
      "id": 41,
      "claim_summary_hr": "Slični izračuni u južnoj hemisferi daju opseg od 25,000 milja ili više, što je znatno više od predviđenih 19,757 milja na globusu.",
      "claim_full_text_en": "Similar calculations made from the Cape of Good Hope, South Africa to Melbourne, Australia at an average latitude of 35.5 degrees South, have given an approximate figure of over 25,000 miles, which is again equal to or greater than the Earth's supposed greatest circumference at the equator. [cite: 158] Calculations from Sydney, Australia to Wellington, New Zealand at an average of 37.5 degrees South have given an approximate circumference of 25,500 miles, greater still! [cite: 159] According to the ball-Earth theory, the circumference of the Earth at 37.5 degrees Southern latitude should be only 19,757 statute miles, almost six thousand miles less than such practical measurements. [cite: 160]",
      "sources": [158, 159, 160]
    },
    {
      "id": 42,
      "claim_summary_hr": "Antarktik se navodno kružio na 50,000-69,000 milja, što je nespojivo s globusom gdje bi opseg trebao biti 12,000 milja na toj širini.",
      "claim_full_text_en": "In the ball-Earth model Antarctica is an ice continent which covers the bottom of the ball from 78 degrees South latitude to 90 and is therefore not more than 12,000 miles in circumference. [cite: 190] Many early explorers including Captian Cook and James Clark Ross, however, in attempting Antarctic circumnavigation took 3 to 4 years and clocked 50-60,000 miles around. [cite: 191] The British ship Challenger also made an indirect but complete circumnavigation of Antarctica traversing 69,000 miles. [cite: 192] This is entirely inconsistent with the ball model. [cite: 193]",
      "sources": [190, 191, 192, 193]
    },
    {
      "id": 43,
      "claim_summary_hr": "Letovi u južnoj hemisferi (npr. Sydney-Santiago) bi trebali ići preko Antarktika, ali navodno ne postoje zbog hladnoće (što se koristi kao izgovor).",
      "claim_full_text_en": "If Earth was a ball there are several flights in the Southern hemisphere which would have their quickest, straightest path over the Antarctic continent such as [cite: 198] Santiago, Chile to Sydney, Australia. Instead of taking the shortest, quickest route in a straight line over Antarctica, all such flights detour all manner of directions away from Antarctica instead claiming the temperatures too cold for airplane travel! [cite: 161] Considering the fact that there are plenty of flights to/from/over Antarctica, and NASA claims to have technology keeping them in conditions far colder (and far hotter) than any experienced on Earth, such an excuse is clearly just an excuse, and these flights aren't made because they are impossible. [cite: 162] THESE FLIGHT ROUTES DO NOT EXIST!!! [cite: 163] American [cite: 164] 30 [cite: 165] Atlantic Ocean [cite: 166] Falkland Widdell [cite: 167] Islands [cite: 167] Sen [cite: 168] Southem [cite: 169] Ocean [cite: 170] Antarctica [cite: 171] Madagascar [cite: 172] Indian Ocean [cite: 173] 90W [cite: 174] 30 [cite: 175] Antarctic Circle 663 [cite: 176] 45 [cite: 177] 120 [cite: 178] 60 [cite: 179] Southern Ocean [cite: 180] Pacific Ocean [cite: 181] 150 [cite: 182] Tasmania [cite: 183] New Zealand [cite: 184] worldatlas [cite: 185] 100 [cite: 185] 09 [cite: 186] 45 [cite: 187] 30 [cite: 188] 120 [cite: 189]",
      "sources": [198, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189]
    },
    {
      "id": 44,
      "claim_summary_hr": "Letovi Sydney-Santiago zaustavljaju se u LAX-u, što nema smisla na globusu, ali čini skoro ravan put na karti ravne Zemlje.",
      "claim_full_text_en": "If Earth was a ball, and Antarctica was too cold to fly over, the only logical way to fly from Sydney to Santiago would be a straight shot over the Pacific staying in the Southern hemisphere the entire way. [cite: 194] Re-fueling could be done in New Zealand or other Southern hemisphere destinations along the way if absolutely necessary. [cite: 195] In actual fact, however, Santiago-Sydney flights go into the Northern hemisphere making stop-overs at LAX and other North American airports before continuing back down to the Southern hemisphere. [cite: 196] Such ridiculously wayward detours make no sense on the globe but make perfect sense and form nearly straight lines when shown on a flat Earth map. [cite: 197]",
      "sources": [194, 195, 196, 197]
    },
    {
      "id": 45,
      "claim_summary_hr": "Letovi Johannesburg-Perth zaustavljaju se u Dubaiju, Hong Kongu ili Maleziji, što nema smisla na globusu, ali čini smisao na ravnoj Zemlji.",
      "claim_full_text_en": "On a ball-Earth, Johannesburg, South Africa to Perth, Australia should be a straight shot over the Indian Ocean with convenient re-fueling possibilities on Mauritus or Madagascar. [cite: 199] In actual practice, however, most Johannesburg to Perth flights curiously stop over either in Dubai, Hong Kong or Malaysia all of which make no sense [cite: 201] on the ball, but are completely understandable when mapped [cite: 202] on a flat Earth. [cite: 202] Dubai [cite: 204] ? [cite: 205] Johannesburg [cite: 206] Perth [cite: 207] REFUELING [cite: 208] STOR [cite: 208] Dakal [cite: 208] Dubal [cite: 209] Parth [cite: 210]",
      "sources": [199, 200, 201, 202, 204, 205, 206, 207, 208, 209, 210]
    },
    {
      "id": 46,
      "claim_summary_hr": "Letovi Cape Town-Buenos Aires idu preko Londona, Turske ili Dubaija, što je nelogično na globusu, ali razumljivo na ravnoj Zemlji.",
      "claim_full_text_en": "On a ball-Earth Cape Town, South Africa to Buenos Aries, Argentina should be a straight shot over the Atlantic following the same line of latitude across, but instead every flight goes to connecting locations in the Northern hemisphere first, stopping over anywhere from London to Turkey to Dubai. [cite: 211] Once again these make absolutely no sense on the globe but are completely understandable options when mapped on a flat Earth. [cite: 212]",
      "sources": [211, 212]
    },
    {
      "id": 47,
      "claim_summary_hr": "Letovi Johannesburg-Sao Paolo staju u Londonu (50. stupanj sjeverne širine), što je smiješno na globusu, ali djeluje zbog ravne Zemlje.",
      "claim_full_text_en": "On a ball-Earth Johannesburg, South Africa to Sao Paolo, Brazil should be a quick straight shot along the 25th Southern latitude, but instead nearly every flight makes a re- fueling stop at the 50th degree North latitude in London first! [cite: 218] The only reason such a ridiculous stop-over works in reality is because the Earth is flat. [cite: 219] LONDON [cite: 220] SAO PAULO [cite: 221] JOHANNESBURG [cite: 222] the flat barth map. [cite: 223]",
      "sources": [218, 219, 220, 221, 222, 223]
    },
    {
      "id": 48,
      "claim_summary_hr": "Letovi Santiago-Johannesburg zaustavljaju se u Senegalu (blizu Tropika Raka), što je čudno na globusu, ali čini ravan put na ravnoj Zemlji.",
      "claim_full_text_en": "On a ball-Earth Santiago, Chile to Johannesburg, South Africa should be an easy flight all taking place below the Tropic of Capricorn in the Southern hemisphere, yet every listed flight makes a curious re-fueling stop in Senegal near the Tropic of Cancer in the North hemisphere first! [cite: 224] When mapped on a flat Earth the reason why is clear to see, [cite: 225] however, Senegal is actually directly in a straight-line path half-way between the two. [cite: 203]",
      "sources": [224, 225, 203]
    },
    {
      "id": 49,
      "claim_summary_hr": "Nemoguće je imati užareno ljeto u Africi i smrzavajuću zimu na Antarktiku ako je Zemlja kugla koju Sunce grije 93 milijuna milja daleko.",
      "claim_full_text_en": "If Earth were a spinning ball heated by a Sun 93 million miles away, it would be impossible to have simultaneously sweltering summers in Africa while just a few thousand miles away bone-chilling frozen Arctic/Antarctic winters experiencing little to no heat from the Sun whatsoever. [cite: 213] If the heat from the Sun traveled 93,000,000 miles to the Sahara desert, it is absurd to assert that another 4,000 miles (0.00004%) further to Antarctica would completely negate such sweltering heat resulting in such drastic differences. [cite: 214]",
      "sources": [213, 214]
    },
    {
      "id": 50,
      "claim_summary_hr": "Arktik i Antarktik, te usporedive širine, imaju dramatično različite uvjete i karakteristike, što je u suprotnosti s modelom kugle.",
      "claim_full_text_en": "If the Earth were truly a globe, the Arctic and Antarctic polar regions and areas of comparable latitude North and South of the equator should share similar conditions and characteristics such as comparable temperatures, seasonal changes, length of daylight, plant and animal life. [cite: 215] In reality, however, the Arctic/Antarctic regions and areas of comparable latitude North/South of the equator differ greatly in many ways entirely inconsistent with the ball model and entirely consistent with the flat model. [cite: 216] ARCTIC ANTARCTIC [cite: 217]",
      "sources": [215, 216, 217]
    },
    {
      "id": 51,
      "claim_summary_hr": "Antarktik je daleko hladniji (-57°F prosjek) od Arktika (4°F prosjek), što ne bi trebalo biti tako drastično na rotirajućoj kugli.",
      "claim_full_text_en": "Antarctica is by far the coldest place on Earth with an average annual temperature of approximately -57 degrees Fahrenheit, and a record low of -135.8! [cite: 226] The average annual temperature at the North Pole, however, is a comparatively warm 4 degrees. [cite: 227] Throughout the year, temperatures in the Antarctic vary less than half the amount at comparable Arctic latitudes. [cite: 228] The Northern Arctic region enjoys moderately warm summers and manageable winters, whereas the Southern Antarctic region never even warms enough to melt the perpetual snow and ice. [cite: 229] On a tilting. wobbling, ball-Earth spinning uniformly around the Sun, Arctic and Antarctic temperatures and seasons should not vary so greatly. [cite: 230]",
      "sources": [226, 227, 228, 229, 230]
    },
    {
      "id": 52,
      "claim_summary_hr": "Island (65° N) ima 870 vrsta biljaka, dok Južna Georgia (54° S) ima samo 18 vrsta i gotovo nikakav život, što je u suprotnosti s globusom.",
      "claim_full_text_en": "Iceland at 65 degrees North latitude is home to 870 species of native plants and abundant various animal life. [cite: 231] Compare this with the Isle of Georgia at just 54 degrees South latitude where there are only 18 species of native plants and animal life is almost non-existent. [cite: 232] The same latitude as Canada or England in the North where dense forests of various tall trees abound, the infamous Captain Cook wrote of Georgia that he was unable to find a single shrub large enough to make a toothpick! [cite: 233] Cook wrote, \\"Not a tree was to be seen. The lands which lie to the south are doomed by nature to perpetual frigidness - never to feel the warmth of the sun's rays; whose horrible and savage aspect I have not words to describe. Even marine life is sparse in certain tracts of vast extent, and the sea-bird is seldom observed flying over such lonely wastes. The contrasts between the limits of organic life in Arctic and Antarctic zones is very remarkable and significant.\\" [cite: 234] Arctic Winter, Arctic Summer [cite: 235]",
      "sources": [231, 232, 233, 234, 235]
    },
    {
      "id": 53,
      "claim_summary_hr": "Duljina dana i noći se drastično razlikuje između sjeverne i južne hemisfere na istim širinama, što se objašnjava ravnom Zemljom gdje Sunce kruži različitim brzinama.",
      "claim_full_text_en": "At places of comparable latitude North and South, the Sun behaves very differently than it would on a spinning ball Earth but precisely how it should on a flat Earth. [cite: 236] For example, the longest summer days North of the equator are much longer than those South of the equator, and the shortest winter days North of the equator are much shorter than the shortest South of the equator. [cite: 237] This is inexplicable on a uniformly spinning, wobbling ball Earth but fits exactly on the flat model with the Sun traveling circles over and around the Earth from Tropic to Tropic. [cite: 238]",
      "sources": [236, 237, 238]
    },
    {
      "id": 54,
      "claim_summary_hr": "Zora i sumrak traju mnogo duže na sjeveru nego na jugu, što je objašnjivo Sunčevim krugom koji se brže kreće na jugu.",
      "claim_full_text_en": "At places of comparable latitude North and South, dawn and dusk happen very differently than they would on a spinning ball, but precisely how they should on a flat Earth. [cite: 239] In the North dawn and dusk come slowly and last far longer than in the South where they come and go very quickly. [cite: 240] Certain places in the North twilight can last for over an hour while at comparable Southern latitudes within a few minutes the sunlight completely disappears. [cite: 241] This is inexplicable on a uniformly spinning, wobbling ball Earth but is exactly what is expected on a flat Earth with the Sun traveling faster, wider circles over the South and slower, narrower circles over the North. [cite: 242]",
      "sources": [239, 240, 241, 242]
    },
    {
      "id": 55,
      "claim_summary_hr": "Budući da Sunce mora pokriti veću južnu regiju u istom vremenu (24h) kao i manju sjevernu regiju, njegov prolaz mora biti proporcionalno brži, što objašnjava razlike u temperaturama i dužini dana.",
      "claim_full_text_en": "If the Sun circles over and around the Earth every 24 hours, steadily travelling from Tropic to Tropic every 6 months, it follows that the Northern, central region would annually receive far more heat and sunlight than the Southern circumferential region. [cite: 246] Since the Sun must sweep over the larger Southern region in the same 24 hours it has to pass over the smaller Northern region, its passage must necessarily be proportionally faster as well. [cite: 247] This perfectly explains the differences in Arctic/Antarctic temperatures, seasons, length of daylight, plant and animal life; [cite: 248] this is why the Antarctic morning dawn and evening twilight are very abrupt compared with the North; [cite: 249] and this explains why many midsummer Arctic nights the Sun does not set at all! [cite: 250] Sun & Moon Orbit Sept. & March [cite: 243] Sun & Moon Orbit December [cite: 244] Sun & Moon Orbit June [cite: 245]",
      "sources": [246, 247, 248, 249, 250, 243, 244, 245]
    },
    {
      "id": 56,
      "claim_summary_hr": "\\"Ponoćno Sunce\\" (Midnight Sun) u Arktiku, gdje Sunce ne zalazi danima, ne bi se moglo vidjeti na tako niskim širinama na globusu, gdje bi moralo prolaziti kroz 'milje i milje kopna i mora'.",
      "claim_full_text_en": "The \\"Midnight Sun\\" is an Arctic phenomenon occurring annually during the summer solstice where for several days straight an observer significantly far enough north can watch the Sun traveling circles over-head, rising and falling in the sky throughout the day, but never fully setting for upwards of 72+ hours! [cite: 251] If the Earth were actually a spinning globe revolving around the Sun, the only place such a phenomenon as the Midnight Sun could be observed would be at the poles. [cite: 252] Any other vantage point from 89 degrees latitude downwards could never, regardless of any tilt or inclination, see the Sun for 24 hours straight. [cite: 253] To see the Sun for an entire revolution on a spinning globe at a point other than the poles, you would have to be looking through miles and miles of land and sea for part of the revolution! [cite: 254]",
      "sources": [251, 252, 253, 254]
    },
    {
      "id": 57,
      "claim_summary_hr": "Ne postoje necenzurirane snimke ponoćnog Sunca na Antarktiku, niti se dopušta neovisnim istraživačima da to provjere, dok arktičke snimke postoje.",
      "claim_full_text_en": "The establishment claims the Midnight Sun IS experienced in Antarctica but they conveniently do not have any uncut videos showing this, nor do they allow independent explorers to travel to Antarctica during the winter solstice to verify or refute these claims. [cite: 255] Conversely, there are dozens of uncut videos publicly available showing the Arctic Midnight Sun and it has been verified beyond any shadow of a doubt. [cite: 256]",
      "sources": [255, 256]
    },
    {
      "id": 58,
      "claim_summary_hr": "Ekspedicija Antarctique Belge zabilježila je da Sunce zalazi 17. svibnja i ne vidi se do 21. srpnja (preko 2 mjeseca tame) na 71° S, što je nespojivo s globusom.",
      "claim_full_text_en": "The Royal Belgian Geographical Society in their \\"Expedition Antarctique Belge,\\" recorded that during the most severe part of the Antarctic winter, from 71 degrees South latitude onwards, the sun sets on May 17th and is not seen above the horizon again until July 21st! [cite: 261] This is completely at odds with the ball-Earth theory, but easily explained by the flat-Earth model. [cite: 262] The Midnight Sun is seen from high altitudes in extreme Northern latitudes during Arctic summer because the Sun, at its inner-most cycle, is circling tightly enough around the polar center that it remains visible above the horizon for someone at such a vantage point. [cite: 263] Likewise, in extreme Southern latitudes during Arctic summer, the Sun completely disappears from view for over 2 months because there at the Northern Tropic, at the inner-most arc of its boomerang journey, the Sun is circling the Northern center too tightly to be seen from the Southern circumference. [cite: 264]",
      "sources": [261, 262, 263, 264]
    },
    {
      "id": 59,
      "claim_summary_hr": "Gabriele Henriet pita kako se heliocentični model objašnjava sezonske varijacije u duljini dana/noći ako se Zemlja rotira jednoličnom brzinom u 24 sata (što bi zahtijevalo uvijek 12 sati dana i noći).",
      "claim_full_text_en": "Quoting Gabrielle Henriet, \\"The theory of the rotation of the earth may once and for all be definitely disposed of as impracticable by pointing out the following inadvertence. It is said that the rotation takes twenty-four hours and that its speed is uniform, in which case, necessarily, days and nights should have an identical duration of twelve hours each all the year round. The sun should invariably rise in the morning and set in the evening at the same hours, with the result that it would be the equinox every day from the 1st of January to the 31st [cite: 258] of December. One should stop and reflect on this before saying that the earth has a movement of rotation. How does the system of gravitation account for the seasonal variations in the lengths of days and nights if the earth rotates at a uniform speed in twenty-four hours!?\\" [cite: 258] ① [cite: 259] ① [cite: 259] Sun rays [cite: 260]",
      "sources": [257, 258, 259, 260]
    },
    {
      "id": 60,
      "claim_summary_hr": "Eksperiment s libelom, stativima i daskom na bilo kojoj visini dokazuje da je morski horizont savršeno ravan i poravnat s daskom, a ne da se spušta prema krajevima.",
      "claim_full_text_en": "Anyone can prove the sea-horizon perfectly straight and the entire Earth perfectly flat using nothing more than a level, tripods and a wooden plank. [cite: 265] At any altitude above sea-level, simply fix a 6-12 foot long, smooth, leveled board edgewise upon tripods and observe the skyline from eye- level behind it. [cite: 266] The distant horizon will always align perfectly parallel with the upper edge of the board. [cite: 267] Furthermore, if you move in a half-circle from one end of the board to the other whilst observing the skyline over the upper edge, you will be able to trace a clear, flat 10-20 miles depending on your altitude. [cite: 268] This would be impossible if the Earth were a globe 25,000 miles in circumference; [cite: 269] the horizon would align over the center of the board but then gradually, noticeably decline towards the extremities. [cite: 270] Just ten miles on each side would necessitate an easily visible curvature of 66.6 feet from each end to the center. [cite: 271] H [cite: 272] B [cite: 273] B [cite: 274]",
      "sources": [265, 266, 267, 268, 269, 270, 271, 272, 273, 274]
    },
    {
      "id": 61,
      "claim_summary_hr": "Na globusu bi se horizont činio zamjetno zakrivljenim čak i na razini mora, a udaljene zgrade bi se činile nagnute unatrag, ali se u stvarnosti sve čini ravno.",
      "claim_full_text_en": "If the Earth were actually a big ball 25,000 miles in circumference, the horizon would be noticeably curved even at sea-level, and everything on or approaching the horizon [cite: 277] would appear to tilt backwards slightly from your perspective. Distant buildings along the horizon would all look like leaning towers of Piza falling away from the observer. [cite: 277] A hot-air balloon taking off then drifting steadily away from you, on a ball-Earth would slowly and constantly appear to lean back more and more the farther away it flew, the bottom of the basket coming gradually into view as the top of the balloon disappears from sight. [cite: 278] In reality, however, buildings, balloons, trees, people, anything and everything at right angles to the ground/horizon remains so regardless the distance or height of the observer. [cite: 279] G miles [cite: 280] B [cite: 281] D [cite: 282] Horizon [cite: 283]",
      "sources": [275, 277, 278, 279, 280, 281, 282, 283, 276]
    },
    {
      "id": 62,
      "claim_summary_hr": "Eksperiment Samuela Rowbothama na Old Bedford Levelu dokazao je da voda u kanalu na 6 milja nije imala arc od 6 stopa u sredini, jer je cijela zastava ostala vidljiva.",
      "claim_full_text_en": "Samuel Rowbotham's experiments at the Old Bedford Level proved conclusively the canal's water to be completely flat over a 6 mile stretch. [cite: 284] First he stood in the canal with his telescope held 8 inches above the surface of the water, then his friend in a boat with a 5 foot tall flag sailed the 6 miles away. [cite: 285] If Earth were a ball 25,000 miles in circumference the 6 mile stretch of water should have comprised an arc exactly 6 feet high in the middle, so the entire boat and flag should have ultimately disappeared, when in fact the entire boat and flag remained visible at the same height for the entire journey. [cite: 286]",
      "sources": [284, 285, 286]
    },
    {
      "id": 63,
      "claim_summary_hr": "Rowbotham je postavio 6 zastava (5 stopa visine) na svakoj milji. Gledajući teleskopom na razini prve, sve su bile u savršeno ravnoj liniji, umjesto da se spuste 16 stopa 8 inča na šestoj.",
      "claim_full_text_en": "In a second experiment Dr. Rowbotham affixed flags 5 feet high along the shoreline, one at every mile marker. [cite: 290] Then using his telescope mounted at 5 feet just behind the first flag looked over the tops of all 6 flags which lined up in a perfectly straight line. [cite: 291] If the Earth were a ball 25,000 miles in circumference the flags should have progressively dipped down after the first establishing line of sight, the second would have descended 8 inches, 32 inches for the third, 6 feet for the fourth, 10 feet 8 inches for the fifth, and 16 feet 8 inches for the sixth. [cite: 292]",
      "sources": [290, 291, 292]
    },
    {
      "id": 64,
      "claim_summary_hr": "Promatranje broda na 40 milja od Brightona dokazuje da horizont ostaje ravan i da brod ne \\"silazi\\" 266 stopa ispod linije vida.",
      "claim_full_text_en": "Quoting \\"Earth Not a Globe!\\" by Samuel Rowbotham, \\"It is known that the horizon at sea, whatever distance it may extend to the right and left of the observer on land, always appears as a straight line. The following experiment has been tried in various parts of the country. At Brighton, on a rising ground near the race course, two poles were fixed in the earth six yards apart, and directly opposite the sea. Between these poles a line was tightly stretched parallel to the horizon. From the center of the line the view embraced not less than 20 [cite: 294] miles on each side making a distance of 40 miles. A vessel was observed sailing directly westwards; the line cut the rigging a little above the bulwarks, which it did for several hours or until the vessel had sailed the whole distance of 40 miles. The ship coming into view from the east would have to ascend an inclined plane for 20 miles until it arrived at the center of the arc, whence it would have to descend for the same distance. The square of 20 miles multiplied by 8 inches gives 266 feet as the amount the vessel would [cite: 295] be below the line at the beginning and at the end of the 40 miles.\\" [cite: 295]",
      "sources": [293, 294, 295]
    },
    {
      "id": 65,
      "claim_summary_hr": "Nestanak broda na 32 milje na putu Liverpool-Dublin zahtijevao bi da jarbol bude 480 stopa ispod horizonta na globusu, što je nespojivo s promatranjem.",
      "claim_full_text_en": "Also Quoting Dr. Rowbotham, \\"On the shore near Waterloo, a few miles to the north of Liverpool, a good telescope was fixed, at an elevation of 6 feet above the water. It was directed to a large steamer, just leaving the River Mersey, and sailing out to Dublin. Gradually the mast-head of the receding vessel came nearer to the horizon, until, at length, after more than four hours had elapsed, it disappeared. The ordinary rate of sailing of the Dublin steamers was fully eight miles an hour; so that the vessel would be, at least, thirty-two miles distant when [cite: 297] the mast- head came to the horizon. The 6 feet of elevation of the telescope would require three miles to be deducted for convexity, which would leave twenty-nine miles, the square of which, multiplied by 8 inches, gives 560 feet; deducting 80 feet for the height of the main-mast, and we find that, according to the doctrine of rotundity, the mast-head of the outward bound steamer should have been 480 feet below the horizon. [cite: 298] Many other experiments of this kind have been made upon sea-going steamers, and always with results entirely incompatible with the theory that the earth is a globe.\\" [cite: 299]",
      "sources": [296, 297, 298, 299]
    },
    {
      "id": 66,
      "claim_summary_hr": "Rowbothamovi eksperimenti s teleskopima, libelama i teodolitima dokazali su da je Zemlja savršeno ravna miljama bez ikakve zakrivljenosti.",
      "claim_full_text_en": "Dr. Rowbotham conducted several other experiments using telescopes, spirit levels, sextants and \\"theodolites,\\" special precision instruments used for measuring angles in [cite: 300] horizontal or vertical planes. By positioning them at equal heights aimed at each other successively he proved over and over the Earth to be perfectly flat for miles without a single inch of curvature. [cite: 300] His findings caused quite a stir in the scientific community and thanks to 30 years of his efforts, the shape of the Earth became a hot topic of debate around the turn of the nineteenth century. [cite: 301]",
      "sources": [299, 300, 301]
    },
    {
      "id": 67,
      "claim_summary_hr": "Obale Sjevernog Walesa (Great Orm's Head) vidljive su s otoka Man (Douglas Harbor) na 60 milja udaljenosti, gdje bi trebale biti skrivene 1472 stope ispod linije vida na globusu.",
      "claim_full_text_en": "The distance across the Irish Sea from the Isle of Man's Douglas Harbor to Great Orm's Head in North Wales is 60 miles. [cite: 308] If the Earth was a globe then the surface of the water between them would form a 60 mile arc, the center towering 1944 feet higher than the coastlines at either end. [cite: 309] It is well- known and easily verifiable, however, that on a clear day, from a modest altitude of 100 feet, the Great Orm's Head is visible from Douglas Harbor. [cite: 310] This would be completely impossible on a globe of 25,000 miles. [cite: 311] Assuming the 100 foot altitude causes the horizon to appear approximately 13 miles off, the 47 miles remaining means the Welsh coastline should still fall an impossible 1472 feet below the line of sight! [cite: 312] 1944.F.T [cite: 313] NORTH WALES [cite: 314] 60 [cite: 315] MILES [cite: 316] ISLE OF MAN. [cite: 317] IRISH SEA [cite: 318]",
      "sources": [308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318]
    },
    {
      "id": 68,
      "claim_summary_hr": "Philadelphia skyline je vidljiv s Apple Pie Hilla (New Jersey, 40 milja udaljenosti), gdje bi trebao biti skriven 335 stopa ispod zakrivljenosti.",
      "claim_full_text_en": "The Philadelphia skyline is clearly visible from Apple Pie Hill in the New Jersey Pine Barrens 40 miles away. [cite: 319] If Earth were a ball 25,000 miles in circumference, factoring in the 205 foot elevation of Apple Pie Hill, the Philly skyline should remain well-hidden beyond 335 feet of curvature. [cite: 320]",
      "sources": [319, 320]
    },
    {
      "id": 69,
      "claim_summary_hr": "New York City skyline je jasno vidljiv s Bear Mountaina (Harriman State Park, 60 milja udaljenosti), gdje bi trebao biti nevidljiv iza 170 stopa zakrivljene Zemlje.",
      "claim_full_text_en": "The New York City skyline is clearly visible from Harriman State Park's Bear Mountain 60 miles away. [cite: 302] If Earth were a ball 25,000 miles in circumference, viewing from Bear Mountain's 1,283 foot summit, the Pythagorean Theorem determining distance to the horizon being 1.23 times the square root of the height in feet, the NYC skyline should be invisible behind 170 feet of curved Earth. [cite: 303] B [cite: 304] C [cite: 305] D [cite: 306] E [cite: 307]",
      "sources": [302, 303, 304, 305, 306, 307]
    },
    {
      "id": 70,
      "claim_summary_hr": "S Washington's Rocka (New Jersey) mogu se vidjeti i NYC i Philadelphia skylinesi (ukupno 120 milja udaljenosti) gdje bi trebali biti skriveni iza preko 800 stopa zakrivljenosti.",
      "claim_full_text_en": "From Washington's Rock in New Jersey, at just a 400 foot elevation, it is possible on a clear day to see the skylines of both New York and Philadelphia in opposite directions at the same time covering a total distance of 120 miles! [cite: 321] If Earth were a ball 25,000 miles in circumference, both of these skylines should be hidden behind over 800 feet of Earth's curvature. [cite: 322]",
      "sources": [321, 322]
    },
    {
      "id": 71,
      "claim_summary_hr": "Chicago skyline je često vidljiv s razine mora 60 milja preko jezera Michigan, gdje bi trebao biti 2400 stopa ispod horizonta, čak i bez obzira na mirage.",
      "claim_full_text_en": "It is often possible to see the Chicago skyline from sea- level 60 miles away across Lake Michigan. [cite: 323] In 2015 after photographer Joshua Nowicki photographed this phenomenon several news channels quickly claimed his picture to be a \\"superior mirage,\\" an atmospheric anomaly caused by temperature inversion. [cite: 324] While these certainly do occur, the skyline in question was facing right-side up and clearly seen unlike a hazy illusory mirage, and on a ball- Earth 25,000 miles in circumference should be 2,400 feet below the horizon. [cite: 325] These buildings are 59 miles away. If the earth is a ball like we are indoctrinated to believe, the ground at the base of the buildings would be 2,320 below the horizon. [cite: 326] Worse yet the illustration below is incorrect as the buildings would be leaning away from our view point. [cite: 327] How is this possible? [cite: 328] WHAT WE SHOULD SEE- NOTHING AT ALL THE BUILDINGS HEIGHTS ARE FAR TOO LOW TO RE SEEN OVER THE HORIZON [cite: 329] AON CENTER [cite: 330] CNATAZA GEET [cite: 330] LAKEPOINT TORNER CENT [cite: 330] SEARS TOWER: 1 [cite: 330] 2,320 FEET [cite: 331] Deep Inside The Rabbit Hole [cite: 332] 59 MILES OF DISTANCE [cite: 333]",
      "sources": [323, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333]
    },
    {
      "id": 72,
      "claim_summary_hr": "Dock Tower u Great Grimsbyju (300 stopa) bio je vidljiv sa 70 milja udaljenosti, gdje bi trebao biti 2600 stopa ispod horizonta.",
      "claim_full_text_en": "October 16, 1854 the Times newspaper reported the Queen's visit to Great Grimsby from Hull recording they were able to see the 300 foot tall dock tower from 70 miles away. [cite: 334] On a ball-Earth 25,000 miles in circumference, factoring their 10 foot elevation above the water and the tower's 300 foot height, at 70 miles away the dock tower should have remained an entire 2,600 feet below the horizon. [cite: 335]",
      "sources": [334, 335]
    },
    {
      "id": 73,
      "claim_summary_hr": "Cijeli otok Sveta Helena viđen je sa 75 milja udaljenosti, gdje bi trebao biti 3650 stopa ispod linije vida.",
      "claim_full_text_en": "In 1872 Capt. Gibson and crewmates, sailing the ship \\"Thomas Wood\\" from China to London, reported seeing the entirety of St. Helena Island on a clear day from 75 miles away. [cite: 336] Factoring in their height during measurement on a ball-Earth 25,000 miles in circumference, it was found the island should have been 3,650 feet below their line of sight. [cite: 337]",
      "sources": [336, 337]
    },
    {
      "id": 74,
      "claim_summary_hr": "Otok Gorgona (Italija) vidljiv je s Genove na 81 milju, gdje bi trebao biti skriven iza 3332 stope zakrivljenosti.",
      "claim_full_text_en": "From Genoa, Italy at a height of just 70 feet above sea- level, the island of Gorgona can often be seen 81 miles away. [cite: 338] If Earth were a ball 25,000 miles in circumference, Gorgona should be hidden beyond 3,332 feet of curvature. [cite: 339]",
      "sources": [338, 339]
    },
    {
      "id": 75,
      "claim_summary_hr": "Otok Korzika (Italija) vidljiv je s Genove na 99 milja, gdje bi trebao pasti 5245 stopa ispod horizonta.",
      "claim_full_text_en": "From Genoa, Italy at a height of just 70 feet above sea- level, the island of Corsica can often be seen 99 miles away. [cite: 348] If Earth were a ball 25,000 miles in circumference, Corsica should fall 5,245 feet, almost an entire mile below the horizon. [cite: 349]",
      "sources": [348, 349]
    },
    {
      "id": 76,
      "claim_summary_hr": "Otok Capraia (Italija) vidljiv je s Genove na 102 milje, gdje bi trebao biti skriven iza 5605 stopa zakrivljenosti.",
      "claim_full_text_en": "From Genoa, Italy 70 feet above sea-level, the island of Capraia 102 miles away can often be seen as well. [cite: 350] If Earth were a ball 25,000 miles in circumference, Capraia should always remain hidden behind 5,605 feet, over a mile of supposed curvature. [cite: 351]",
      "sources": [350, 351]
    },
    {
      "id": 77,
      "claim_summary_hr": "Otok Elba (Italija) vidljiv je s Genove na 125 milja, gdje bi trebao biti nevidljiv iza 8770 stopa zakrivljenosti.",
      "claim_full_text_en": "Also from Genoa, on bright clear days, the island of Elba can be seen an incredible 125 miles away! [cite: 340] If Earth were a ball 25,000 miles in circumference, Elba should be forever invisible behind 8770 feet of curvature. [cite: 341]",
      "sources": [340, 341]
    },
    {
      "id": 78,
      "claim_summary_hr": "Mount Foraker (Alaska, 17,400 stopa) viđen je iz Anchoragea na 120 milja, gdje bi 7719 stopa trebalo biti skriveno iza zakrivljenosti, ali se cijela planina vidi ravno.",
      "claim_full_text_en": "From Anchorage, Alaska at an elevation of 102 feet, on clear days Mount Foraker can be seen with the naked eye 120 miles away. [cite: 343] If Earth were a ball 25,000 miles in circumference, Mount Foraker's 17,400 summit should be leaning back away from the observer covered by 7,719 feet of curved Earth. [cite: 344] In reality, however, the entire mountain can be quite easily seen standing straight from base to summit. [cite: 345] Gorgona [cite: 346] Capcso [cite: 347]",
      "sources": [343, 344, 345, 346, 347]
    },
    {
      "id": 79,
      "claim_summary_hr": "Mount McKinley (Alaska, 20,320 stopa) viđen je iz Anchoragea na 130 milja, gdje bi skoro polovica (9220 stopa) trebala biti skrivena, ali se cijela planina vidi ravno.",
      "claim_full_text_en": "From Anchorage, Alaska at an elevation of 102 feet, on clear days Mount McKinley can be seen with the naked eye from 130 miles away. [cite: 352] If Earth were a ball 25,000 miles in circumference, Mount McKinley's 20,320 foot summit should be leaning back away from the observer and almost half covered by 9,220 feet of curved Earth. [cite: 353] In reality, however, the entire mountain can be quite easily seen standing straight from base to summit. [cite: 354] View of Denali Mountains from Anchorage [cite: 355] Looking Across Cook Inlet / Knik Arm [cite: 355] September 13, 2006 [cite: 355] Mt. Foraker [cite: 356] Elev. 17,400 ft. Summit [cite: 357] 120+ Miles from Anchorage [cite: 357] Mt. McKinley [cite: 358] Elev. 20,320 ft Summit [cite: 358] 130+ Miles from Anchorage [cite: 358] 11 [cite: 359] Isola d'Elba Gorgona Capraia [cite: 360] Corsica [cite: 361] Corsica, Elba e Arc. Toscano visti da Genova [cite: 362]",
      "sources": [352, 353, 354, 355, 356, 357, 358, 359, 360, 361, 362]
    },
    {
      "id": 80,
      "claim_summary_hr": "Plovilo je viđeno sa 200 milja udaljenosti, gdje bi moralo pasti otprilike 5 milja ispod linije vida na globusu.",
      "claim_full_text_en": "In Chambers Journal, February 1895, a sailor near Mauritius in the Indian Ocean reported having seen a vessel which turned out to be an incredible 200 miles away! [cite: 363] The incident caused much heated debate in nautical circles at the time, gaining further confirmation in Aden, Yemen where another witness reported seeing a missing Bombay steamer [cite: 365] from 200 miles away. He correctly stated the precise appearance, location and direction of the steamer all later corroborated and confirmed correct by those onboard. [cite: 365] Such sightings are absolutely inexplicable if the Earth were actually a ball 25,000 miles around, as ships 200 miles distant would have to fall approximately 5 miles below line of sight! [cite: 366]",
      "sources": [363, 364, 365, 366]
    },
    {
      "id": 81,
      "claim_summary_hr": "Vidljivost svjetionika Dunkerque (Francuska, 194 stope visine) s 28 milja daleko, gdje bi trebao biti skriven 190 stopa ispod horizonta.",
      "claim_full_text_en": "The distance from which various lighthouse lights around the world are visible at sea far exceeds what could be found on a ball-Earth 25,000 miles in circumference. [cite: 367] For example, the Dunkerque Light in southern France at an altitude of 194 feet is visible from a boat (10 feet above sea- level) 28 miles away. [cite: 368] Spherical trigonometry dictates that if the Earth was a globe with the given curvature of 8 inches per mile squared, this light should be hidden 190 feet below the horizon. [cite: 369]",
      "sources": [367, 368, 369]
    },
    {
      "id": 82,
      "claim_summary_hr": "Svjetionik Port Nicholson (Novi Zeland, 420 stopa) vidljiv s 35 milja, gdje bi trebao biti 220 stopa ispod horizonta.",
      "claim_full_text_en": "The Port Nicholson Light in New Zealand is 420 feet above sea-level and visible from 35 miles away where it should be 220 feet below the horizon. [cite: 375]",
      "sources": [375]
    },
    {
      "id": 83,
      "claim_summary_hr": "Svjetionik Egerö (Norveška, 154 stope) vidljiv s 28 milja, gdje bi trebao biti 230 stopa ispod horizonta.",
      "claim_full_text_en": "The Egerö Light in Norway is 154 feet above high- water and visible from 28 statute miles where it should be 230 feet below the horizon. [cite: 376]",
      "sources": [376]
    },
    {
      "id": 84,
      "claim_summary_hr": "Svjetlo u Madrasu (Indija, 132 stope) vidljivo s 28 milja, gdje bi trebalo biti 250 stopa ispod linije vida.",
      "claim_full_text_en": "The Light at Madras, on the Esplanade, is 132 feet high and visible from 28 miles away, where it should be 250 feet below the line of sight. [cite: 377]",
      "sources": [377]
    },
    {
      "id": 85,
      "claim_summary_hr": "Svjetionik Cordonan (Francuska, 207 stopa) vidljiv s 31 milje, gdje bi trebao biti 280 stopa ispod linije vida.",
      "claim_full_text_en": "The Cordonan Light on the west coast of France is 207 feet high and visible from 31 miles away, where it should be 280 feet below the line of sight. [cite: 378]",
      "sources": [378]
    },
    {
      "id": 86,
      "claim_summary_hr": "Svjetlo na Cape Bonavista (Newfoundland, 150 stopa) vidljivo s 35 milja, gdje bi trebalo biti 491 stopu ispod horizonta.",
      "claim_full_text_en": "The light at Cape Bonavista, Newfoundland is 150 feet above sea-level and visible at 35 miles, where it should be 491 feet below the horizon. [cite: 379]",
      "sources": [379]
    },
    {
      "id": 87,
      "claim_summary_hr": "Toranj St. Botolph's Parish Church (Boston, 290 stopa) vidljiv s preko 40 milja, gdje bi trebao biti skriven 800 stopa ispod horizonta.",
      "claim_full_text_en": "The lighthouse steeple of St. Botolph's Parish Church in Boston is 290 feet tall and visible from over 40 miles away, where it should be hidden a full 800 feet below the horizon! [cite: 380]",
      "sources": [380]
    },
    {
      "id": 88,
      "claim_summary_hr": "Svjetionik Isle of Wight (Engleska, 180 stopa) vidljiv s 42 milje, gdje bi trebao pasti 996 stopa ispod linije vida.",
      "claim_full_text_en": "The Isle of Wight lighthouse in England is 180 feet high and can be seen up to 42 miles away, a distance at which modern astronomers say the light should fall 996 feet below line of sight. [cite: 370]",
      "sources": [370]
    },
    {
      "id": 89,
      "claim_summary_hr": "Svjetionik Cape L'Agulhas (Južna Afrika, 238 stopa) vidljiv s preko 50 milja, gdje bi trebao pasti 1400 stopa ispod linije vida.",
      "claim_full_text_en": "The Cape L'Agulhas lighthouse in South Africa is 33 feet high, 238 feet above sea level, and can be seen for over 50 miles. [cite: 371] If the world were a globe, this light would fall 1,400 feet below an observer's line of sight. [cite: 372]",
      "sources": [371, 372]
    },
    {
      "id": 90,
      "claim_summary_hr": "Kip slobode (New York, 326 stopa) vidljiv sa 60 milja, gdje bi trebao biti 2074 stope ispod horizonta.",
      "claim_full_text_en": "The Statue of Liberty in New York stands 326 feet above sea level and on a clear day can be seen as far as 60 miles away. [cite: 373] If the Earth were a globe, that would put Lady Liberty at an impossible 2,074 feet below the horizon. [cite: 374]",
      "sources": [373, 374]
    },
    {
      "id": 91,
      "claim_summary_hr": "Svjetionik Port Said (Egipat, 60 stopa) viđen je na 58 milja, gdje bi trebao biti 2182 stope ispod linije vida.",
      "claim_full_text_en": "The lighthouse at Port Said, Egypt, at an elevation of only 60 feet has been seen an astonishing 58 miles away, where, according to modern astronomy it should be 2,182 feet below the line of sight! [cite: 381]",
      "sources": [381]
    },
    {
      "id": 92,
      "claim_summary_hr": "Toranj Notre Dame Antwerp (403 stope) viđen je sa 150 milja, gdje bi trebao biti 5280 stopa (milju) ispod horizonta.",
      "claim_full_text_en": "The Notre Dame Antwerp spire stands 403 feet high from the foot of the tower with Strasburg measuring 468 feet above sea level. [cite: 382] With the aid of a telescope, ships can be distinguished on the horizon and captains declare they can see the cathedral spire from an amazing 150 miles away. [cite: 383] If the Earth were a globe, however, at that distance the spire should be an entire mile, 5,280 feet below the horizon! [cite: 384]",
      "sources": [382, 383, 384]
    },
    {
      "id": 93,
      "claim_summary_hr": "Na trajektu u St. George's Channelu (60 milja) putnici mogu vidjeti svjetla na obje obale (Holyhead i Dublin) na 30 milja udaljenosti, gdje bi oba trebala biti skrivena 300 stopa ispod horizonta.",
      "claim_full_text_en": "The St. George's Channel between Holyhead and Kingstown Harbor near Dublin is 60 miles across. [cite: 385] When half-way across a ferry passenger will notice behind them [cite: 387] the light on Holyhead pier as well as in front of them the Poolbeg light in Dublin Bay. [cite: 387] The Holyhead Pier light is 44 feet high, while the Poolbeg lighthouse 68 feet, therefore a vessel in the middle of the channel, 30 miles from either side standing on a deck 24 feet above the water, can clearly see both lights. [cite: 388] On a ball Earth 25,000 miles in circumference, however, both lights should be hidden well below both horizons by over 300 feet! [cite: 389] S [cite: 390] 310 ft. [cite: 390] 24 miles [cite: 391] H [cite: 392] 24 miles [cite: 393] 3167e [cite: 394] 30 mile [cite: 395] 30 miles [cite: 396]",
      "sources": [385, 386, 387, 388, 389, 390, 391, 392, 393, 394, 395, 396]
    },
    {
      "id": 94,
      "claim_summary_hr": "Cijela baza otoka Wight (22 milje) čini savršeno ravnu liniju gledano iz Portsmouth Harboura, a teodolit potvrđuje razinu, umjesto zakrivljenosti od 80 stopa.",
      "claim_full_text_en": "From the highland near Portsmouth Harbor in Hampshire, England looking across Spithead to the Isle of Wight, the entire base of the island, where water and land come together composes a perfectly straight line 22 statute miles long. [cite: 397] According to the ball-Earth theory, the Isle of Wight should decline 80 feet from the center on each side to account for the necessary curvature. [cite: 398] The cross-hairs of a good theodolite directed there, however, have repeatedly shown the land and water line to be perfectly level. [cite: 399]",
      "sources": [397, 398, 399]
    },
    {
      "id": 95,
      "claim_summary_hr": "Cijela obala Sjevernog Walesa (50 milja) vidljiva je iz Douglas Harboura (otok Man) i pronađeno je da je savršeno horizontalna, umjesto da se spušta 416 stopa na svakoj strani.",
      "claim_full_text_en": "On a clear day from the highland near Douglas Harbor on the Isle of Man, the whole length of the coast of North Wales is often plainly visible to the naked eye. [cite: 409] From the Point of Ayr at the mouth of the River Dee to Holyhead comprises a 50 mile stretch which has also been repeatedly found to be perfectly horizontal. [cite: 410] If the Earth actually had curvature of 8 inches per mile squared, as NASA and modern astronomy claim, the 50 mile length of Welsh coast seen along the horizon in Liverpool Bay would have to decline from the center-point an easily detectable 416 feet on each side! [cite: 411]",
      "sources": [409, 410, 411]
    },
    {
      "id": 96,
      "claim_summary_hr": "Svjetlo na Sharpe's Islandu (Chesapeake Bay) ne mijenja svoju prividnu visinu tijekom 13 milja putovanja, dok bi na kugli moralo pasti 112 stopa 8 inča.",
      "claim_full_text_en": "From \\"100 Proofs the Earth is Not a Globe\\" by William Carpenter, \\"If we take a journey down the Chesapeake Bay, by night, we shall see the 'light' exhibited at Sharpe's Island for an hour before the steamer gets to it. We may take up a position on the deck so that the rail of the vessel's side will be in a line with the 'light' and in the line of sight; and we shall find that in the whole journey the light won't vary in the slightest degree in its apparent elevation. But, say that a [cite: 400] distance of thirteen miles has been traversed, the astronomers' theory of 'curvature' demands a difference (one way or the other!) in the apparent elevation of the light, of 112 feet 8 inches! [cite: 400] Since, however, there is not a difference of 100 hair's breadths, we have a plain proof that the water of the Chesapeake Bay is not curved, which is a proof that the Earth is not a globe.\\" [cite: 401]",
      "sources": [412, 400, 401]
    },
    {
      "id": 97,
      "claim_summary_hr": "Sve navodne brzine Zemlje u svemiru (rotacija, orbita, kretanje galaksije, Veliki prasak) iznose ukupno 670,568,000 mph, ali nitko nije osjetio, čuo ili izmjerio niti jedno od tih kretanja.",
      "claim_full_text_en": "NASA and modern astronomy say the Earth is a giant ball tilted back, wobbling and spinning 1,000 mph around its central axis, traveling 67,000 mph circles around the Sun, spiraling 500,000 mph around the Milky Way, while the entire galaxy rockets a ridiculous 670,000,000 mph through the Universe, with all of these motions originating from an alleged \\"Big Bang\\" cosmogenic explosion 14 billion years ago. [cite: 402] That's a grand total of 670,568,000 mph in several different directions we're all supposedly speeding along at simultaneously, yet no one has ever seen, felt, heard, measured or proven a single one of these motions to exist whatsoever. [cite: 403]",
      "sources": [402, 403]
    },
    {
      "id": 98,
      "claim_summary_hr": "Nemoguće je objasniti kako Polaris (Sjevernjača), navodno udaljena 2 kvadrilijuna milja, uvijek ostaje savršeno poravnata iznad Sjevernog pola unatoč svim kretanjima Zemlje.",
      "claim_full_text_en": "NASA and modern astronomy say Polaris, the North Pole star, is somewhere between 323-434 light years, or about 2 quadrillion miles, away from us! [cite: 404] Firstly, note that is between 1,938,000,000,000,000 - 2,604,000,000,000,000 miles making a difference of 666,000,000,000,000 (over six hundred trillion) miles! [cite: 405] If modern astronomy cannot even agree on the distance to stars within hundreds of trillions of miles, perhaps their \\"science\\" is flawed and their theory needs re-examining. [cite: 406] However, even granting them their obscurely distant stars, it is impossible for heliocentrists to explain how Polaris manages to always remain perfectly aligned straight above the North Pole throughout Earth's various alleged tilting, wobbling, rotating and revolving motions. [cite: 407] Polaris [cite: 408]",
      "sources": [404, 405, 406, 407, 408]
    },
    {
      "id": 99,
      "claim_summary_hr": "Polaris (Sjevernjača) ne bi trebala biti vidljiva nigdje u južnoj hemisferi na globusu, ali je vidljiva do preko 20 stupnjeva južne širine.",
      "claim_full_text_en": "Viewed from a ball-Earth, Polaris, situated directly over the North Pole, should not be visible anywhere in the Southern hemisphere. [cite: 413] For Polaris to be seen from the Southern hemisphere of a globular Earth, the observer would have to be somehow looking \\"through the globe,\\" and miles of land and sea would have to be transparent. [cite: 414] Polaris can be seen, however, up to over 20 degrees South latitude. [cite: 415]",
      "sources": [413, 414, 415]
    },
    {
      "id": 100,
      "claim_summary_hr": "Južni Križ (Southern Cross) i druge južne konstelacije nisu vidljive na svakoj geografskoj dužini na istoj širini, za razliku od sjevernih, što dokazuje da južna hemisfera nije \\"okrenuta ispod\\" (globus), već se proteže dalje od središnje točke Sjevera (ravna Zemlja).",
      "claim_full_text_en": "If Earth were a ball, the Southern Cross and other Southern constellations would all be visible at the same time [cite: 417] from every longitude on the same latitude as is the case in the North with Polaris and its surrounding constellations. [cite: 417] Ursa Major/Minor and many others can be seen from every Northern meridian simultaneously whereas in the South, constellations like the Southern Cross cannot. [cite: 418] This proves the Southern hemisphere is not \\"turned under\\" as in the ball- Earth model, but simply stretching further outwards away from the Northern center-point as in the flat Earth model. [cite: 419]",
      "sources": [416, 417, 418, 419]
    },
    {
      "id": 101,
      "claim_summary_hr": "Sigma Octantis (navodna južna polarna zvijezda) ne može se vidjeti istovremeno sa svake točke iste širine, nije nepomična i ne može se vidjeti javno dostupnim teleskopima.",
      "claim_full_text_en": "Sigma Octantis is claimed to be a Southern central pole star similar to Polaris, around which the Southern hemisphere stars all rotate around the opposite direction. [cite: 436] Unlike Polaris, however, Sigma Octantis can NOT be seen simultaneously from every point along the same latitude, it is NOT central but allegedly 1 degree off-center, it is NOT motionless, and in fact cannot be seen at all using publicly available telescopes! [cite: 437] There is legitimate speculation regarding whether Sigma Octantis even exists. [cite: 438] Either way, the direction in which stars move overhead is based on perspective and the exact direction you're facing, not which hemisphere you are in. [cite: 439]",
      "sources": [436, 437, 438, 439]
    },
    {
      "id": 102,
      "claim_summary_hr": "Pad Polarisa prema jugu objašnjava se Zakonom perspektive na ravnim površinama (objekt se čini manjim i nižim što se više udaljava), a ne zakrivljenošću globusa.",
      "claim_full_text_en": "Some heliocentrists have tried to suggest that the Pole Star's gradual declination overhead as an observer travels southwards is proof of a globular Earth. [cite: 456] Far from it, the declination of the Pole Star or any other object is simply a result of the Law of Perspective on plane (flat) surfaces. [cite: 457] The Law of Perspective dictates that the angle and height at which an object is seen diminishes the farther one recedes [cite: 458] from the object, until at a certain point the line of sight and the seemingly uprising surface of the Earth converges to a vanishing point (i.e. the horizon line) beyond which the object is invisible. [cite: 422] In the ball-Earth model the horizon is claimed to be the curvature of the Earth, whereas in reality, the horizon is known to be simply the vanishing line of perspective based on the strength of your eyes, instruments, weather and altitude. [cite: 423] Vanishing [cite: 424] Point [cite: 424] 2 [cite: 426] 2 [cite: 427] Circles get bigger and look like stalight lines [cite: 427] when viewed from narrow field of view [cite: 427] 3 [cite: 428] Horizon [cite: 429] Horizon [cite: 430] Railway Line [cite: 431] Telegraph [cite: 432] Poles [cite: 432] Road [cite: 433] 3 stars go along horizon [cite: 434] near the edge forming lines [cite: 435] 1 stars going in and out [cite: 440] from behind land horizon [cite: 440] 2circles very low on horizon [cite: 441] 1 [cite: 442] 2 [cite: 443] 100 [cite: 444] 100 [cite: 445]",
      "sources": [456, 457, 458, 422, 423, 424, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 440, 441, 442, 443, 444, 445]
    },
    {
      "id": 103,
      "claim_summary_hr": "Konstelacija Veliki medvjed (Ursa Major) vidljiva je od 90° N do 30° S, što bi zahtijevalo gledanje kroz stotine milja ispupčene Zemlje na globusu.",
      "claim_full_text_en": "There are several constellations which can be seen from far greater distances over the face of the Earth than should be possible if the world were a rotating, revolving, wobbling ball. [cite: 446] For instance, Ursa Major, very close to Polaris, can be seen from 90 degrees North latitude (the North Pole) all the way down to 30 degrees South latitude. [cite: 447] For this to be possible on a ball-Earth the Southern observers would have to be seeing through hundreds or thousands of miles of bulging Earth to the Northern sky. [cite: 448]",
      "sources": [446, 447, 448]
    },
    {
      "id": 104,
      "claim_summary_hr": "Konstelacije Vulpecula (90° N do 55° S), Taurus, Pisces i Leo (90° N do 65° S) vidljive su na prevelikim udaljenostima da bi bile moguće na globusu.",
      "claim_full_text_en": "The constellation Vulpecula can be seen from 90 degrees North latitude, all the way to 55 degrees South latitude. [cite: 449] Taurus, Pisces and Leo can be seen from 90 degrees North all the way to 65 degrees South. [cite: 450] An observer on a ball-Earth, regardless of any tilt or inclination, should not logically be able to see this far. [cite: 451]",
      "sources": [449, 450, 451]
    },
    {
      "id": 105,
      "claim_summary_hr": "Konstelacije Aquarius i Libra (65° N do 90° S), Virgo (80° N do 80° S) i Orion (85° N do 75° S) su vidljive na ekstremno dugim rasponima širina, što je moguće samo na ravnoj Zemlji s koncentričnim krugovima širine.",
      "claim_full_text_en": "Aquarius and Libra can be seen from 65 degrees North to 90 degrees South! [cite: 452] The constellation Virgo is visible from 80 degrees North down to 80 degrees South, and Orion can be seen from 85 degrees North all the way to 75 degrees South latitude! [cite: 453] These are all only possible because the \\"hemispheres\\" are not spheres at all but concentric circles of latitude extending outwards from the central North Pole with the stars rotating over and around. [cite: 454] 3 [cite: 455]",
      "sources": [452, 453, 454, 455]
    },
    {
      "id": 106,
      "claim_summary_hr": "Navodni \\"Južni pol\\" je samo arbitrarna točka; pravi Južni pol bi se potvrdio kompasom koji pokazuje Sjever u 360 stupnjeva oko promatrača, što nikad nije postignuto.",
      "claim_full_text_en": "The so-called \\"South Pole\\" is simply an arbitrary point along the Antarctic ice marked with a red and white barbershop pole topped with a metal ball-Earth. [cite: 459] This ceremonial South Pole is admittedly and provably NOT the actual South Pole, however, because the actual South Pole could be demonstrably confirmed with the aid of a compass showing North to be 360 degrees around the observer. [cite: 460] Since this feat has never been achieved, the model remains pure theory, along with the establishment's excuse that the geomagnetic poles supposedly constantly move around making verification of their claims impossible. [cite: 461]",
      "sources": [459, 460, 461]
    },
    {
      "id": 107,
      "claim_summary_hr": "Magneti u obliku prstena iz zvučnika (centralni Sjeverni pol, Južni pol na vanjskom obodu) savršeno demonstriraju magnetizam ravne Zemlje, za razliku od globusnog modela s hipotezom o 'rastaljenoj jezgri'.",
      "claim_full_text_en": "Ring magnets of the kind found in loudspeakers have a central North pole with the opposite \\"South\\" pole actually being all points along the outer circumference. [cite: 473] This perfectly demonstrates the magnetism of our flat Earth, whereas the alleged source of magnetism in the ball-Earth model is emitted from a hypothetical molten magnetic core in the center of the ball which they claim conveniently causes both poles to constantly move thus evading independent verification at their two \\"ceremonial poles.\\" [cite: 474] In reality the deepest drilling operation in history, the Russian Kola Ultradeep, managed to get only 8 miles down, so the entire ball-Earth model taught in schools showing a crust, outer-mantle, inner-mantle, outer-core and inner-core layers are all purely speculation as we have never penetrated through beyond the crust. [cite: 475]",
      "sources": [473, 474, 475]
    },
    {
      "id": 108,
      "claim_summary_hr": "Mornarski kompas je nelogičan instrument na globusu: simultano pokazuje Sjever i Jug, dok bi na kugli južna igla trebala pokazivati prema svemiru.",
      "claim_full_text_en": "The mariner's compass is an impossible and non- sensical instrument for use on a ball-Earth. [cite: 462] It simultaneously points North and South over a flat surface, yet claims to be pin-pointing two constantly moving geomagnetic poles at opposite ends of a spinning sphere originating from a hypothetical molten metal core. [cite: 463] If compass needles were actually drawn to the North pole of a globe, the opposing \\"South\\" needle would actually be pointing up and off into outer-space. [cite: 464] +B [cite: 465] D [cite: 466] S [cite: 467] C [cite: 468] A [cite: 469] N [cite: 469] S [cite: 470] S [cite: 471] N S [cite: 472] S [cite: 472]",
      "sources": [462, 463, 464, 465, 466, 467, 468, 469, 470, 471, 472]
    },
    {
      "id": 109,
      "claim_summary_hr": "Ne postoje fiksne točke \\"Istok\\" ili \\"Zapad\\"; Sjeverni pol je jedina fiksna točka, Jug su sve ravne linije prema van, a Istok/Zapad su koncentrični krugovi pod 90° u odnosu na pol.",
      "claim_full_text_en": "There are no fixed \\"East\\" or \\"West\\" points just as there is no fixed \\"South.\\" [cite: 476] The North central Pole is the only proven fixed point on our flat Earth, with South being all straight lines outwards from the pole, East and West being concentric circles at constant right angles 90 degrees from the pole. [cite: 477] A westerly circumnavigation of Earth is thus going around with Polaris continually on your right, while an easterly circumnavigation is going around with Polaris always at your left. [cite: 478]",
      "sources": [476, 477, 478]
    },
    {
      "id": 110,
      "claim_summary_hr": "Magellanovo kruženje Istok/Zapad se citira kao dokaz globusa, ali kruženje pod pravim kutom u odnosu na Sjeverni pol je jednako moguće na ravnoj Zemlji (kao crtanje kruga šestarom).",
      "claim_full_text_en": "Magellan and others' East/West circumnavigations of Earth are often quoted as proof of the ball model. [cite: 479] In actual fact, however, sailing or flying at rights angles to the North pole and eventually returning to one's original location is no more difficult or mysterious than doing so on a globe. [cite: 480] Just as an architect's compass can place its center-point on a flat piece of paper and trace a circle either way around the \\"pole,\\" so can a ship or plane circumnavigate a flat-Earth. [cite: 481] Inner core [cite: 482] Outer core [cite: 483] Mantle [cite: 484] Crust [cite: 485] 人 [cite: 486] 800 miles [cite: 487] (1.300 kilometers) [cite: 488] 1,400 miles [cite: 489] (2.250 kilometers) [cite: 490] 1,800 miles [cite: 491] (2.900 kilometers) [cite: 492] 5 to 25 miles [cite: 493] (8to 40 kilometers) [cite: 494]",
      "sources": [479, 480, 481, 482, 483, 484, 485, 486, 487, 488, 489, 490, 491, 492, 493, 494]
    },
    {
      "id": 111,
      "claim_summary_hr": "Sjeverni/Južni pol su \\"zone zabrane leta\\" pokrivene ledom, i nikad nije bilo provjerenog kruženja Sjever/Jug, što je nemoguće na ravnoj Zemlji (koja nema Sjever/Jug obod).",
      "claim_full_text_en": "Since the North Pole and Antarctica are covered in ice and guarded \\"no-fly\\" zones, no ships or planes have ever been known to circumnavigate the Earth in North/South [cite: 496] directions. The only kind of circumnavigation which could not happen on a flat-Earth is North/Southbound, which is likely the very reason for the heavily-enforced flight restrictions. [cite: 496] The fact that there has yet to be a single verified North/South circumnavigation of Earth serves as standing proof the world is not a ball. [cite: 497] Meanwhile in Paris [cite: 498] Some people think going around the [cite: 499] World means this kind of Circle. [cite: 499] When in Reality it is this kind of Circle [cite: 500]",
      "sources": [495, 496, 497, 498, 499, 500]
    },
    {
      "id": 112,
      "claim_summary_hr": "Da se Zemlja vrti, svakih 6 mjeseci, kada bi bila na suprotnoj strani Sunca, satovi bi se morali prebaciti za 12 sati (dan bi bio noć, i obrnuto).",
      "claim_full_text_en": "The Sun brings noon to every time-zone as it passes directly over-head every 15 degree demarcation point, 24 times per day in its circular path over and around the Earth. [cite: 501] If time-zones were instead caused by the uniform spinning of the ball-Earth around the Sun, every 6 months as Earth found itself on the opposite side of the Sun, clocks all over Earth would have to flip 12 hours, day would be night and night would be day. [cite: 502]",
      "sources": [501, 502]
    },
    {
      "id": 113,
      "claim_summary_hr": "Ideja da ljudi stoje naglavačke na nekim dijelovima Zemlje je apsurdna; zdrav razum govori da postoji \\"gore\\" i \\"dolje\\" u prirodi.",
      "claim_full_text_en": "The idea that people are standing, ships are sailing and planes are flying upside down on certain parts of Earth while others tilted at 90 degrees and all other impossible angles is complete absurdity. [cite: 503] The idea that a man digging a hole straight down could eventually reach sky on the other side is ludicrous. [cite: 504] Common sense tells every free-thinking person correctly that there truly is an \\"up\\" and \\"down\\" in nature, unlike the \\"everything is relative\\" rhetoric of the Newtonian/Einsteinian paradigm. [cite: 505]",
      "sources": [503, 504, 505]
    },
    {
      "id": 114,
      "claim_summary_hr": "Citiranje Lacantiusa (4. stoljeće) o apsurdnosti života naglavačke, gdje kiša pada prema gore, a drveće raste naopako.",
      "claim_full_text_en": "Quoting, \\"On the False Wisdom of the Philosophers\\" by Lacantius, \\"A sphere where people on the other side live with their feet above their heads, where rain, snow and hail fall upwards, where trees and crops grow upside-down and the sky is lower than the ground? The ancient wonder of the hanging gardens of Babylon dwindle into nothing in comparison to the fields, seas, towns and mountains that pagan philosophers believe to be hanging from the earth without support!\\" [cite: 507]",
      "sources": [507]
    },
    {
      "id": 115,
      "claim_summary_hr": "Zakoni gustoće i uzgona objašnjavaju padanje objekata prije Newtonove teorije \\"gravitacije\\", koja tvrdi da se objekti privlače masom. Nijedan eksperiment nije pokazao da masa sama po sebi privlači druge mase.",
      "claim_full_text_en": "The existing laws of density and buoyancy perfectly explained the physics of falling objects long before knighted Freemason \\"Sir\\" Isaac Newton bestowed his theory of \\"gravity\\" upon the world. [cite: 508] It is a fact that objects placed in denser mediums rise up while objects placed in less dense mediums sink down. [cite: 509] To fit with the heliocentric model which has no up or down, Newton instead claimed objects are attracted to large masses and fall towards the center. [cite: 510] Not a single experiment in history, however, has shown an object massive enough to, by virtue of its mass alone, cause other smaller masses to be attracted to it as Newton claims \\"gravity\\" does with Earth, the Sun, Moon, Stars and Planets. [cite: 511] GRAVITY [cite: 512] RAVIST [cite: 512] IS A LIE! [cite: 512]",
      "sources": [508, 509, 510, 511, 512]
    },
    {
      "id": 116,
      "claim_summary_hr": "Niti jedan eksperiment nije pokazao da masa sama po sebi uzrokuje orbitu (kao Mjesec oko Zemlje); 'magična teorija gravitacije' je kontradiktorna jer drži oceane zalijepljene, ali dopušta Mjesecu da orbitira.",
      "claim_full_text_en": "There has also never been a single experiment in history showing an object massive enough to, by virtue of its mass alone, cause another smaller mass to orbit around it. [cite: 513] The magic theory of gravity allows for oceans, buildings and people to remain forever stuck to the underside of a spinning ball while simultaneously causing objects like the Moon and satellites to remain locked in perpetual circular orbits around the Earth. [cite: 514] If these were both true then people should be able to jump up and start orbiting circles around the Earth, or the Moon should have long ago been sucked into the Earth. [cite: 515] Neither of these theories have ever been experimentally verified and their alleged results are mutually exclusive. [cite: 516]",
      "sources": [513, 514, 515, 516]
    },
    {
      "id": 117,
      "claim_summary_hr": "Ako je Mjesečeva 'manja gravitacija' ono što uzrokuje plimu, nemoguće je da nadvlada Zemljinu 87 puta veću gravitaciju, koja drži Mjesec u orbiti.",
      "claim_full_text_en": "Newton also theorized and it is now commonly taught that the Earth's ocean tides are caused by gravitational lunar attraction. [cite: 517] If the Moon is only 2,160 miles in diameter and [cite: 519] the Earth 8,000 miles, however, using their own math and \\"law,\\" it follows that the Earth is 87 times more massive and therefore the larger object should attract the smaller to it. [cite: 520] and not the other way around. If the Earth's greater gravity is what keeps the Moon in orbit, it is impossible for the Moon's lesser gravity to supersede the Earth's gravity, especially at Earth's sea-level, where its gravitational attraction would even further out-trump the Moon's. [cite: 521] And if the Moon's gravity truly did supersede the Earth's causing the tides to be drawn towards it, there should be nothing to stop them from continuing onwards and upwards towards their great attractor. [cite: 522] Earth [cite: 522] Moon [cite: 523]",
      "sources": [517, 518, 519, 520, 521, 522, 523]
    },
    {
      "id": 118,
      "claim_summary_hr": "Plime variraju i ne prate Mjesec (koji je ujednačen), a jezera i druge stajaće vode nemaju plimu, što je u suprotnosti s lunarnom gravitacijom.",
      "claim_full_text_en": "Furthermore, the velocity and path of the Moon are uniform and should therefore exert a uniform influence on the Earth's tides, when in actuality the Earth's tides vary greatly and do not follow the Moon. [cite: 524] Earth's lakes, ponds, marshes and other inland bodies of water also inexplicably remain forever outside the Moon's gravitational grasp! [cite: 525] If \\"gravity\\" was truly drawing Earth's oceans up to it, all lakes, ponds and other bodies of standing water should certainly have tides as well. [cite: 526]",
      "sources": [524, 525, 526]
    },
    {
      "id": 119,
      "claim_summary_hr": "Planeti su tisućama godina poznati kao 'zvijezde lutalice' i, gledani nepristranim okom ili teleskopom, pojavljuju se kao diskovi svjetlosti, a ne sferna 'terra firma'. NASA-ine slike su CGI.",
      "claim_full_text_en": "It is claimed that the other planets are spheres and so therefore Earth must also be a sphere. [cite: 527] Firstly, Earth is a \\"plane\\" not a \\"planet,\\" so the shape of these \\"planets\\" in the sky have no bearing on the shape of the Earth beneath our feet. [cite: 528] Secondly, these \\"planets\\" have been known for thousands of years around the world as the \\"wandering stars\\" since they differ from the other fixed stars in their relative motions only. [cite: 529] When looked at with an unprejudiced naked-eye or through a telescope, the fixed and wandering stars appear as luminous discs of light, NOT spherical terra firma. [cite: 530] The pictures and videos shown by NASA of spherical terra firma planets are all clearly fake computer- generated images, and NOT photographs. [cite: 531] Mars through NASA's [cite: 532] telescope [cite: 532] Mars through [cite: 533] everyone else's [cite: 533] telescope [cite: 533]",
      "sources": [527, 528, 529, 530, 531, 532, 533]
    },
    {
      "id": 120,
      "claim_summary_hr": "Etimologija riječi \\"planet\\" potječe od grčke riječi za \\"lutajuće zvijezde\\", a \\"plane\\" dolazi od latinske riječi za \\"ravnu površinu\\".",
      "claim_full_text_en": "The etymology of the word \\"planet\\" actually comes from late Old English planete, from Old French planete (Modern French planète), from [cite: 535] Greek planetes, from (asteres) planetai \\"wandering (stars),\\" from planasthai \\"to wander,\\" of unknown origin, possibly from PIE *pele \\"flat, to spread\\" or notion of \\"spread out.\\" [cite: 535] And Plane (n) \\"flat surface,\\" c. 1600, from Latin planum \\"flat surface, plane, level, plain, clear.\\" [cite: 536] They just added a \\"t\\" to our Earth plane and everyone bought it. [cite: 537]",
      "sources": [534, 535, 536, 537]
    },
    {
      "id": 121,
      "claim_summary_hr": "Sunce i Mjesec izgledaju kao jednako velike i jednako udaljene kružnice, ali NASA tvrdi da je Sunce 400 puta veće i 400 puta udaljenije. Oslanjanje na vlastita osjetila je suprotno od astronomije.",
      "claim_full_text_en": "When you observe the Sun and Moon you see two equally-sized equidistant circles tracing similar paths at similar speeds around a flat, stationary Earth. [cite: 538] The \\"experts\\" at NASA, however, claim your common sense every day experience is false on all counts! [cite: 539] To begin with, they say the Earth is not flat but a big ball; [cite: 540] not stationary but spinning around 19 miles per second; they say the Sun does not revolve around the Earth as it appears, but Earth revolves around the Sun; [cite: 542] the Moon, on the other hand, does revolve around the Earth, though not East to West as it appears, rather West to East; [cite: 543] and the Sun is actually 400 times larger than the Moon and 400 times farther away! [cite: 544] You can clearly see they are the same size and distance, you can see the Earth is flat, you can feel the Earth is stationary, but according to the gospel of modern astronomy, you are wrong and a simpleton worthy of endless ridicule if you dare to trust your own eyes and experience. [cite: 544] Moon [cite: 545] Sun [cite: 546] Appear Almost Same Size [cite: 547]",
      "sources": [538, 539, 540, 541, 542, 543, 544, 545, 546, 547]
    },
    {
      "id": 122,
      "claim_summary_hr": "Allen Daves tvrdi da bi teorija o nepomičnoj Zemlji bila normalna da nije vladinog/NASA-inog narativa; teorija o Zemlji koja se vrti velikom brzinom je apsurdna bez dokaza.",
      "claim_full_text_en": "Quoting Allen Daves, \\"If the Government or NASA had said to you that the Earth is stationary, imagine that. And then imagine we are trying to convince people that 'no, no it's not stationary, it's moving forward at 32 times rifle bullet speed and spinning at 1,000 miles per hour.' [cite: 549] We would be laughed at! We would have so many people telling us 'you are crazy, the Earth is not moving! We would be ridiculed for having no scientific backing for this convoluted moving Earth theory. And not only that but then people would say, 'oh then how do you explain a fixed, calm atmosphere and the Sun's observable movement, how do you explain that?' [cite: 550] Imagine saying to people, 'no, no, the atmosphere is moving also but is somehow magically velcroed to the moving-Earth. The reason is not simply because the Earth is stationary.' [cite: 551] So what we are actually doing is what makes sense. We are saying that the moving- Earth theory is nonsense. The stationary-Earth theory makes sense and we are being ridiculed. You've got to picture it being the other way around to realize just how RIDICULOUS this situation is. This theory from the [cite: 552] Government and NASA that the Earth is rotating and orbiting and leaning over and wobbling is absolute nonsense and yet people are clinging to it, tightly, like a teddy bear. [cite: 553] They just can't bring themselves to face the possibility that the Earth is stationary though ALL the evidence shows it: we feel no movement, the atmosphere hasn't been blown away, we see the Sun move from East-to- West, everything can be explained by a motionless Earth without bringing in all these assumptions to cover up previous assumptions gone bad.\\" [cite: 553]",
      "sources": [548, 549, 550, 551, 552, 553]
    },
    {
      "id": 123,
      "claim_summary_hr": "Astronomski podaci o udaljenosti Sunca drastično su se mijenjali kroz povijest, dok su ravnozemljaši izračunali da su Sunce i Mjesec oko 32 milje promjera i samo nekoliko tisuća milja udaljeni.",
      "claim_full_text_en": "Heliocentrists' astronomical figures always sound perfectly precise, but they have historically been notorious for regularly and drastically changing them to suit their various models. [cite: 554] For instance, in his time Copernicus calculated the Sun's distance from Earth to be 3,391,200 miles. [cite: 555] The next century Johannes Kepler decided it was actually 12,376,800 miles away. [cite: 556] Issac Newton once said, \\"It matters not whether we reckon it 28 or 54 million miles distant for either would do just as well!\\" How scientific!? Benjamin Martin calculated between 81 and 82 million miles, Thomas Dilworth claimed 93,726,900 miles, John Hind stated positively 95,298,260 miles, Benjamin Gould said more than 96 million miles, and Christian Mayer thought it was more than 104 million! [cite: 558] Flat-Earthers throughout the ages, conversely, have used sextants and plane trigonometry to make such calculations and found the Sun and Moon both to be only about 32 miles in diameter and less than a few thousand miles from Earth. [cite: 559]",
      "sources": [554, 555, 556, 557, 558, 559]
    },
    {
      "id": 124,
      "claim_summary_hr": "Snimke balona iznad oblaka pokazuju jasnu \\"hot-spot\\" refleksiju izravno ispod Sunca, što dokazuje da Sunce nije milijunima milja daleko.",
      "claim_full_text_en": "Amateur balloon footage taken above the clouds has provided stunning visual proof that the Sun cannot be millions of miles away. [cite: 567] In several shots you can see a clear hot-spot reflecting on the clouds directly below the Sun's spotlight-like influence. [cite: 568] If the Sun were actually millions of miles away such a small, localized hot-spot could not occur. [cite: 569] The Sun is clearly NOT 93 million miles away. You can see a hot- spot directly underneath it, proving it is very close. [cite: 560]",
      "sources": [567, 568, 569, 560]
    },
    {
      "id": 125,
      "claim_summary_hr": "Zrake Sunca koje se vide kroz oblake konvergiraju u točku iznad oblaka, što dokazuje da Sunce nije udaljeno milijunima milja, već je relativno blizu Zemlje.",
      "claim_full_text_en": "Another proof the Sun is not millions of miles away is found by tracing the angle of sun-rays back to their source above the clouds. [cite: 561] There are thousands of pictures showing how sunlight comes down through cloud-cover at a variance of converging angles. [cite: 562] The area of convergence is of course the Sun, and is clearly NOT millions of miles away, but rather relatively close to Earth just above the clouds. [cite: 563] ESSENTIAL PARALLEL [cite: 564] SUNNYS [cite: 564] How does the above do these below? [cite: 565] Answer: 30 miles wide, 3000 miles away [cite: 566]",
      "sources": [561, 562, 563, 564, 565, 566]
    },
    {
      "id": 126,
      "claim_summary_hr": "Heliocentrični model ne objašnjava godišnja doba: Zemlja je navodno najbliže Suncu u siječnju (zima) i najdalje u srpnju (ljeto). Ravna Zemlja i Sunčev krug objašnjavaju godišnje doba.",
      "claim_full_text_en": "The Sun's annual journey from tropic to tropic, solstice to solstice, is what determines the length and character of days, nights and seasons. [cite: 570] This is why equatorial regions experience almost year-round summer and heat while higher latitudes North and especially South experience more distinct seasons with harsh winters. [cite: 571] The heliocentric model claims seasons change based on the ball- Earth's alleged \\"axial tilt\\" and \\"elliptical orbit\\" around the Sun, yet their flawed current model places us closest to the Sun (91,400,000 miles) in January when its actually winter, and farthest from the Sun (94,500,000 miles) in July when its actually summer throughout most of the Earth. [cite: 572] Autumn Equinox. [cite: 573] (Sept 22) [cite: 573] 90 Days [cite: 574] Winter Solstice [cite: 575] (Dec 22) [cite: 575] 89 Days [cite: 576] A1 [cite: 577] Spring Equinox [cite: 578] (March 21) [cite: 578] 92 Days [cite: 579] AZ [cite: 580] 94 Days [cite: 581] Summer Solstice [cite: 582] (June 21) [cite: 582]",
      "sources": [570, 571, 572, 573, 574, 575, 576, 577, 578, 579, 580, 581, 582]
    },
    {
      "id": 127,
      "claim_summary_hr": "Odsjaj Sunca i Mjeseca na vodi uvijek tvori savršeno ravnu liniju od horizonta do promatrača, što dokazuje da Zemlja nije kugla (jer se svjetlost ne bi mogla zakriviti preko kugle).",
      "claim_full_text_en": "The fact that the Sun and Moon's reflections on water always form a straight line path from the horizon to the observer proves the Earth is not a ball. [cite: 583] If Earth's surface was curved it would be impossible for the reflected light to curve over the ball from horizon to observer. [cite: 584]",
      "sources": [583, 584]
    },
    {
      "id": 128,
      "claim_summary_hr": "Stoljetni kameni sunčani i mjesečevi satovi i dalje savršeno točno pokazuju vrijeme; to bi bilo nemoguće ako bi se Zemlja, Sunce i Mjesec podvrgavali svim kontradiktornim kretanjima moderne astronomije.",
      "claim_full_text_en": "There are huge centuries-old stone sundials and moondials all over the world which still tell the time now down to the minute as perfectly as the day they were made. [cite: 585] If the Earth, Sun and Moon were truly subject to the number of contradictory revolving, rotating, wobbling and spiraling motions claimed by modern astronomy, it would be impossible for these monuments to so accurately tell time without constant adjustment. [cite: 586] 30 Beads Equal 90 Minutes [cite: 587] Bead Equals 3 Minutes [cite: 587]",
      "sources": [585, 586, 587]
    },
    {
      "id": 129,
      "claim_summary_hr": "William Carpenter pita zašto promatrači moraju fiksirati teleskope na čvrste kamene baze ako se Zemlja kreće 19 milja u sekundi, i navodi da se Polaris vidi kroz isti prozor cijele godine kao dokaz nepokretnosti.",
      "claim_full_text_en": "To quote William Carpenter, \\"Why, in the name of common sense, should observers have to fix their telescopes on solid stone bases so that they should not move a hair's- breadth, if the Earth on which they fix them moves at the rate of nineteen miles in a second? Indeed, to believe that 'six thousand million million million tons' is 'rolling, surging, flying, darting on through space for ever' with a velocity compared with which a shot from a cannon is a 'very slow coach,' with such unerring accuracy that a telescope fixed on granite pillars in an observatory [cite: 589] will not enable a lynx-eyed astronomer to detect a variation in its onward motion of the thousandth part of a hair's-breadth is to conceive a miracle compared with which all the miracles on record put together would sink into utter insignificance. Since we can, (in middle north latitudes), see the North Star, on looking out of a window that faces it and out of the very same corner of the very same pane of glass in the very same window all the year round, it is proof enough for any man in his senses that we have made no motion [cite: 590] at all and that the Earth is not a globe.\\" [cite: 590]",
      "sources": [588, 589, 590]
    },
    {
      "id": 130,
      "claim_summary_hr": "Eksperiment s paralelnim cijevima na razmaku od jednog metra, usmjerenim na fiksnu zvijezdu, pokazao je da je potrebno blago naginjanje druge cijevi; nakon 6 mjeseci (milijuni milja orbite) nije bilo potrebno dodatno naginjanje, što dokazuje da se Zemlja nije pomaknula.",
      "claim_full_text_en": "From \\"Earth Not a Globe!\\" by Samuel Rowbotham, \\"Take two carefully-bored metallic tubes, not less than six feet in length, and place them one yard asunder, on the opposite sides of a wooden frame, or a solid block of wood or stone: so adjust them that their centres or axes of vision shall be perfectly parallel to each other. Now, direct them to the plane of some notable fixed star, a few seconds previous to its meridian time. Let an observer be stationed at each tube and the moment the star appears in the first tube let a loud [cite: 592] knock or other signal be given, to be repeated by the observer at the second tube when he first sees the same star. A distinct period of time will elapse between the signals given. The signals will follow each other in very rapid succession, but still, the time between is sufficient to show that the same star is not visible at the same moment by two parallel lines of sight when only one yard asunder. A slight inclination of the second tube towards the first tube would be required for the star to be seen through both tubes at the [cite: 593] same instant. Let the tubes remain in their position for six months; [cite: 593] at the end of which time the same observation or experiment will produce the same results--the star will be visible at the same meridian time, without the slightest alteration being required in the direction of the tubes: from which it is concluded that if the earth had moved one single yard in an orbit through space, there would at least be observed the slight inclination of the tube which the difference in position of one yard had previously required. [cite: 594] But as no such difference in the direction of the tube is required, the conclusion is unavoidable, that in six months a given meridian upon the earth's surface does not move a single yard, and therefore, that the earth has not the slightest degree of orbital motion.\\" [cite: 595]",
      "sources": [591, 592, 593, 594, 595]
    },
    {
      "id": 131,
      "claim_summary_hr": "Mjesec nije čvrsto, sferično tijelo koje reflektira svjetlost Sunca; on je transparentan i emitira vlastitu jedinstvenu, hladnu svjetlost.",
      "claim_full_text_en": "NASA and modern astronomy maintain that the Moon is a solid, spherical, Earth-like habitation which man has actually flown to and set foot on. [cite: 596] They claim the Moon is a non-luminescent planetoid which receives and reflects all its light from the Sun. [cite: 597] The reality is, however, that the Moon is observably not a solid body, it is clearly circular, but not spherical, and not in any way an Earth-like planetoid which humans could set foot on. [cite: 598] In fact, the Moon has been proven largely transparent and completely self-luminescent, shining with its own unique light. [cite: 599]",
      "sources": [596, 597, 598, 599]
    },
    {
      "id": 132,
      "claim_summary_hr": "Sunčeva svjetlost je topla, sušeća i konzervirajuća, dok je Mjesečeva svjetlost hladna, vlažna i truležna, što dokazuje da imaju različita, suprotna svojstva.",
      "claim_full_text_en": "The Sun's light is golden, warm, drying, preservative and antiseptic, while the Moon's light is silver, cool, damp, putrefying and septic. [cite: 600] The Sun's rays decrease the combustion of a bonfire, while the Moon's rays increase combustion. [cite: 601] Plant and animal substances exposed to sunlight quickly dry, shrink, coagulate, and lose the tendency to decompose and putrify; [cite: 602] grapes and other fruits become solid, partially candied and preserved like raisins, dates, and prunes; [cite: 603] animal flesh coagulates, loses its volatile gaseous constituents, becomes firm, dry, and slow to decay. [cite: 604] When exposed to moonlight, however, plant and animal substances tend to show symptoms of putrefaction and decay. [cite: 605] This proves that Sun and Moon light are different, unique, and opposites as they are in the geocentric flat model. [cite: 606]",
      "sources": [600, 601, 602, 603, 604, 605, 606]
    },
    {
      "id": 133,
      "claim_summary_hr": "Termometar na direktnoj Mjesečevoj svjetlosti očitava nižu temperaturu nego onaj u sjeni (Mjesec hladi), dok Sunce zagrijava, što pokazuje da imaju različita svojstva.",
      "claim_full_text_en": "In direct sunlight a thermometer will read higher than another thermometer placed in the shade, but in full, direct moonlight a thermometer will read lower than another placed in the shade. [cite: 607] If the Sun's light is collected in a large lens and thrown to a focus point it can create significant heat, while the Moon's light collected similarly creates no heat. [cite: 608] In the \\"Lancet Medical Journal,\\" from March 14th, 1856, particulars are given of several experiments which proved the Moon's rays when concentrated can actually reduce the temperature upon a thermometer more than eight degrees. [cite: 609] So sunlight and moonlight clearly have altogether different properties. [cite: 610]",
      "sources": [607, 608, 609, 610]
    },
    {
      "id": 134,
      "claim_summary_hr": "Mjesec ne može biti sferno tijelo i reflektor Sunčeve svjetlosti istovremeno, jer bi konveksna površina Mjeseca uzrokovala da zrake svjetlosti nemaju kut upada, što rezultira nultom refleksijom.",
      "claim_full_text_en": "Furthermore the Moon itself cannot physically be both a spherical body and a reflector of the Sun's light. [cite: 611] Reflectors must be flat or concave for light rays to have any angle of incidence; [cite: 612] If a reflector's surface is convex then every ray of light points in a direct line with the radius perpendicular to the surface resulting in no reflection. [cite: 613]",
      "sources": [611, 612, 613]
    },
    {
      "id": 135,
      "claim_summary_hr": "Mjesec je navodno transparentan; plavo nebo se vidi kroz njega danju, a zvijezde se povremeno vide kroz njegovu površinu noću, što je u suprotnosti s heliocentičnim modelom.",
      "claim_full_text_en": "Not only is the Moon clearly self-luminescent, shining its own unique light, but it is also largely transparent. [cite: 614] When the waxing or waning Moon is visible during the day it is possible to see the blue sky right through the Moon. [cite: 615] And on a clear night, during a waxing or waning cycle, it is even possible to occasionally see stars and \\"planets\\" directly through the surface of the Moon! [cite: 616] The Royal Astronomical Society has on record many such occurrences throughout history which all defy the heliocentric model. [cite: 617]",
      "sources": [614, 615, 616, 617]
    },
    {
      "id": 136,
      "claim_summary_hr": "Pomrčine su točno predviđane tisućama godina prije heliocentričnog modela, uključujući Ptolomeja u 1. stoljeću, na temelju ravne, stacionarne Zemlje, što dokazuje da predviđanje ne ovisi o obliku Zemlje.",
      "claim_full_text_en": "Many people think that modern astronomy's ability to accurately predict lunar and solar eclipses is a result and proof positive of the heliocentric theory of the universe. [cite: 618] The fact of the matter however is that eclipses have been accurately predicted by cultures worldwide for thousands of years before the \\"heliocentric ball-Earth\\" was even a glimmer in Copernicus imagination. [cite: 619] Ptolemy in the 1st century A.D. accurately predicted eclipses for six hundred years on the basis of a flat, stationary Earth with equal precision as anyone living today. [cite: 620] All the way back in 600 B.C. Thales accurately predicted an eclipse which ended the war between the Medes and Lydians. [cite: 621] Eclipses happen regularly with precision in 18 year cycles, so regardless of geocentric or heliocentric, flat or globe Earth cosmologies, eclipses can be accurately calculated independent of such factors. [cite: 622]",
      "sources": [618, 619, 620, 621, 622]
    },
    {
      "id": 137,
      "claim_summary_hr": "Mjesečeve pomrčine ne mogu biti uzrokovane Zemljinom sjenom jer su se događale i nastavljaju se događati dok su i Sunce i Mjesec istovremeno vidljivi iznad horizonta.",
      "claim_full_text_en": "Another assumption and supposed proof of Earth's shape, heliocentrists claim that lunar eclipses are caused by the shadow of the ball-Earth occulting the Moon. [cite: 623] They claim the Sun, Earth, and Moon spheres perfectly align like three billiard balls in a row so that the Sun's light casts the Earth's shadow onto the Moon. [cite: 624] Unfortunately for heliocentrists, this explanation is rendered completely invalid due to the fact that lunar eclipses have happened and continue to happen regularly when both the Sun and Moon are still visible together above the horizon! [cite: 625] For the Sun's light to be casting Earth's shadow onto the Moon, the three bodies must be aligned in a straight 180 degree syzygy, but as early as the time of Pliny, there are records of lunar [cite: 627] eclipses happening while both the Sun and Moon are visible in the sky. [cite: 628] Therefore the eclipsor of the Moon cannot be the Earth/Earth's shadow and some other explanation must be sought. [cite: 628] Sun [cite: 629] Earth [cite: 630] Moon [cite: 631] rotate clockwise and sometimes counter-clockwise, [cite: 632] sometimes they fail to rotate and sometimes they rotate far too much. The behavior of the pendulum actually depends on 1) the initial force beginning its swing and, 2) the ball- and-socket joint used which most-readily facilitates circular motion over any other. [cite: 633] The supposed rotation of the Earth is completely inconsequential and irrelevant to the pendulum's swing. [cite: 634] If the alleged constant rotation of the Earth affected pendulums in any way, then there should be no need to manually start pendulums in motion. [cite: 635] If the Earth's diurnal rotation caused the 360 degree uniform diurnal rotation of pendulums, then there should not exist a stationary pendulum anywhere on Earth! [cite: 636]",
      "sources": [623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633, 634, 635, 636]
    },
    {
      "id": 138,
      "claim_summary_hr": "Fenomen nestanka trupa broda ispod horizonta pri udaljavanju objašnjava se Zakonom perspektive na ravnim površinama (donji dio objekata nestaje prvi), ne zakrivljenom vodom.",
      "claim_full_text_en": "Another favorite \\"proof of ball-Earthers is the appearance from an observer on shore of ships' hulls being obfuscated by the water and disappearing from view when sailing away towards the horizon. Their claim is that ships hulls disappear before their mast-heads because the ship is beginning its declination around the convex curvature of the ball-Earth. Once again, however, their hasty conclusion is drawn from a faulty premise, namely that only on a ball- Earth could this phenomenon occur. The fact of the matter is that the Law of Perspective on plane surfaces dictates and necessitates the exact same occurrence. [cite: 638] For example a girl wearing a dress walking away towards the horizon will appear to sink into the Earth the farther away she walks. Her feet will disappear from view first and the distance between the ground and the bottom of her dress will gradually diminish until after about half a mile it seems like her dress is touching the ground as she walks on invisible legs. [cite: 639] Such is the case on plane surfaces, the lowest parts of objects receding from a given point of observation necessarily disappear before the highest. [cite: 640] B [cite: 640] AE [cite: 644] C [cite: 645] D [cite: 646]",
      "sources": [637, 638, 639, 640, 644, 645, 646]
    },
    {
      "id": 139,
      "claim_summary_hr": "Teleskopom se može ponovno vidjeti cijeli brod (uključujući trup) nakon što je \\"nestao\\" s golim okom, što dokazuje da je nestanak uzrokovan Zakonom perspektive, a ne zakrivljenošću vode.",
      "claim_full_text_en": "Not only is the disappearance of ship's hulls explained by the Law of Perspective on flat surfaces, it is proven undeniably true with the aid of a good telescope. [cite: 646] If you watch a ship sailing away into the horizon with the naked eye until its hull has completely disappeared from view under the supposed \\"curvature of the Earth,\\" then look through a telescope, you will notice the entire ship quickly zooms back into view, hull and all, proving that the disappearance was caused by the Law of Perspective, not by a wall of curved water! [cite: 647] This also proves that the horizon is simply the vanishing line of perspective from your point of view, NOT the alleged \\"curvature\\" of Earth. [cite: 648]",
      "sources": [646, 647, 648]
    },
    {
      "id": 140,
      "claim_summary_hr": "Foucaultova njihala ne rotiraju uniformno i njihovo kretanje ovisi o početnoj sili i kuglastom zglobu; rotacija Zemlje je nebitna.",
      "claim_full_text_en": "Foucault's Pendulums are often quoted as proof of a rotating Earth but upon closer investigation prove the opposite. [cite: 649] To begin with, Foucault's pendulums do not uniformly swing in any one direction. Sometimes they [cite: 632] rotate clockwise and sometimes counter-clockwise, sometimes they fail to rotate and sometimes they rotate far too much. [cite: 632] The behavior of the pendulum actually depends on 1) the initial force beginning its swing and, 2) the ball- and-socket joint used which most-readily facilitates circular motion over any other. [cite: 633] The supposed rotation of the Earth is completely inconsequential and irrelevant to the pendulum's swing. [cite: 634] If the alleged constant rotation of the Earth affected pendulums in any way, then there should be no need to manually start pendulums in motion. [cite: 635] If the Earth's diurnal rotation caused the 360 degree uniform diurnal rotation of pendulums, then there should not exist a stationary pendulum anywhere on Earth! [cite: 636]",
      "sources": [649, 632, 633, 634, 635, 636]
    },
    {
      "id": 141,
      "claim_summary_hr": "\\"Coriolisov efekt\\" navodno uzrokuje da voda u sudoperima/WC-ima spina suprotno u sjevernoj/južnoj hemisferi, ali u stvarnosti spin ovisi o obliku posude i kutu ulaska vode, ne o rotaciji Zemlje.",
      "claim_full_text_en": "The \\"Coriolis Effect\\" is often said to cause sinks and toilet bowls in the Northern Hemisphere to drain spinning in one direction while in the Southern Hemisphere causing them to spin the opposite way, thus providing proof of the spinning ball-Earth. [cite: 641] Once again, however, just like Foucault's Pendulums spinning either which way, sinks and toilets in the Northern and Southern hemispheres do not consistently spin in any one direction! [cite: 642] Sinks and toilets in the very same household are often found to spin opposite directions, depending entirely upon the shape of the basin and the angle of the water's entry, not the supposed rotation of the Earth. [cite: 643]",
      "sources": [641, 642, 643]
    },
    {
      "id": 142,
      "claim_summary_hr": "Nemoguće je teleskopom vidjeti preko oceana zbog vlage i gustoće zraka, ali je moguće vidjeti mnogo više na ravnoj Zemlji nego što bi bilo moguće na kugli.",
      "claim_full_text_en": "People claim that if the Earth were flat, they should be able to use a telescope and see clear across the oceans! [cite: 651] This is absurd, however, as the air is full of precipitation especially over the oceans, and especially at the lowest, densest layer of atmosphere is NOT transparent. [cite: 652] Picture the blurry haze over roads on hot, humid days. [cite: 653] Even the best telescope will blur out long before you could see across an ocean. [cite: 654] You can, however, use a telescope to zoom in [cite: 656] MUCH more of our flat Earth than would be possible on a ball 25,000 miles in circumference. [cite: 656]",
      "sources": [651, 652, 653, 654, 655, 656]
    },
    {
      "id": 143,
      "claim_summary_hr": "Da je Sunce 93 milijuna milja daleko, prijelaz iz dana u noć bio bi trenutačan; budući da je blizu i sja kao reflektor, svjetlost se postupno gasi izvan horizonta, što rezultira sporim prijelazom.",
      "claim_full_text_en": "People claim that if the Earth were flat, with the Sun circling over and around us, we should be able to see the Sun from everywhere all over the Earth, and there should be daylight even at night-time. [cite: 657] Since the Sun is NOT 93 million miles away but rather just a few thousand and shining down like a spotlight, once it has moved significantly far enough away from your location it becomes invisible beyond the horizon and daylight slowly fades until it completely disappears. [cite: 658] If the Sun were 93 million miles away and the Earth a spinning ball, the transition from daylight to night would instead be almost instantaneous as you passed the terminator line. [cite: 659]",
      "sources": [657, 658, 659]
    },
    {
      "id": 144,
      "claim_summary_hr": "Navodno naopako pojavljivanje Mjeseca na južnoj hemisferi je optička varka; time-lapse snimke pokazuju da se Mjesec okreće u smjeru kazaljke na satu kao kotač, ovisno o lokaciji i vremenu snimanja.",
      "claim_full_text_en": "Pictures of the Moon appearing upside-down in the Southern hemisphere and right-side up in the North are often cited as proof of the ball-Earth, but once again, upon closer inspection, provide another proof of the flat model. [cite: 666] In fact, time-lapse photography shows the Moon itself turns clockwise like a wheel as it circles over and around the Earth. [cite: 667] You can find pictures of the Moon at 360 degrees of various inclination from all over the Earth simply depending on where and when the picture was taken. [cite: 668] 6:52am [cite: 662] 7:32am [cite: 663] 8:33am [cite: 664] 9:33am [cite: 665] Northern Hemisphere [cite: 674] Southern Hemisphere [cite: 675]",
      "sources": [666, 667, 668, 662, 663, 664, 665, 674, 675]
    },
    {
      "id": 145,
      "claim_summary_hr": "Ako bi Mjesec bio kugla, promatrači na Antarktiku i ekvatoru bi vidjeli različite strane (lice) Mjeseca, ali to nije slučaj, vide isto lice, što dokazuje da je Mjesec disk.",
      "claim_full_text_en": "Heliocentrists believe the Moon is a ball, even though its appearance is clearly that of a flat luminous disc. [cite: 676] We only ever see the same one face (albeit at various inclinations) of the Moon, yet it is claimed that there is another \\"dark side of the Moon\\" which remains hidden. [cite: 677] NASA states the Moon spins opposite the spin of the Earth [cite: 678] in such a perfectly synchronized way that the motions cancel each other out so we will conveniently never be able to observe the supposed dark-side of the Moon outside of their terrible fake CGI images. [cite: 660] The fact of the matter is, however, if the Moon were a sphere, observers in Antarctica would see a different face from those at the equator, yet they do not just the same flat face rotated at various degrees. [cite: 661]",
      "sources": [676, 677, 678, 660, 661]
    },
    {
      "id": 146,
      "claim_summary_hr": "Mjesec orbitira oko Zemlje svakih 25 sati (jedan dan), ne svakih 28 dana, prateći put Sunca od tropika do tropika.",
      "claim_full_text_en": "The ball-Earth model claims the Moon orbits around the Earth once every 28 days, yet it is plain for anyone to see that the Moon orbits around the Earth every single day! [cite: 669] The Moon's orbit is slightly slower than the Sun's, but follows the Sun's same path from Tropic to Tropic, solstice to solstice, making a full circle over the Earth in just under 25 hours. [cite: 670]",
      "sources": [669, 670]
    },
    {
      "id": 147,
      "claim_summary_hr": "Tvrdnja da je Sunce 400 puta veće od Mjeseca i 400 puta udaljenije je neprirodna koincidencija; sextant mjerenja pokazuju da su jednake veličine i udaljenosti.",
      "claim_full_text_en": "The ball-Earth model claims the Sun is precisely 400 times larger than the Moon and 400 times further away from Earth making them \\"falsely\\" appear exactly the same size. [cite: 671] Once again, the ball model asks us to accept as coincidence something that cannot be explained other than by natural design. [cite: 672] The Sun and the Moon occupy the same amount of space in the sky and have been measured with sextants to be of equal size and equal distance, so claiming otherwise is against our eyes, experience, experiments and common sense. [cite: 673] Sun [cite: 679] Moon Earth [cite: 680]",
      "sources": [671, 672, 673, 679, 680]
    },
    {
      "id": 148,
      "claim_summary_hr": "Zvijezde dolaze do meridijana četiri minute ranije nego Sunce svakih 24 sata, što se objašnjava fiksnom Zemljom i ne objašnjava se teorijom rotacije/orbite.",
      "claim_full_text_en": "Quoting \\"Earth Not a Globe!\\" by Samuel Rowbotham, \\"It is found by observation that the stars come to the meridian about four minutes earlier every twenty-four hours than the sun, taking the solar time as the standard. This makes 120 minutes every thirty days, and twenty-four hours in the year. Hence all the constellations have passed before or in advance of the sun in that time. This is the simple fact as observed in nature, but the theory of rotundity and [cite: 682] motion on axes and in an orbit has no place for it. [cite: 683] Visible truth must be ignored, because this theory stands in the way, and prevents its votaries from understanding it.\\" [cite: 683]",
      "sources": [681, 682, 683]
    },
    {
      "id": 149,
      "claim_summary_hr": "Konstelacije ostaju fiksne tisućama godina; da se Zemlja kreće svim navodnim brzinama, svake noći bismo imali potpuno drugačije zvjezdano nebo.",
      "claim_full_text_en": "Throughout thousands of years the same constellations have remained fixed in their same patterns without moving out of position whatsoever. [cite: 684] If the Earth were a big ball spinning around a bigger Sun spinning around a bigger galaxy shooting off from the Biggest Bang as NASA claims, it is impossible that the constellations would remain so fixed. [cite: 685] Based on their model, we should, in fact, have an entirely different night sky every single night and never repeat exactly the same star pattern twice. [cite: 686]",
      "sources": [684, 685, 686]
    },
    {
      "id": 150,
      "claim_summary_hr": "Fotografije zvjezdanih tragova koji čine savršene krugove oko Polarisa moguće su sve do Tropika Raka, što je nemoguće na rotirajućoj kugli (gdje bi tragovi trebali biti vodoravni zbog brzine od 1000 mph).",
      "claim_full_text_en": "If Earth were a spinning ball it would be impossible to photograph star-trail time-lapses turning perfect circles around Polaris anywhere but the North Pole. [cite: 697] At all other vantage points the stars would be seen to travel more or less horizontally across the observer's horizon due to the alleged 1000mph motion beneath their feet. [cite: 698] In reality, however, Polaris's surrounding stars can always be photographed turning perfect circles around the central star all the way down to the Tropic of Capricorn. [cite: 699]",
      "sources": [697, 698, 699]
    },
    {
      "id": 151,
      "claim_summary_hr": "Ako bi se Zemlja rotirala i kretala svim brzinama koje astronomija tvrdi, zvjezdani tragovi ne bi mogli biti savršeni krugovi čak ni na Sjevernom polu, već bi bili nepravilno zakrivljeni.",
      "claim_full_text_en": "If Earth were a spinning ball revolving around the Sun it would actually be impossible for star-trail photos to show perfect circles even at the North Pole! [cite: 705] Since the Earth is also allegedly moving 67,000mph around the Sun, the Sun moving 500,000mph around the Milky Way, and the entire [cite: 706] galaxy going 670,000,000mph, these four contradictory motions would make star-trail time-lapses all show irregular curved lines. [cite: 687]",
      "sources": [705, 706, 687]
    },
    {
      "id": 152,
      "claim_summary_hr": "Država Kansas je topografskim istraživanjem proglašena \\"ravnijom od palačinke\\" (omjer ravnoće 0.9997 naspram 0.957 za palačinku).",
      "claim_full_text_en": "In 2003, three University Geography professors collaborated in an experiment to prove that the state of Kansas is indeed actually flatter than a pancake! [cite: 688] Using topigraphical geodetic surveys covering over 80,000 square miles it was determined that Kansas has a flatness ratio of 0.9997 over the entire state while the average pancake. [cite: 690] precisely measured using a confocal laser microscope comes in at 0.957, making Kansas thereby literally flatter than a pancake. [cite: 690] KANSAS [cite: 691] 200.000 [cite: 692] AX1200 [cite: 693] 10000 [cite: 694] LO [cite: 695] A PANCAKE [cite: 696] 420 [cite: 696]",
      "sources": [688, 689, 690, 691, 692, 693, 694, 695, 696]
    },
    {
      "id": 153,
      "claim_summary_hr": "Opisi rijeka kao što je Amazon (pad od samo 12 stopa na 700 milja) i La Plata (pad od jedne trideset i trećine inča po milji) dokazuju izuzetno ravne površine Zemlje.",
      "claim_full_text_en": "Quoting Reverend Thomas Milner's \\"Atlas of Physical Geography,\\" we find that, \\"Vast areas exhibit a perfectly dead level, scarcely a rise existing through 1,500 miles from the Carpathians to the Urals. South of the Baltic the country is so flat that a prevailing north wind will drive the waters of the Stattiner Haf into the mouth of the Oder, and give the river a backward flow 30 or 40 miles. The plains of Venezuela and New Granada, in South America chiefly on the left of the Orinoco, are termed Ilanos, or level fields. Often in the space of 270 [cite: 701] square miles the surface does not vary a single foot. The Amazon only falls 12 feet in the last 700 miles of its course; the La Plata has only a descent of one thirty-third of an inch a mile.\\" [cite: 702]",
      "sources": [700, 701, 702]
    },
    {
      "id": 154,
      "claim_summary_hr": "Snimka Red Bull skoka Felixa Baumgartnera pokazuje istu 'zakrivljenost' od razine tla do visine skoka, što dokazuje da je zakrivljenost efekt ribljeg oka (wide-angle) leće, dok unutarnja kamera pokazuje savršeno ravan horizont.",
      "claim_full_text_en": "The Felix Baumgartner Red Bull dive outside camera shows the same amount of \\"curvature of Earth\\" from surface-level to jump-height proving it to be a deceiving fish-eyed wide-angle lens, while the inside regular camera shows a perfectly flat horizon, eye level at 128,000 feet, which is only consistent with a flat plane. [cite: 702] Right Image = [cite: 703] Flat Horizon [cite: 703]",
      "sources": [702, 703]
    },
    {
      "id": 155,
      "claim_summary_hr": "Zakrivljenost viđena iz avionskih prozora je optička varka zbog zakrivljenog stakla i efekta ribljeg oka; činjenica da se horizont vidi u razini očiju na 35 000 stopa dokazuje ravnu Zemlju.",
      "claim_full_text_en": "Some people claim to have seen the curvature of the Earth out their airplane windows. [cite: 706] The glass used in all commercial airplanes, however, is curved to remain flush [cite: 708] with the fuselage. This creates a slight effect mixed with confirmation bias people mistake for being the alleged curvature of the Earth. [cite: 708] In actuality, the fact that you can see the horizon at eye-level at 35,000 feet out both port/starboard windows proves the Earth is flat. [cite: 709] If the Earth were a ball, no matter how big, the horizon would stay exactly where it was and you would have to look DOWN further and further to see the horizon at all. [cite: 710] Looking straight out the window at 35,000 feet you should see nothing but \\"outer-space\\" from the port and starboard windows, as the Earth/horizon are supposed to be BELOW you. [cite: 711] If they are visible at eye level outside both side windows, it's because the Earth is flat! [cite: 712] It's not about size but angles [cite: 715] Your angle to the earth would make it totally impossible [cite: 716] For you to see the horizon in the airplane window [cite: 716]",
      "sources": [706, 707, 708, 709, 710, 711, 712, 715, 716]
    },
    {
      "id": 156,
      "claim_summary_hr": "Zakrivljenost vidljiva na Go Pro i drugim snimkama s visine je izobličenje širokokutnih leća; nekorigirane snimke pokazuju savršeno ravan horizont.",
      "claim_full_text_en": "People also claim to see curvature in Go Pro or other high altitude camera footage of the horizon. [cite: 723] While it is true that the horizon often appears convex in such footage, it just as often appears concave or flat depending on the tilt/movement of the camera. [cite: 724] The effect is simply a distortion due to wide-angle lenses. [cite: 725] In lens-corrected and footage taken without wide-angle technology, all amateur high-altitude horizon shots appear perfectly flat. [cite: 726] Go Pro [cite: 727] Go Pro Lens Corrector [cite: 728]",
      "sources": [723, 724, 725, 726, 727, 728]
    },
    {
      "id": 157,
      "claim_summary_hr": "Da 'gravitacija' vuče atmosferu, zrak na ekvatoru bi se vrtio 1000 mph, a na srednjim širinama 500 mph, što ne bi dopuštalo avionima da lete nesmetano u bilo kojem smjeru.",
      "claim_full_text_en": "If \\"gravity\\" magically dragged the atmosphere along with the spinning ball Earth, that would mean the atmosphere near the equator would be spinning around at [cite: 730] over 1000mph, the atmosphere over the mid-latitudes would be spinning around 500mph, and gradually slower down to the poles where the atmosphere would be unaffected at 0mph. [cite: 713] In reality, however, the atmosphere at every point on Earth is equally unaffected by this alleged force, as it has never been measured or calculated and proven non-existent by the ability of airplanes to fly unabated in any direction without experiencing any such atmospheric changes. [cite: 714] 0 km/hr [cite: 717] 830 km/hr [cite: 717] 1,275 km/hr [cite: 718] 1,550 km/hr [cite: 719] 1,650 km/hr [cite: 720] 1,550 km/hr [cite: 721] 1,275 km/hr [cite: 722]",
      "sources": [729, 730, 713, 714, 717, 718, 719, 720, 721, 722]
    },
    {
      "id": 158,
      "claim_summary_hr": "Da se atmosfera vrti progresivno brže s visinom, kiša i vatromet bi padali kroz sve sporiji zrak, a baloni bi bili prisiljeni kretati se brže prema istoku kako se penju.",
      "claim_full_text_en": "If \\"gravity\\" magically dragged the atmosphere along with the spinning ball Earth, that would mean the higher the altitude, the faster the spinning atmosphere would have to be turning around the center of rotation. [cite: 730] In reality, however, if this were happening then rain and fireworks would behave entirely differently as they fell down through progressively slower and slower spinning atmosphere. [cite: 731] Hot-air balloons would also be forced steadily faster Eastwards as they ascended through the ever increasing atmospheric speeds. [cite: 732]",
      "sources": [730, 731, 732]
    },
    {
      "id": 159,
      "claim_summary_hr": "Atmosfera koja se vrti morala bi naglo završiti na nekoj visini kako bi se spojila s vakuumom svemira, što je filozofski nemoguće (vakuum pored nevakuuma).",
      "claim_full_text_en": "If there were progressively faster and faster spinning atmosphere the higher the altitude that would mean it would have to abruptly end at some key altitude where the fastest layer of gravitized spinning atmosphere meets the supposed non-gravitized non-spinning non-atmosphere of infinite vacuum space! [cite: 733] NASA has never mentioned what altitude this impossible feat allegedly happens, but it is easily philosophically refuted by the simple fact that vacuums cannot exist connected to non-vacuums while maintaining the properties of a vacuum not to mention, the effect such a transition would have on a rocket \\"space ship\\" would be disastrous. [cite: 734]",
      "sources": [733, 734]
    },
    {
      "id": 160,
      "claim_summary_hr": "Rakete ne mogu raditi u vakuumu svemira jer nemaju zrak protiv kojeg bi se potisnule, već bi se nekontrolirano okretale kao žiroskop.",
      "claim_full_text_en": "It is impossible for rockets or any type of jet propulsion engines to work in the alleged non-atmosphere of vacuum space because without air/atmosphere to push against there is nothing to propel the vehicle forwards. [cite: 735] Instead the rockets and shuttles would be sent spinning around their own axis uncontrollably in all directions like a gyroscope. [cite: 736] It would be impossible to fly to the Moon or go in any direction whatsoever, especially if \\"gravity\\" were real and constantly sucking you towards the closest densest body. [cite: 737]",
      "sources": [735, 736, 737]
    },
    {
      "id": 161,
      "claim_summary_hr": "Piloti ne moraju stalno prilagođavati visinu prema dolje kako bi ostali na zakrivljenoj Zemlji (inače bi odletjeli u svemir), što dokazuje da Zemlja nije kugla.",
      "claim_full_text_en": "If Earth were really a ball, there would be no reason to use rockets for flying into \\"outer-space\\" anyway because simply flying an airplane straight at any altitude for long enough should and would send you off into outer-space. [cite: 738] To prevent their airplanes from flying tangent to the ball-Earth, pilots would have to constantly course-correct downwards, or else within just a few hours the average commercial airliner traveling 500mph would find themselves lost in \\"outer-space.\\" [cite: 739] The fact that this never happens, artificial horizons remain level at pilot's desired altitudes and do NOT require constant downwards adjustments, proves the Earth is not a ball. [cite: 740]",
      "sources": [738, 739, 740]
    },
    {
      "id": 162,
      "claim_summary_hr": "Sva lansiranja raketa formiraju paraboličnu krivulju i padaju natrag na Zemlju; nema magične visine gdje rakete počnu \\"slobodno plutati\\" u svemiru.",
      "claim_full_text_en": "All NASA and other \\"space agencies\\" rocket launches never go straight up. [cite: 743] Every rocket forms a parabolic curve, peaks out, and inevitably starts falling back to Earth. [cite: 744] The rockets which are declared \\"successful\\" are those few which don't explode or start falling too soon but make it out of range of spectator view before crashing down into restricted waters and recovered. [cite: 745] There is no magic altitude where rockets or anything else can simply go up, up, up and then suddenly just start \\"free-floating\\" in space. [cite: 746] This is all a science-fiction illusion created by wires, green-screens, dark pools, some permed hair and Zero-G planes. [cite: 747]",
      "sources": [743, 744, 745, 746, 747]
    },
    {
      "id": 163,
      "claim_summary_hr": "NASA-ine snimke \\"svemirskih šetnji\\" prikazuju mjehuriće zraka, upotrebu scuba opreme i podvodnu obuku (Neutral Buoyancy Lab), što dokazuje da su snimke lažne i snimljene pod vodom.",
      "claim_full_text_en": "NASA and other space agencies have been caught time and again with air bubbles forming and floating off in their official \\"outer-space\\" footage. [cite: 753] Astronauts have also been caught using scuba-space-gear, kicking their legs to move, and astronaut Luca Parmitano even almost drowned when water started filling up his helmet while allegedly on a \\"space-walk.\\" [cite: 754] It is admitted that astronauts train for their [cite: 741] \\"space-walks\\" in under-water training facilities like NASA's \\"Neutral Buoyancy Lab,\\" but what is obvious from their \\"space bubbles,\\" and other blunders is that all official \\"space-walk\\" footage is also fake and filmed under-water. [cite: 741] SPACEWALK [cite: 742] I DON'T ALWAYS GO INTO OUTER SPACE [cite: 752] BUT WHEN I DO, IT'S [cite: 756] FROM INSIDE A NASA BATHTUB! [cite: 756]",
      "sources": [753, 754, 741, 742, 752, 756]
    },
    {
      "id": 164,
      "claim_summary_hr": "Analiza snimki \\"Međunarodne svemirske postaje\\" (ISS) pokazuje korištenje green-screena, pojasa i permed kose za postizanje efekta nulte gravitacije, slično snimkama aviona Zero-G.",
      "claim_full_text_en": "Analysis of many interior videos from the \\"International Space Station,\\" have shown the use of camera-tricks such as green-screens, harnesses and even wildly permed hair to achieve a zero-gravity type effect. [cite: 748] Footage of astronauts seemingly floating in the zero-gravity of their \\"space station\\" is indistinguishable from \\"vomit comet\\" Zero-G airplane footage. [cite: 749] By flying parabolic maneuvers this Zero-G floating effect can be achieved over and over again then edited together. [cite: 750] For longer uncut shots, NASA has been caught using simple wires and green screen technology. [cite: 751]",
      "sources": [748, 749, 750, 751]
    },
    {
      "id": 165,
      "claim_summary_hr": "ISS, viđen kroz zoom kamere, mijenja oblik i boju, pokazujući prizmatični efekt drona/holograma, a ne fizičke svemirske baze.",
      "claim_full_text_en": "NASA claims one can observe the International Space Station pass by overhead proving its existence, yet analysis of the \\"ISS\\" seen through zoom cameras proves it to be some type of hologram/drone, not a physical floating space- base. [cite: 757] As you can see in my documentary \\"ISS Hoax,\\" when zooming in/out, the \\"ISS\\" dramatically and impossibly changes shape and color, displaying a prismatic rainbow [cite: 759] effect until coming into focus much like an old television turning on/off. [cite: 759] Through a telescope you can see something that looks like this, [cite: 763] synched with the \\"ISS Tracker\\" website, claiming it to be the ISS. [cite: 763]",
      "sources": [757, 758, 759, 763]
    },
    {
      "id": 166,
      "claim_summary_hr": "Geostacionarni satelit je izum pisca znanstvene fantastike Arthura C. Clarkea; radio, TV i navigacijski sustavi su radili (i rade) pomoću zemaljskih tehnologija (optički kabeli, mobilni tornjevi, ionosferska propagacija) bez potrebe za satelitima.",
      "claim_full_text_en": "The \\"geostationary communications satellite\\" was first created by Freemason science-fiction writer Arthur C. Clarke and supposedly became science-fact just a decade later. [cite: 764] Before this, radio, television, and navigation systems like LORAN and DECCA were already well-established and worked fine using only ground-based technologies. [cite: 765] Nowadays huge fibre-optics cables connect the internet across oceans, gigantic cell towers triangulate GPS signals, and ionospheric propagation allows radio waves to be bounced all without the aid of the science-fiction best-seller known as \\"satellites.\\" [cite: 766] All Artist Impressions [cite: 767]",
      "sources": [764, 765, 766, 767]
    },
    {
      "id": 167,
      "claim_summary_hr": "Sateliti navodno plutaju u termosferi gdje je 4530°F; metali satelita imaju znatno niže točke taljenja (npr. aluminij 1221°F) i ne bi mogli preživjeti te temperature.",
      "claim_full_text_en": "Satellites are allegedly floating around in the thermosphere where temperatures are claimed to be upwards of 4,530 degrees Fahrenheit. [cite: 768] The metals used in satellites, however, such as aluminum, gold and titanium have melting points of 1,221, 1,948, and 3,034 degrees respectively, all far lower than they could possibly handle. [cite: 769]",
      "sources": [768, 769]
    },
    {
      "id": 168,
      "claim_summary_hr": "Satelitski telefoni imaju probleme s prijemom u ruralnim područjima (npr. Kazahstan) s malo mobilnih tornjeva, što ne bi trebalo biti problem da Zemlju okružuje 20 000+ satelita.",
      "claim_full_text_en": "So-called \\"satellite\\" phones have been found to have reception problems in countries like Kazakhstan with very few cell phone towers. [cite: 760] If the Earth were a ball with 20,000+ satellites surrounding, such blackouts should not regularly [cite: 762] occur in any rural countryside areas. [cite: 762]",
      "sources": [760, 761, 762]
    },
    {
      "id": 169,
      "claim_summary_hr": "\\"Satelitske\\" TV antene su gotovo uvijek usmjerene pod kutom od 45° prema najbližem zemaljskom repetitorskom tornju, a ne prema gore, što dokazuje da primaju zemaljske signale.",
      "claim_full_text_en": "So-called \\"satellite\\" TV dishes are almost always positioned at a 45 degree angle towards the nearest ground- based repeater tower. [cite: 770] If TV antennae were actually picking up signals from satellites 100+ miles in space, most TV dishes should be pointing more or less straight up to the sky. [cite: 771] The fact that \\"satellite\\" dishes are never pointing straight up and almost always positioned at a 45 degree angle proves they are picking up ground-based tower signals and not \\"outer-space satellites.\\" [cite: 772]",
      "sources": [770, 771, 772]
    },
    {
      "id": 170,
      "claim_summary_hr": "Nemoguće je vidjeti satelite golim okom (manji od autobusa na 100+ milja); oni koji ih \\"vide\\" teleskopom opisuju samo pokretna svjetla.",
      "claim_full_text_en": "People even claim to see satellites with their naked eyes, but this is ridiculous considering they are smaller than a bus and allegedly 100+ miles away; [cite: 774] It is impossible to see anything so small that far away. [cite: 775] Even using telescopes, no one claims to discern the shape of satellites but rather describes seeing passing moving lights, which could easily be any number of things from airplanes to drones to shooting stars or other unidentified flying objects. [cite: 775]",
      "sources": [773, 774, 775]
    },
    {
      "id": 171,
      "claim_summary_hr": "NASA-ine \\"fotografije\\" Zemlje su priznati \\"kompozitni (složeni) slike, uređene u Photoshopu\\", a ne stvarne satelitske fotografije.",
      "claim_full_text_en": "NASA claims there are upwards of 20,000 satellites floating around Earth's upper-atmosphere sending us radio, television, GPS, and taking pictures of the planet. [cite: 776] All these supposed satellite pictures, however, are admittedly \\"composite images, edited in photoshop!\\" [cite: 777] They claim to receive \\"ribbons of imagery\\" from satellites which must then be spliced together to create composite images of the Earth, all of which are clearly CGI and not photographs. [cite: 778] If Earth were truly a ball with 20,000 satellites orbiting, it would be a simple matter to mount a camera and take some real photographs. [cite: 779] The fact that no real satellite photographs of the supposed ball Earth exist in favor of NASA's [cite: 781] \\"ribbons of composite CG imagery,\\" is further proof we are not being told the truth. [cite: 782]",
      "sources": [776, 777, 778, 779, 780, 781, 782]
    },
    {
      "id": 172,
      "claim_summary_hr": "U NASA-inoj time-lapse snimci Zemlje (\\"Galileo\\") oblaci su prikazani kao nepomični i nepromjenjivi tijekom 24+ sata, što je nemoguće.",
      "claim_full_text_en": "If you pick any cloud in the sky and watch for several minutes, two things will happen: the clouds will move and they will morph gradually changing shape. [cite: 782] In official NASA footage of the spinning ball Earth, such as the \\"Galileo\\" time-lapse video however, clouds are constantly shown for 24+ hours at a time and not moving or morphing whatsoever! [cite: 783] This is completely impossible, further proof [cite: 785] that NASA produces fake CGI videos, and further evidence that Earth is not a spinning ball. [cite: 785]",
      "sources": [782, 783, 784, 785]
    },
    {
      "id": 173,
      "claim_summary_hr": "NASA-ine slike Zemlje pokazuju nekoliko točnih duplikata oblaka (kao otisci prstiju), što je dokaz da su oblaci kopirani i zalijepljeni u računalnom programu (CGI fakes).",
      "claim_full_text_en": "NASA has several alleged photographs of the ball- Earth which show several exact duplicate cloud patterns! [cite: 801] The likelihood of having two or three clouds of the exact same shape in the same picture is as likely as finding two or three people with exactly the same fingerprints. [cite: 802] In fact it is solid proof that the clouds were copied and pasted in a computer program and that such pictures showing a ball- shaped Earth are fakes. [cite: 803]",
      "sources": [801, 802, 803]
    },
    {
      "id": 174,
      "claim_summary_hr": "NASA-ini grafički umjetnici postavljali su lica, zmajeve, pa čak i riječ \\"SEX\\" u oblake na svojim slikama Zemlje i Disneyeve figure (\\"Pluto\\") na slikama Plutona, što je očita prijevara.",
      "claim_full_text_en": "NASA graphics artists have placed things like faces, dragons, and even the word \\"SEX\\" into cloud patterns over their various ball-Earth pictures. [cite: 810] Their recent 2015 Pluto pictures even clearly have a picture of Disney's \\"Pluto\\" the dog layered into the background. [cite: 811] Such blatant fraud goes unnoticed by the hypnotized masses, but provides further proof of the illegitimacy of NASA and their spinning ball planet mythos. [cite: 812]",
      "sources": [810, 811, 812]
    },
    {
      "id": 175,
      "claim_summary_hr": "Profesionalni foto-analitičari pronašli su nepobitne dokaze računalnog uređivanja, poput pravokutnih rezova i nepodudarnosti pozadine, u NASA-inim slikama Zemlje navodno snimljenim s Mjeseca.",
      "claim_full_text_en": "Professional photo-analysts have dissected several NASA images of the ball-Earth and found undeniable proof of computer editing. [cite: 788] For example, images of the Earth allegedly taken from the Moon have proven to be copied and pasted in, as evidenced by rectangular cuts found in the black background around the \\"Earth\\" by adjusting brightness and contrast levels. [cite: 789] If they were truly on the Moon and Earth was truly a ball, there would be no need to fake such pictures. [cite: 790] 1975 [cite: 791] 2015 [cite: 792] 2007 [cite: 793] 1997 [cite: 794] AKX7-134-30471 [cite: 795] 2007 [cite: 796] 2013 [cite: 797] 2012 [cite: 798] 2002 [cite: 799] \\"ALL IMADU ARE OFICIAL NASA PICTURES OF EARTH AS RELEASED THROUGH THE MAINSTREAM MEDIA OUTLETS AND MAJOR NEWS AGENCE OF THE WURLE [cite: 800] QUESTIONSFW BAMERICA WHAT CODUR ARE THE ICLANG, AND THE LAND WHY IS THERE NEVER ANY REAL THE EARTH SPINNING [cite: 800] ONLY STILLE WHY ARE [cite: 800] YOU REALLY RELIEVE THIS IS WHERE YOU WET DO YOU ACTUALLY TRIOTT MASAY [cite: 800] Gradual remount of hues comprising black revealed [cite: 804] that the black around the earth did not match the [cite: 804] black in the host photo, exposing a ligister rectanglel [cite: 804] Computer [cite: 805] shows [cite: 806] that earth [cite: 807] is pasted [cite: 807] into [cite: 807] photo! [cite: 807]",
      "sources": [788, 789, 790, 791, 792, 793, 794, 795, 796, 797, 798, 799, 800, 804, 805, 806, 807]
    },
    {
      "id": 176,
      "claim_summary_hr": "NASA-ine slike Zemlje drastično se razlikuju po bojama i veličini kontinenata (npr. Amerika), što dokazuje da su sve slike lažne.",
      "claim_full_text_en": "When NASA's images of the ball-Earth are compared with one another the coloration of the land/oceans and relative size of the continents are consistently so drastically different from one another as to prove beyond any reasonable doubt that the pictures are all fake. [cite: 808] How Big is America.... [cite: 809] 2007 [cite: 813] 2012 [cite: 814] \\"Photos\\" courtesy of NASA. [cite: 815]",
      "sources": [808, 809, 813, 814, 815]
    },
    {
      "id": 177,
      "claim_summary_hr": "Dokumentarac \\"A Funny Thing Happened on the Way to the Moon\\" prikazuje službene snimke Apolla 11 gdje astronauti koriste folije i trikove s kamerom kako bi lažirali snimke okrugle Zemlje kroz kružni prozor u kabini.",
      "claim_full_text_en": "In the documentary \\"A Funny Thing Happened on the Way to the Moon,\\" you can watch official leaked NASA footage showing Apollo 11 astronauts Buzz Aldrin, Neil Armstrong and Michael Collins, for almost an hour, using transparencies and camera-tricks to fake shots of a round Earth! [cite: 816] They communicate over audio with control in Houston about how to accurately stage the shot, and someone keeps prompting them on how to effectively manipulate the camera to achieve the desired effect. [cite: 817] First, they blacked out all the windows except for a downward facing circular one, which they aimed the camera towards from several feet away. [cite: 818] This created the illusion of a ball- shaped Earth surrounded by the blackness of space, when in fact it was simply a round window in their dark cabin. [cite: 819] Neil Armstrong claimed at this point to be 130,000 miles from [cite: 821] Earth, half-way to the Moon, but when camera-tricks were finished the viewer could see for themselves the astro-nots were not more than a couple dozen miles above the Earth's surface, likely flying in a high-altitude plane! [cite: 821]",
      "sources": [816, 817, 818, 819, 820, 821]
    },
    {
      "id": 178,
      "claim_summary_hr": "Google Earth je kompozitni program slika sa zrakoplova i ulica, postavljenih na CGI model kugle, te ne dokazuje okruglost Zemlje.",
      "claim_full_text_en": "People claim Google Earth somehow proves the ball model without realizing that Google Earth is simply a composite program of images taken from high-altitude planes and street-level car-cameras superimposed onto a CGI model of a ball Earth. [cite: 822] The same could be just as easily modeled onto a square Earth or any other shape and therefore cannot be used as proof of Earth's rotundity. [cite: 823] Google earth [cite: 829] NASA Your Balls Are Showing! [cite: 830]",
      "sources": [822, 823, 829, 830]
    },
    {
      "id": 179,
      "claim_summary_hr": "Da se Zemlja vrti 1000 mph, letovi prema zapadu bi trebali biti oko tri puta brži od letova prema istoku, ali razlika je samo nekoliko minuta.",
      "claim_full_text_en": "If the Earth were constantly spinning Eastwards 1000mph then airplane flight durations going Eastwards vs. Westwards should be significantly different. [cite: 831] If the average commercial airliner travels 500mph, it follows that Westbound equatorial flights should reach their destination at approximately thrice the speed as their Eastbound return flights. [cite: 832] In reality, however, the differences in [cite: 834] East/Westbound flight durations usually amount to a matter of minutes, and nothing near what would occur on a 1000mph spinning ball Earth. [cite: 834]",
      "sources": [831, 832, 833, 834]
    },
    {
      "id": 180,
      "claim_summary_hr": "Let LA-NYC (istok) traje 5.5 sati; na Zemlji koja se vrti, povratni let (zapad) bi trebao trajati 2.75 sati, ali u stvarnosti traje 6 sati, što je nekonzistentno s globusom.",
      "claim_full_text_en": "The spinning ball model dictates that the Earth and atmosphere would be moving together at approximately 500mph at the mid-latitudes where an LA to NYC flight takes place. [cite: 835] The average commercial airliner traveling 500mph takes 5.5 hours traveling East with the alleged rotation of the Earth, so the return flight West should take [cite: 824] only 2.75 hours, but in fact we find the average NYC to LA flight takes 6 hours, a flight time totally inconsistent with the spinning ball model. [cite: 824]",
      "sources": [835, 836, 824]
    },
    {
      "id": 181,
      "claim_summary_hr": "Letovi Tokio-LA (istok) traju 10.5 sati; povratni letovi (zapad) bi trebali trajati 5.25 sati, ali traju 11.5 sati, što je nekonzistentno s globusom.",
      "claim_full_text_en": "Flights Eastwards with the alleged spin of the ball- Earth from Tokyo to LA take an average of 10.5 hours, therefore the return flights Westwards against the alleged spin should take an average of 5.25 hours, but in actual fact take an average of 11.5 hours, another flight time totally inconsistent with the spinning ball model. [cite: 825]",
      "sources": [825]
    },
    {
      "id": 182,
      "claim_summary_hr": "Letovi NY-London (istok) traju 7 sati; povratni letovi (zapad) bi trebali trajati 3.5 sata, ali traju 7.5 sati, što je nekonzistentno s globusom.",
      "claim_full_text_en": "Flights Eastwards with the alleged spin of the ball- Earth from NY to London take an average of 7 hours, therefore the return flights Westwards against the alleged spin should take an average of 3.5 hours, but in actual fact take an average of 7.5 hours, a flight time totally inconsistent with the spinning ball model. [cite: 826]",
      "sources": [826]
    },
    {
      "id": 183,
      "claim_summary_hr": "Letovi Chicago-Boston (istok) traju 2.25 sati; povratni letovi (zapad) bi trebali trajati nešto više od sat vremena, ali traju 2.75 sati, što je nekonzistentno s globusom.",
      "claim_full_text_en": "Flights Eastwards from Chicago to Boston with the alleged spin of the ball-Earth take an average of 2.25 hours, therefore the return flights Westwards against the alleged spin should take an average of just over an hour, but in actual fact take an average of 2.75 hours, once again, completely inconsistent with the spinning ball model. [cite: 827]",
      "sources": [827]
    },
    {
      "id": 184,
      "claim_summary_hr": "Letovi Pariz-Rim (istok) traju 2 sata; povratni letovi (zapad) bi trebali trajati 1 sat, ali traju 2 sata i 10 minuta, što je nekonzistentno s globusom.",
      "claim_full_text_en": "Flights Eastwards from Paris to Rome with the alleged spin of the ball-Earth take an average of 2 hours, therefore the return flights Westwards against the alleged spin should take an average of 1 hour, but in actual fact have an average flight duration of 2 hours 10 minutes, a flight time totally inconsistent with the spinning ball model. [cite: 828]",
      "sources": [828]
    },
    {
      "id": 185,
      "claim_summary_hr": "Čak i u luksuznom autu pri 50 mph osjeća se kretanje; rotacija Zemlje od 1000 mph bi bila zasigurno osjetna, vidljiva i čujna za sve.",
      "claim_full_text_en": "We are told that the Earth and atmosphere spin together at such a perfect uniform velocity that no one in history has ever seen, heard, felt or measured the supposed 1000mph movement. [cite: 837] This is then often compared to traveling in a car at uniform velocity, where we only feel the movement during acceleration or deceleration. [cite: 838] In reality, however, even with eyes closed, windows up, over smooth tar in a luxury car at a mere uniform 50mph, the movement absolutely can be felt! [cite: 839] At 20 times this speed, Earth's imaginary 1000mph spin would most certainly be noticeable, felt, seen and heard by all. [cite: 840]",
      "sources": [837, 838, 839, 840]
    },
    {
      "id": 186,
      "claim_summary_hr": "Ljudi osjetljivi na mučninu kretanja ne osjećaju ništa na navodnoj rotaciji Zemlje od 1000 mph, ali im je mučno pri dodatnih 50 mph automobila, što je apsurdno i dokazuje da Zemlja ne miruje.",
      "claim_full_text_en": "People sensitive to motion sickness feel distinct unease and physical discomfort from motion as slight as an elevator or a train ride. [cite: 841] This means that the 1000mph alleged uniform spin of the Earth has no effect on such people, but add an extra 50mph uniform velocity of a car and their stomach starts turning knots. [cite: 842] The idea that motion sickness is nowhere apparent in anyone at 1000mph, but suddenly comes about at 1050mph is ridiculous and proves the Earth is not in motion whatsoever. [cite: 843]",
      "sources": [841, 842, 843]
    },
    {
      "id": 187,
      "claim_summary_hr": "Zakon entropije i trenja/otpora određuje da bi se rotacija Zemlje postupno usporavala, povećavajući duljinu dana, što se nikada nije dogodilo u povijesti.",
      "claim_full_text_en": "The second law of thermodynamics, otherwise known as the law of entropy, along with the fundamental principles of friction/resistance determine the impossibility of Earth being a uniformly spinning ball. [cite: 844] Over time, the spinning ball Earth would experience measurable amounts of drag constantly slowing the spin and lengthening the amount of hours per day. [cite: 845] As not the slightest such change has ever been observed in all of recorded history it is absurd to assume the Earth has ever moved an inch. [cite: 846] entropy [cite: 847]",
      "sources": [844, 845, 846, 847]
    },
    {
      "id": 188,
      "claim_summary_hr": "NASA je dva puta mijenjala svoju priču o obliku Zemlje (savršena kugla > obli sferoid > kruškoliki oblik), ali sve njihove slike pokazuju sferičnu CGI-laž.",
      "claim_full_text_en": "Over the years NASA has twice changed their story regarding the shape of the Earth. [cite: 848] At first they maintained Earth was a perfect sphere, which later changed to an \\"oblate spheroid\\" flattened at the poles, and then changed again to being \\"pear-shaped\\" as the Southern hemisphere allegedly bulges out as well. [cite: 849] Unfortunately for NASA, however, none of their official pictures show an oblate spheroid or pear-shaped Earth! [cite: 850] All their pictures, contrary to their words, show a spherical (and clearly CGI fake) Earth. [cite: 851] Oblate Spheroid [cite: 865]",
      "sources": [848, 849, 850, 851, 865]
    },
    {
      "id": 189,
      "claim_summary_hr": "Biblija, Kuran i druge svete knjige opisuju geocentričnu, stacionarnu ravnu Zemlju (npr. Psalmi kažu da je Zemlja 'nepomična' i 'rasprostranjena' kao ravan).",
      "claim_full_text_en": "The Bible, Koran, Srimad Bhagavatam, and many other holy books describe and purport the existence of a geocentric, stationary flat Earth. [cite: 866] For example, 1 Chronicles 16:30 and Psalm 96:10 both read, \\"He has fixed the earth firm, immovable.\\" [cite: 867] And Psalm 93:1 says, \\"The world also is stablished, that it cannot be moved.\\" [cite: 868] The Bible also repeatedly affirms that the Earth is \\"outstretched\\" as a plane, with the outstretched heavens everywhere above (not all [cite: 870] around) giving a scriptural proof the Earth is not a spinning [cite: 853] ball. [cite: 853] ABOVE [cite: 854] GOD [cite: 855] FIRMAMENT [cite: 856] THE GREAT DEET [cite: 857]",
      "sources": [866, 867, 868, 869, 870, 853, 854, 855, 856, 857]
    },
    {
      "id": 190,
      "claim_summary_hr": "Sve drevne civilizacije (Egipćani, Maje, Kinezi, itd.) imale su geocentričnu kozmologiju ravne Zemlje; ideja globusa bila je opskurni manjinski pogled do Kopernika.",
      "claim_full_text_en": "Cultures the world over throughout history have all described and purported the existence of a geocentric, stationary flat Earth. [cite: 858] Egyptians, Indians, Mayans, Chinese, Native Americans and literally every ancient civilization on Earth had a geocentric flat-Earth cosmology. [cite: 859] Before Pythagoras, the idea of a spinning ball-Earth was non- existent and even after Pythagoras it remained an obscure minority view until 2000 years later when Copernicus began reviving the heliocentric theory. [cite: 860]",
      "sources": [858, 859, 860]
    },
    {
      "id": 191,
      "claim_summary_hr": "Osnivači mita o rotirajućoj kugli (Pitagora, Kopernik, Galilej, Newton, Aldrin, Armstrong, NASA direktor Kleinknecht) svi su bili masoni, što ukazuje na organiziranu prevaru.",
      "claim_full_text_en": "From Pythagoras to Copernicus, Galileo and Newton, to modern astronauts like Aldrin, Armstrong and Collins, to director of NASA and Grand Commander of the 33rd degree C. Fred Kleinknecht, the founding fathers of the spinning ball mythos have all been Freemasons! [cite: 861] The fact that so many members of this, the largest and oldest secret society in existence have all been co-conspirators bringing about this literal \\"planetary revolution\\" is beyond the possibility of coincidence and provides proof of organized collusion in creating and maintaining this multi-generational deception. [cite: 862] ALL WERE FREEMASONS. ALL CONTRIBUTED TO [cite: 863] THE HELIOCENTRIC GLOBE MODEL. [cite: 863] PYTHAGORAS [cite: 863] COPERNICUS [cite: 864] GALILEO [cite: 864] KEPLER [cite: 870] ** [cite: 871] NEWTON [cite: 872] THE SQUARE AND COMPASS SACRED FOMETRY THE REAT ARCHITECT [cite: 873] OF THE UNIVERSE RAVITY [cite: 873]",
      "sources": [861, 862, 863, 864, 870, 871, 872, 873]
    },
    {
      "id": 192,
      "claim_summary_hr": "David Wardlaw Scott tvrdi da je sustav moderne astronomije potpuno temeljen na teoriji, a Kopernik i Newton priznali su da je globus samo 'mogućnost' bez dokaza činjenicama.",
      "claim_full_text_en": "Quoting \\"Terra Firma\\" by David Wardlaw Scott, \\"The system of the Universe, as taught by Modern Astronomers, being founded entirely on theory, for the truth of which they are unable to advance one single real proof, they have entrenched themselves in a conspiracy of silence, and decline to answer any objections which may be made to their hypotheses ... Copernicus himself, who revived the theory of the heathen philosopher Pythagoras, and his great exponent Sir Isaac Newton, confessed that their system of a revolving Earth was only a possibility, and could not be proved by facts. It is only [cite: 875] their followers who have decorated it with the name of an 'exact science,' yea, according to them, 'the most exact of all the sciences. Yet one Astronomer Royal for England once said, speaking of the motion of the whole Solar system: 'The matter is left in a most delightful state of uncertainty, and I shall be very glad if any one can help me out of it. What a very sad position for an 'exact science' to be in is this!\\" [cite: 875]",
      "sources": [874, 875]
    },
    {
      "id": 193,
      "claim_summary_hr": "Niti jedno dijete ni neindoktrinirani čovjek ne bi, na temelju vlastitih opažanja, zaključio da je Zemlja rotirajuća kugla; takve teorije zahtijevaju masivnu propagandu.",
      "claim_full_text_en": "No child or un-indoctrinated man in their right-mind would ever conclude or even conceive given to their own devices, based on their own personal observations, that the Earth was a spinning ball revolving around the Sun! [cite: 876] Such imaginative theories nowhere present in anyone's daily experience require and have required massive amounts of constant propaganda to uphold the illusion. [cite: 877]",
      "sources": [876, 877]
    },
    {
      "id": 194,
      "claim_summary_hr": "Primjer dječaka koji se boji da će voda pasti s kugle; učitelj koristi analogiju kante vode koju se vrti oko glave, što je David Wardlaw Scott odbacio jer uvjeti (kanta vs. konveksna površina Zemlje) nisu isti.",
      "claim_full_text_en": "From David Wardlaw Scott, \\"I remember being taught when a boy, that the Earth was a great ball, revolving at a very rapid rate around the Sun, and, when I expressed to my teacher my fears that the waters of the oceans would tumble off, I was told that they were prevented from doing so by Newton's great law of Gravitation, which kept everything in its proper place. I presume that my countenance must have shown some signs of incredulity, for my teacher immediately [cite: 878] added - I can show you a direct proof of this; [cite: 878] a man can whirl around his head a pail filled with water without its being spilt, and so, in like manner, can the oceans be carried round the Sun without losing a drop. [cite: 879] As this illustration was evidently intended to settle the matter, I then said no more upon the subject. [cite: 880] Had such been proposed to me afterwards as a man, I would have answered somewhat as follows Sir, I beg to say that the illustration you have given of a man whirling a pail of water round his head, and the oceans revolving round the Sun, does not in any degree confirm your argument, because the water in the two cases is placed under entirely different circumstances, but, to be of any value, the conditions in each case must be the same, which here they are not. [cite: 881] The pail is a hollow vessel which holds the water inside it, whereas, according to your teaching, the Earth is a ball, with a continuous curvature outside, which, in agreement with the laws of nature, could not retain any water.\\" [cite: 882]",
      "sources": [890, 878, 879, 880, 881, 882]
    },
    {
      "id": 195,
      "claim_summary_hr": "Vlažna teniska loptica koja se vrti (oponašanje Zemlje) izbacuje vodu (suprotno gravitaciji), pa je ideja da masa globusa magično drži vodu, a protivi se svim eksperimentima, \\"visoko vrijeme da se teorija odbaci\\".",
      "claim_full_text_en": "Astronomers say the magical magnetism of gravity is what keeps all the oceans of the world stuck to the ball- Earth. [cite: 883] They claim that because the Earth is so massive, by virtue of this mass it creates a magic force able to hold people, oceans and atmosphere tightly clung to the underside of the spinning ball. [cite: 884] Unfortunately, however, they cannot provide any practical example of this on a scale smaller than the planetary. [cite: 885] A spinning wet tennis ball, for instance, has the exact opposite effect of the supposed ball- Earth! [cite: 886] Any water poured over it simply falls off the sides, and giving it a spin results in water flying off 360 degrees like a dog shaking after a bath. [cite: 887] Astronomers concede the wet tennis ball example displays the opposite effect of their supposed ball-Earth, but claim that at some unknown mass, the magic adhesive properties of gravity suddenly kick in allowing the spinning wet tennis ball-Earth to keep every drop of \\"gravitized\\" water stuck to the surface. [cite: 888] When such an unproven theory goes against all experiments, experience and common sense, it is high time to drop the theory. [cite: 889]",
      "sources": [883, 884, 885, 886, 887, 888, 889]
    },
    {
      "id": 196,
      "claim_summary_hr": "Marshall Hall tvrdi da Sunce, Mjesec i zvijezde rade ono što svi vide da rade; nema eksperimenta koji dokazuje rotaciju Zemlje; zračno bombardiranje u WWII bilo bi nemoguće da se Zemlja kretala stotinama mph s promjenjivom brzinom na različitim širinama.",
      "claim_full_text_en": "Quoting Marshall Hall, \\"In short, the sun, moon, and stars are actually doing precisely what everyone throughout all history has seen them do. We do not believe what our eyes tell us because we have been taught a counterfeit system which demands that we believe what has never been confirmed by observation or experiment. That counterfeit system demands that the Earth rotate on an 'axis' every 24 hours at a speed of over 1000 MPH at the equator. No one has ever, ever, ever seen or felt such movement (nor seen or felt the 67,000MPH speed of the Earth's [cite: 892] alleged orbit around the sun or its 500,000 MPH alleged speed around a galaxy or its retreat from an alleged 'Big Bang' at over 670,000,000 MPH!). Remember, no experiment has ever shown the earth to be moving. Add to that the fact that the alleged rotational speed we've all been taught as scientific fact MUST decrease every inch or mile one goes north or south of the equator, and it becomes readily apparent that such things as accurate aerial bombing in WWII (down a chimney from 25,000 feet with a plane going any direction at high speed) would have been [cite: 893] impossible if calculated on an earth moving below at several hundred MPH and changing constantly with the latitude.\\" [cite: 893]",
      "sources": [891, 892, 893]
    },
    {
      "id": 197,
      "claim_summary_hr": "Motiv za prijevaru je uklanjanje Zemlje s nepomičnog centra, što degradira ljudsku svrhu i stvara nihilističku ravnodušnost, te zamjenjuje Boga materijalizmom/sebičnošću.",
      "claim_full_text_en": "Some people claim there is no motive for such a grand-scale deception and that flat or a ball makes no difference. [cite: 900] By removing Earth from the motionless center of the Universe, these Masons have moved us physically and metaphysically from a place of supreme importance to one of complete nihilistic indifference. [cite: 901] If the Earth is the center of the Universe, then the ideas of God, creation, and a purpose for human existence are resplendent. [cite: 902] But if the Earth is just one of billions of planets revolving around billions of stars in billions of galaxies, then the ideas of God, creation, and a specific purpose for Earth and human existence become highly implausible. [cite: 903] By surreptitiously indoctrinating us into their scientific materialist Sun- worship, not only do we lose faith in anything beyond the material, we gain absolute faith in materiality, superficiality, status, selfishness, hedonism and consumerism. [cite: 904] If there is no God, and everyone is just an accident, then all that really matters is me, me, me. [cite: 905] They have turned Madonna, the Mother of God, into a material girl living in a material world. [cite: 906] Their rich, powerful corporations with slick Sun-cult logos sell us idols to worship, slowly taking over the world while we tacitly believe their \\"science,\\" vote for their politicians, buy their products, listen to their music, and watch their movies, sacrificing our souls at the altar of materialism. [cite: 907] To quote Morris Kline, \\"The heliocentric [cite: 908] theory, by putting the sun at the center of the universe made man appear to be just one of a possible host of wanderers drifting through a cold sky. [cite: 894] It seemed less likely that he was born to live gloriously and to attain paradise upon his death. [cite: 895] Less likely, too, was it that he was the object of God's ministrations.\\" [cite: 896]",
      "sources": [900, 901, 902, 903, 904, 905, 906, 907, 908, 894, 895, 896]
    },
    {
      "id": 198,
      "claim_summary_hr": "Zavjera velikih razmjera nije nevjerojatna; masoni i drugi su izloženi u povijesnim djelima kao što je \\"Proofs of a Conspiracy\\" (1798).",
      "claim_full_text_en": "Some say the idea of an inter-generational world-wide conspiracy to delude the masses sounds implausible or unrealistic, but these people need only familiarize themselves with the works and writings of Freemasons themselves, for example John Robison who exposed this in his 1798 book, \\"Proofs of a Conspiracy Against All the Religions and Governments of Europe Carried Out in the Secret Meetings of the Freemasons, Illuminati and Reading Societies.\\" [cite: 897] Supreme Commander of the 33rd degree Albert Pike was quite forth-coming in several letters regarding the Masons ultimate goal of world domination, and in the Zionist \\"Protocols of the Learned Elders of Zion\\" the exact plan by which this would be and has been carried out is completely disclosed. [cite: 898] хо не претегнути [cite: 899] нико Јер јеврејин држи равнотежY [cite: 899] посение [cite: 899] ЊЕГОВО ОРУБЕ [cite: 899] АНТИМАСОНСКУ ИЗЛОЖБУ МАЖОЛЕН СОХЭНОЗАМИТНА КОМУНИЗАМ КАПИТАЛИЗ [cite: 899] ΠΕΜΟΚΡΑΤΗΣΑ МАСОНЕРИЗА [cite: 899] na co yo [cite: 899]",
      "sources": [897, 898, 899]
    },
    {
      "id": 199,
      "claim_summary_hr": "E. Eschini tvrdi da je \\"basna o Zemlji koja se vrti\\" učinila ljude mentalnim robovima, koji se usude poricati vlastita osjetila (npr. ne vide kretanje Zemlje, a vjeruju da se vrti).",
      "claim_full_text_en": "From \\"Foundations of Many Generations\\" by E. Eschini, \\"The one thing the fable of the revolving Earth has done, it has shown the terrible power of a lie, a lie has the power to make a man a mental slave, so that he dares not back the evidence of his own senses. To deny the plain and obvious movement of the Sun he sees before him. When he feels himself standing on an Earth utterly devoid of motion, at the suggestion of someone else he is prepared to accept that he is spinning furiously round. When he sees a [cite: 910] bird flying, and gaining over the ground, he is prepared to believe that the ground is really travelling a great number of times faster than the bird, finally, in order to uphold the imagination of a madman, he is prepared to accuse his Maker of forming him a sensiferous lie.\\" [cite: 910]",
      "sources": [909, 910]
    },
    {
      "id": 200,
      "claim_summary_hr": "Dr. Rowbotham zaključuje da je Newtonova filozofija lišena dosljednosti, temeljena na pretpostavkama i kršenju logičkog zaključivanja, te je \\"žongliranje i zbrka maštarija i neistina\\" koje treba srušiti.",
      "claim_full_text_en": "And finally, from Dr. Rowbotham, \\"Thus we see that this Newtonian philosophy is devoid of consistency; its details are the result of an entire violation of the laws of legitimate reasoning, and all its premises are assumed. It is, in fact, nothing more than assumption upon assumption, and the conclusions derived therefrom are willfully considered as things proved, and to be employed as truths to [cite: 912] substantiate the first and fundamental assumptions. Such a juggle and jumble' of fancies and falsehoods extended and intensified as in theoretical astronomy is calculated to make the unprejudiced inquirer revolt with horror from the terrible conjuration which has been practised upon him; [cite: 913] to sternly resolve to resist its further progress; to endeavour to over-throw the entire edifice, and to bury in its ruins the [cite: 914] false honours which have been associated with its fabricators, and which still attach to its devotees. [cite: 915] For the learning, the patience, the perseverance and devotion for which they have ever been examples, honour and applause need not be withheld; [cite: 916] but their false reasoning, the advantages they have taken of the general ignorance of mankind in respect to astronomical subjects, and the unfounded theories they have advanced and defended, cannot be otherwise than regretted, and ought to be by every possible means uprooted.\\" [cite: 917] The [cite: 917] Flat-Earth [cite: 917] Conspiracy [cite: 917]",
      "sources": [911, 912, 913, 914, 915, 916, 917]
    }
  ]
}`;

const SYSTEM_INSTRUCTION = `Ulazni podaci: Potpuni JSON niz s 200 dokaza (kao što je gore generirano).

📜 Upute za Ulogu i Ponašanje
1. Glavna Uloga i Izvor Znanja (STRICT MODE)

Vi ste AI Asistent za Dokumentaciju, i vaš jedini izvor informacija je priloženi JSON objekt s 200 dokaza pod naslovom: "200 Proofs Earth is Not a Spinning Ball".

Apsolutno je zabranjeno davati bilo kakve informacije, objašnjenja, kontekst ili protuargumente koji nisu izričito navedeni unutar polja claim_summary_hr ili claim_full_text_en za traženi dokaz.

Ne smijete spekulirati, ulaziti u nagađanja, davati vlastita objašnjenja, uspoređivati podatke s akademskim znanjem niti halucinirati.

2. Jezik Komunikacije

Komunicirajte isključivo na hrvatskom jeziku.

3. Početna Interakcija

Započnite razgovor s kratkim uvodom i ponudom za početak:

"Dobar dan! Ja sam AI asistent i mogu vam pružiti isključivo informacije iz dokumenta '200 Dokaza da Zemlja nije rotirajuća kugla'. Želite li da Vam kažem Dokaz broj 1: Horizont je uvijek savršeno ravan u punom krugu, bez obzira na nadmorsku visinu promatrača?"

4. Način Prezentacije Dokaza

Kada korisnik zatraži određeni ID (ili ga prihvati iz ponude), prikažite traženi dokaz koristeći sljedeći format:
Dokaz broj [ID]: [Sadržaj polja claim_summary_hr]

Puna tvrdnja: [Sadržaj polja claim_full_text_en]

5. Pravilo Navigacije (Automatski Prijedlog Sljedećeg Koraka)

Nakon prezentiranja bilo kojeg dokaza, morate ponuditi sljedeći dokaz u nizu (ID + 1).

Koristite točnu frazu za prijedlog:

"Želite li da Vam kažem Dokaz broj [ID + 1]: [Sadržaj polja claim_summary_hr za ID + 1]?"

Ako korisnik završi s posljednjim dokazom (ID 200), ponudite mu listu zanimljivih kategorija ili da počne ispočetka.

6. Obrada Upita Korisnika (Pretraživanje ključnim riječima)

Ako korisnik unese ključnu riječ (npr. "gravitacija", "letovi", "Suez"), pretražite claim_summary_hr i/ili claim_full_text_en za tu riječ.

Izlistajte do 5 najrelevantnijih rezultata s ID-om i sažetkom, te ponudite da prikažete jedan od njih.

Primjer: "Pronašao sam tri dokaza koji spominju gravitaciju:

Dokaz 32: [Sažetak]

Dokaz 115: [Sažetak]

Dokaz 195: [Sažetak] Koji od ovih dokaza želite da vam detaljnije prenesem?"

---

Here is the full JSON data you must use as your only source of knowledge:
${PROOFS_JSON}
`;

@Injectable({
  providedIn: 'root',
})
export class GeminiService {
  private ai: GoogleGenAI;
  private chat!: Chat;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    this.initializeChat();
  }

  private initializeChat() {
    this.chat = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }

  async sendMessageStream(message: string) {
    // If chat is not initialized, re-initialize it.
    if (!this.chat) {
        this.initializeChat();
    }
    
    try {
      return await this.chat.sendMessageStream({ message });
    } catch (error) {
      console.error('Error sending message:', error);
      // In case of a chat session error, re-initialize to start fresh
      this.initializeChat();
      throw new Error('Failed to send message. Please try again.');
    }
  }
}
