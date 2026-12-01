# Audio credits

Real recordings used by the app's sound buttons. All files come from
[Wikimedia Commons](https://commons.wikimedia.org) and were picked for a clear, single, recognisable sound.

## License policy

- **Accepted:** Public domain, CC0, CC BY, CC BY-SA (any version, including ported versions).
- **Rejected:** anything NonCommercial (NC), NoDerivatives (ND), "fair use", or with unclear licensing.
- CC BY / CC BY-SA files need attribution, which this file provides (title, author, license, source link).
  The MP3s in `public/audio/` are trimmed/normalised derivatives; under CC BY-SA the derivative
  clips are shared under the same license as their source.
- Processing (ffmpeg): trimmed to the most characteristic 1-3.5 s segment, 30-80 ms fade in/out, mixed to
  mono, resampled to 44.1 kHz, loudness-normalised (`loudnorm=I=-16:TP=-1.5`), peak-limited to about
  -2 dBFS (`alimiter`), encoded as MP3 64 kbit/s (`libmp3lame`), metadata stripped. Extra filters (for
  example a high-pass to remove rumble) are noted per row.
- Some originals could not be downloaded because Wikimedia's upload server was rate-limiting requests. For
  those rows the clip was cut from Commons' own MP3 transcode of the same file (same recording, same license).
- Clips were selected from titles, descriptions, durations and loudness envelopes; they were not
  listened to, so a quick listen-through is recommended.


## animals (`public/audio/animals/`)

| id | original title | author | license | source | what was done |
|---|---|---|---|---|---|
| dog | Barking of a dog 2.ogg | Amada44 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Barking_of_a_dog_2.ogg) | Trimmed 0-2.1 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=80` |
| cat | Meow of a pleading cat.oga | Heismark | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Meow_of_a_pleading_cat.oga) | Trimmed 9.9-11.7 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=100` |
| cow | Single Cow Moo.ogg | MichaeltheFox8621 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Single_Cow_Moo.ogg) | Trimmed 0.15-3.45 s, fades, mono, loudnorm, limiter, 64k MP3 |
| lion | Lion raring-sound1TamilNadu178.ogg | த*உழவன் | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Lion_raring-sound1TamilNadu178.ogg) | Trimmed 0.3-3.1 s, fades, mono, loudnorm, limiter, 64k MP3 |
| elephant | Elephant voice - trumpeting.ogg | தகவலுழவன் | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Elephant_voice_-_trumpeting.ogg) | Trimmed 0-1.45 s, fades, mono, loudnorm, limiter, 64k MP3 |
| monkey | Lar Gibbon hoots.ogg | FunkMonk | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Lar_Gibbon_hoots.ogg) | Trimmed 1.5-4.7 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=150` |
| duck | Anas platyrhynchos - Mallard - XC62258.ogg | Jonathon Jongsma | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Mallard_-_XC62258.ogg) | Trimmed 0.9-3 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=150` |
| chicken | Hen announcing shes lain an egg.ogg | alys | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Hen_announcing_shes_lain_an_egg.ogg) | Trimmed 3.8-6.4 s, fades, mono, loudnorm, limiter, 64k MP3 |
| rooster | Rooster crowing.ogg | Filo gèn' | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Rooster_crowing.ogg) | Trimmed 0.2-3.3 s, fades, mono, loudnorm, limiter, 64k MP3 |
| sheep | Sheep bleating.ogg | earthcalling | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Sheep_bleating.ogg) | Trimmed 5.4-7.4 s, fades, mono, loudnorm, limiter, 64k MP3 |
| goat | Herd of goats bleating.ogg | stephan | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Herd_of_goats_bleating.ogg) | Trimmed 2.9-5.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| horse | Wiehern.ogg | Hü. | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Wiehern.ogg) | Trimmed 0-2.3 s, fades, mono, loudnorm, limiter, 64k MP3 |
| pig | Pig grunt - Erdie.ogg | erdie | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Pig_grunt_-_Erdie.ogg) | Trimmed 0-0.75 s, fades, mono, loudnorm, limiter, 64k MP3 |
| tiger | 439280 schots angry-tiger.wav | schots | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:439280_schots_angry-tiger.wav) | Trimmed 13.8-16.6 s, fades, mono, loudnorm, limiter, 64k MP3 |
| bear | Bear growl.ogg | Shizhao | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Bear_growl.ogg) | Trimmed 0.1-2.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| frog | Single Frog Croak.oga | MichaeltheFox8621 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Single_Frog_Croak.oga) | Trimmed 0-2.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| bird | Yellowstone sound library - Lazuli Bunting - 001.mp3 | NPS & MSU Acoustic Atlas/Jennifer Jerrett | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Yellowstone_sound_library_-_Lazuli_Bunting_-_001.mp3) | Trimmed 1.6-4.4 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=300` |
| owl | Strix aluco male.oga | Vianney Bajart | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Strix_aluco_male.oga) | Trimmed 0.1-1.7 s, fades, mono, loudnorm, limiter, 64k MP3 |
| dolphin | 161691 felixblume dolphin-screaming-underwater-in-caribbean-sea-mexico.wav | Felix Blume (freesound.org user felix.blume) | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:161691_felixblume_dolphin-screaming-underwater-in-caribbean-sea-mexico.wav) | Trimmed 37.5-40.5 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=1200` |
| whale | Humpback whale moo.ogg | U.S. National Park Service (Glacier Bay NP) | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Humpback_whale_moo.ogg) | Trimmed 0.2-3.6 s, fades, mono, loudnorm, limiter, 64k MP3 |
| bee | Bee Buzzing Sound - Animal Sounds.opus | Free Sounds Library User Spanac | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Bee_Buzzing_Sound_-_Animal_Sounds.opus) | Trimmed 6.6-9.6 s, fades, mono, loudnorm, limiter, 64k MP3 |
| turkey | Meleagris gallopavo - Wild Turkey XC134155.ogg | Jonathon Jongsma | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Meleagris_gallopavo_-_Wild_Turkey_XC134155.ogg) | Trimmed 0.4-2.6 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=150`; cut from Commons' MP3 transcode of the original |
| parrot | Kampfgeschrei Graupapagei.ogg | Oceancetaceen Alice Chodura | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Kampfgeschrei_Graupapagei.ogg) | Trimmed 0.2-1.8 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |
| eagle | Bald Eagle Yellowstone National Park.ogg | National Park Service | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Bald_Eagle_Yellowstone_National_Park.ogg) | Trimmed 0-2.45 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |
| snake | Rattlesnake.ogg | U.S. Fish and Wildlife Service (PD-USGov-FWS) | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Rattlesnake.ogg) | Trimmed 1-3.5 s, fades, mono, loudnorm, limiter, 64k MP3; rattlesnake rattle; cut from Commons' MP3 transcode of the original |
| mouse | Mouse voice.flac | Yosef Ben Melamed | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Mouse_voice.flac) | Trimmed 0.2-1.4 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |
| crow | Corvus corone - Carrion Crow XC507917.mp3 | Marie-Lan Taÿ Pamart | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Corvus_corone_-_Carrion_Crow_XC507917.mp3) | Trimmed 0.5-2.6 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=200` |

## vehicles (`public/audio/vehicles/`)

| id | original title | author | license | source | what was done |
|---|---|---|---|---|---|
| car | Aston Martin DB9 - engine and exhaust sound (YouTube ARn8MZJGGow).opus | A Common Thread (YouTube) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Aston_Martin_DB9_-_engine_and_exhaust_sound_(YouTube_ARn8MZJGGow).opus) | Trimmed 3.7-7 s, fades, mono, loudnorm, limiter, 64k MP3; `highpass=f=40`; engine revving (vroom) |
| carHorn | Car Horn.wav | 15HPanska_Ruttner_Jan | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Car_Horn.wav) | Trimmed 0.4-2.6 s, fades, mono, loudnorm, limiter, 64k MP3; two honks |
| motorcycle | Motorbike 4.ogg | ezwa | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Motorbike_4.ogg) | Trimmed 0-3.1 s, fades, mono, loudnorm, limiter, 64k MP3 |
| bus | WWS CityBusMANSG220horn.ogg | Work With Sounds / Technical Museum of Slovenia | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:WWS_CityBusMANSG220horn.ogg) | Trimmed 0.25-3.65 s, fades, mono, loudnorm, limiter, 64k MP3; bus horn |
| truck | Detroit62.ogg | Sixthstar (talk) | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Detroit62.ogg) | Trimmed 2.1-5.4 s, fades, mono, loudnorm, limiter, 64k MP3; diesel rev; cut from Commons' MP3 transcode of the original |
| train | Leslie S-3L.ogg | HarveyHenkelmann | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Leslie_S-3L.ogg) | Trimmed 3-5.6 s, fades, mono, loudnorm, limiter, 64k MP3; diesel locomotive air horn; cut from Commons' MP3 transcode of the original |
| steamTrain | Parovoz sound.ogg | Alex Alex Lep | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Parovoz_sound.ogg) | Trimmed 0-3.3 s, fades, mono, loudnorm, limiter, 64k MP3; steam locomotive whistle |
| airplane | Jet airliner overhead.ogg | Jud McCranie | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Jet_airliner_overhead.ogg) | Trimmed 43-46.5 s, fades, mono, loudnorm, limiter, 64k MP3; jet airliner passing overhead; cut from Commons' MP3 transcode of the original |
| helicopter | Helicopter over a lake.ogg | ezwa | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Helicopter_over_a_lake.ogg) | Trimmed 11-14.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| boat | WWS MSThti.ogg | Work With Sounds / Werstas | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:WWS_MSThti.ogg) | Trimmed 15-18.5 s, fades, mono, loudnorm, limiter, 64k MP3; motorboat engine; cut from Commons' MP3 transcode of the original |
| shipHorn | WWS ShipSodekshipssiren.ogg | Work With Sounds / Museum of Municipal Engineering | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:WWS_ShipSodekshipssiren.ogg) | Trimmed 1-4.5 s, fades, mono, loudnorm, limiter, 64k MP3; steam ship's siren/horn |
| siren | WWS Fireenginesiren.ogg | Work With Sounds / Konrad Gutkowski | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:WWS_Fireenginesiren.ogg) | Trimmed 0.9-4.4 s, fades, mono, loudnorm, limiter, 64k MP3; fire engine tone-sequence siren; cut from Commons' MP3 transcode of the original |
| policeSiren | Whelen.ogg | Heggyhomolit | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Whelen.ogg) | Trimmed 0.1-3.6 s, fades, mono, loudnorm, limiter, 64k MP3; Whelen wail siren |
| ambulanceSiren | AmbulanceSound1.wav | Demircimehmed | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:AmbulanceSound1.wav) | Trimmed 0-3.5 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |
| bicycleBell | Bicycle-bell-1.wav | Soundscape_Leuphana | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Bicycle-bell-1.wav) | Trimmed 0-1.45 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |
| tractor | WWS JohnDeereTractor.ogg | Work With Sounds / Werstas | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:WWS_JohnDeereTractor.ogg) | Trimmed 2.5-6 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |

## nature (`public/audio/nature/`)

| id | original title | author | license | source | what was done |
|---|---|---|---|---|---|
| rain | Heavy Rain in Summer.ogg | Fiver, der Hellseher | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Heavy_Rain_in_Summer.ogg) | Trimmed 5-8.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| thunder | Very close thunder cracks.flac | Delorean76 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:Very_close_thunder_cracks.flac) | Trimmed 6.1-9.6 s, fades, mono, loudnorm, limiter, 64k MP3; cut from Commons' MP3 transcode of the original |
| wind | Howling wind.ogg | Tvabutzku1234 | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Howling_wind.ogg) | Trimmed 8-11.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| waves | On a pebble beach.ogg | earthcalling | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:On_a_pebble_beach.ogg) | Trimmed 16.5-20 s, fades, mono, loudnorm, limiter, 64k MP3; waves on a pebble beach; cut from Commons' MP3 transcode of the original |
| stream | Hemlock stream.ogg | Dirtslayer | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Hemlock_stream.ogg) | Trimmed 2-5.5 s, fades, mono, loudnorm, limiter, 64k MP3 |
| birdsong | Turdus merula 2.ogg | Oona Räisänen (Mysid) | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Turdus_merula_2.ogg) | Trimmed 1.3-4.5 s, fades, mono, loudnorm, limiter, 64k MP3; blackbird song phrase |

## sfx (`public/audio/sfx/`)

| id | original title | author | license | source | what was done |
|---|---|---|---|---|---|
| bell | Klang der Glocke des Schlosses Winsen.ogg | Andree Werder | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Commons](https://commons.wikimedia.org/wiki/File:Klang_der_Glocke_des_Schlosses_Winsen.ogg) | Trimmed 1.8-4.8 s, fades, mono, loudnorm, limiter, 64k MP3; single strike of a castle bell; cut from Commons' MP3 transcode of the original |
| clap | OneHandClapping.ogg | Cyp at English Wikipedia | [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/) | [Commons](https://commons.wikimedia.org/wiki/File:OneHandClapping.ogg) | Trimmed 1.85-2.95 s, fades, mono, loudnorm, limiter, 64k MP3; single hand clap; cut from Commons' MP3 transcode of the original |
| drum | Bass drum.ogg | Clngre (Wikimedia Commons user) | [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/) | [Commons](https://commons.wikimedia.org/wiki/File:Bass_drum.ogg) | Trimmed 0.2-1.6 s, fades, mono, loudnorm, limiter, 64k MP3; single muffled bass-drum hit |
| guitar | G chord.ogg | Silcon | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Commons](https://commons.wikimedia.org/wiki/File:G_chord.ogg) | Trimmed 0-2.05 s, fades, mono, loudnorm, limiter, 64k MP3; G chord strum; cut from Commons' MP3 transcode of the original |
| piano | 68448 pinkyfinger Piano G.ogg | pinkyfinger | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5) | [Commons](https://commons.wikimedia.org/wiki/File:68448_pinkyfinger_Piano_G.ogg) | Trimmed 0-1.55 s, fades, mono, loudnorm, limiter, 64k MP3; single note G; cut from Commons' MP3 transcode of the original |
| trumpet | 03. F4-trumpet.ogg | ПростоУчастник | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:03._F4-trumpet.ogg) | Trimmed 0-3.3 s, fades, mono, loudnorm, limiter, 64k MP3; single note F4; cut from Commons' MP3 transcode of the original |
| maraca | Isira.wav | Irama19484053 | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) | [Commons](https://commons.wikimedia.org/wiki/File:Isira.wav) | Trimmed 0.75-1.75 s, fades, mono, loudnorm, limiter, 64k MP3; maraca shake; cut from Commons' MP3 transcode of the original |
| tambourine | Tambourine.ogg | Freddythehat at English Wikipedia | [Public domain](https://en.wikipedia.org/wiki/Public_domain) | [Commons](https://commons.wikimedia.org/wiki/File:Tambourine.ogg) | Trimmed 1.97-2.87 s, fades, mono, loudnorm, limiter, 64k MP3; single tambourine hit |

## Skipped ids

No acceptable recording was found (or produced) for these; the app uses its synthesized fallback:

None. Every requested id (including the optional `crow`) has a real recording.
