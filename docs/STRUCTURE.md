# How Repair Atlas is put together

Three things are fixed: how a page is laid out, what an answer contains, and what a model must have. A new model fills in the same form. It does not get a page or a format of its own.

## The page

| Place | What it answers | Address |
|---|---|---|
| Section | What kind of thing is broken? | `#coffee`, `#cars`, `#printers`, `#ebikes`, `#vacuums`, `#dishwashers`, `#washers`, `#dryers`, `#refrigerators`, `#ranges` |
| Model | Which one is it, and what does it look like inside? | `#cars/camry` |
| Problem | What do I check, in which order? | `#cars/camry/nostart` |

The drawing is always on the left and the task on the right. Danger comes before everything: a described danger replaces the page with a stop warning, and a warning never has an address of its own. What the reader typed is never put in an address.

## An answer

Every problem has these fields, in Chinese and English. The first group is required.

| Field | Meaning |
|---|---|
| `id` | Short name. Never reused or renamed, because addresses depend on it |
| `zh`, `en` | `[title, usual cause, [steps]]`, with the same number of steps in both languages |
| `parts` | Where it shows on the drawing, most likely first |
| `src` | Keys of the sources, at least one |
| `kw` | Ways people describe it. `a+b` = both words |
| `pro`, `hot`, `elec`, `burn`, `jack`, `jump`, `coin` | The warnings to show |
| `watch` | A danger lies close by, so the danger buttons come first |
| `own` | Written for this model from its own material |

A guided check adds one question at a time. Each question names the part to look at, a picture, the answers and where each leads, and at least one link in `relations.js` that says why. "Not sure" is always one of the answers. When an answer leads into another check, the answers so far go with it: `fill` in `flows.js` takes over what was already said, so nothing is asked twice, and Back returns to the check before. What the reader could not tell is listed as not sure, apart from what was seen. What was not done is listed as not done and never counts as evidence: a possible cause may only come from something seen or tried. A step left out may add one line on how to stay safe until it is checked. In the record a question appears under a short name for what was looked at, from `noted.js` ("Air from the vents, fan at its highest: strong"), never as the instruction. A question without a name there keeps its last sentence; `tests/flows.test.js` says when that still reads like an order.

What the question already says is not asked twice. `HEARD` in `flows.js` takes over the first answer when the words leave no doubt ("the light is on solid"); it shows above the next question with a way to change it, and whatever asks about danger is still asked. `said` on a question puts it as one to confirm ("Steam works, and only the brewing side gives no water. Is that right?") with the same answers. "Can I drive it?" (`ASKED`) names what forbids driving before what allows it, and a step that needs a cool part says so in its first sentence.

Problems that every car has share one check (`sorts.js`, `sorts-more.js`). Where a car's own manual says more, `cars-own.js` puts it into that step: `cars-fuses.js` holds the fuse boxes and fuses of each manual. What a manual does not say is left out, and the step stays marked as general.

Three things are kept apart and never mixed: what the reader saw, what a source says, and what follows from the two. A cause is a possibility until the reader confirms that the problem is gone.

### How long a check may be

A check starts with the one try or look that tells the most causes apart, and offers everything it can show as an answer. Two steps become one when the reader does them in the same place at the same moment. "Not sure" and "none of these" go to the next most likely cause. `tests/flows.test.js` holds the longest way through the two checks people need at the roadside:

- **Will not start**: at most 4 steps, or 6 on the two electric cars without a start button. One press of the button shows the lights, the key message, the sound and the fuel or charge level, so none of them has a question of its own. What is left are separate things to try: the key held close, a jump start, the maker's emergency start. The Model Y and R1S need 6 because the screens may be dead first (wake, restart, 12-volt supply) and the car may then still refuse to shift (key, restart).
- **Engine overheating**: at most 7 steps. Three of them must stay apart, because skipping any one can burn someone or ruin the engine: steam or no steam, a full cool-down of at least 30 minutes before looking, and a few minutes parked before driving. In between, the makers that say so have the engine idle first. Adding coolant is a job of its own, and the last step is a short drive under watch.

`tests/browser/answers.js` clicks every answer of every check in the real page before each publish, with leaving a step out, going back, changing an answer and "still not fixed". A page that is empty, throws an error or offers nothing to press stops the publish. The same run takes the drawings away and checks that the words alone still carry every step and answer.

The action of a step is one short sentence. Lists that belong to it, such as four fuses with their numbers, go in the rows under it, and a place is named once on the page.

### What a check leaves the reader with

When a check ends without a repair, the page says, in this order: how to stay safe until it is checked, what it may be and the answer that points there (`facts` in `flows.js`: `maybe`, `by`), any step that was left out, who to turn to and what to tell them, and what it is like once it is right. Without a sourced conclusion it says that the place is not clear yet; it never guesses.

A problem that was repaired a short while ago begins with one question before its checks: did it work for a while afterwards (`shopnote.js`)? What the checks then find goes into the note for the shop, and a check that was not done is not mentioned. To add another problem, give `again` its words and `SAY` its sentences in all three languages.

- Give the last answer of a check a conclusion only when a source supports it. `null` takes an earlier conclusion back, unless the step for that cause was left out.
- "Who to turn to" comes from the answer's own steps (`help` in `steps.js`): the step that begins with "still" and names a workshop, or the sentences that say what to tell them.
- The record ends with what the technician is asked to confirm. A kept record remembers the place in the check, so the reader can go on after a repair that did not help.

### When a file does not arrive

The script at the end of `index.html` watches every file. If one that the answers or the danger rules need is missing, or a script stops, the page gives no answers, says so and offers to load again. If the rest works without it (`SPARE`), one line on top says that something is missing. Put a new file into `SPARE` only if `node tests/browser/run.js lost` passes with it.

`check.html` lets a reviewer see this by hand: no pictures, no WebGL, a missing file, a withdrawn source. It opens the same page with one thing taken away and can do nothing else.

A reload goes on where the reader was. `app.js` keeps that in the browser tab only (`atlas-state`), for the same address and the same version of the page.

### Where a step points, and what it shows

- `part` is the part the reader looks at or touches. Never a sealed one (pump, boiler, valve, board), unless the step is done by ear.
- `app/aim.js` lists the steps about something that is not on the machine, such as your own grinder or the wall outlet. The drawing then keeps the mark on the place of the symptom and the card names the thing.
- Which part a step marks follows from its drawing, not from the words alone: `WHERE` in `app/aim.js` says where each drawing is done ("reset the oil life in the menu" is done at the dash, not at the oil cap; the black jumper clamp goes to bare metal, not to the battery). Plain lists use it directly. In a guided check write the same part in `part`; `tests/aim.test.js` names every step that marks something else. A new drawing that is always about one part gets a line there. A fuse step marks the box it names (`cars-own.js`).
- `CARE` in `app/aim.js` lists the drawings of things to leave alone for now: a hot coolant cap, a steaming hood, a wet plug. Their mark is yellow and says "Do not open yet" or "Look, do not touch" instead of "Checking now".
- `SPOT` in `app/aim.js` names one small place inside a part (brake pedal, dipstick, plug, power switch, group lever). The meshes in the model files carry the same name in `userData.spot`; `spot()` says which step goes to which. Only places every model shares, or places `coffee-places.js` has read for that model, may be named. `tests/aim.test.js` builds every drawing and checks that the place is there.
- `app/places.js` holds where the 12-volt battery, fuse box, washer tank, fuel door, charge port, coolant tank, air filter box and cabin filter are on each car, with the page of its manual. When the washer tank and the coolant tank share a side, the page warns not to mix them up. A car without an entry is drawn the usual way and says "rough position". Never fill one in from memory.
- Three facts in a car's record also change its drawings and steps (`app/cars-models.js`): `gauge` (the oil level is on a screen: `run` = only with the engine running), `parks` (the parking brake has no control of its own, or comes in two kinds) and `lugs`. How the parking brake lets go is taken from the model's step in `app/cars-steps.js`.
- In `app/cars-models.js`, `ROAD` holds what a hand touches at the roadside: where the spare and the jack are, where the jack goes, and where the towing eye screws in. A car sold without a spare answers with `hondaKit`. `GROUND` names the ground point for a jump start.
- General answers name parts that most models have. `app/cars-fit.js` rewords them for the cars without that part (no spare, fuel cap, dipstick, start-stop, HOLD button or metal key), going by the record: `gauge`, `stopstart`, `hold`, `cardkey`, `hev`, `ev`. When a new general answer names such a part, add a line there. On coffee machines `ready` and `steamready` say how this model shows that it is hot, and `nolime` marks a machine without a descale light. `tests/fits.test.js` checks all of it.
- In `app/models.js`, `ready` and `steamready` say how a machine shows that it is hot, when that is not a lamp that comes on, and `nobrush` marks a shower screen its manual says not to brush.
- `app/coffee-places.js` does the same for coffee machines: water tank, power switch, steam knob, steam wand and pressure gauge, as seen from the front, with the page of the manual. The three drawings (`model.js`, `auto-model.js`, `pod-model.js`) follow it, and so does the step that asks to find the switch. `null` means the manual does not show it, and the page then says "rough position".
- `app/pairs.js` gives every answer to a question for the eyes its own drawing. The words must be enough without it. A question without drawings has its reason in `NONE` (by ear, by feel, from memory, a number, nothing to compare).
- A step that turns, pulls, pushes or lifts something shows which way: `arrow`, `turn` and `way` in `app/pics.js` mark it. A knob gets a turning arrow only on a model whose manual names the direction (`opens` in its record in `app/models.js`). `tests/aim.test.js` lists the drawings without an arrow and why.
- A drawing that depends on the model reads its record, never its id: `steam` (button, dial, knob, lever, screen), `ctl`, `brand` and `e61` on coffee machines, `body` and `lugs` (wheel nuts or bolts) on cars. Look `lugs` up, never guess it: leave it out and the drawings show no number and the words say to go by the nuts on the car. `LUGS` in `app/cars-models.js` names the source when it is not the main manual. Numbers and orders are read from the step itself; `tests/pics.test.js` compares them.
- `app/recalls.js` lists the US recalls of each car, from NHTSA's public file. `tools/recalls.js` builds it: make and model must match exactly, and each recall is given a topic and our own words in `tools/recall-topics.txt`. A problem shows the recalls that may explain it. Only the VIN tells whether one car is included, so the page never claims it. The page names the day the file was checked. `.github/workflows/recalls.yml` fetches it every Monday and opens a pull request when something changed; if that fails, the old list and its date stay. A new recall nobody has read yet is listed as "new", under no problem.
- `app/bulletins.js` lists what makers told their repair shops about known faults (service bulletins filed with NHTSA). Written by hand in our own words after reading the PDF: the years and build dates it covers, how to tell, what the shop does and the number to say there. It is no recall and says nothing about who pays, and `tests/bulletins.test.js` refuses words that promise either. A gas-only bulletin is not listed for the hybrid. Leave out bulletins that were withdrawn, that are still looking for the cause, or that need a trim the page does not name.

## The guided line

One problem on one machine can be led from the first question to "fixed": Tell, Check, Decide, Do, Try. It is there for the Breville Bambino (BES450) with no water, on a window wider than 980 px. Everything else keeps the ordinary page, and `?line=off` shows the ordinary page here too.

- `app/line-data.js` holds what the line says, one entry per `section/model/problem`. A check from `flows.js` gets a shorter question, a job gets its plan, its steps, what each step should look like, what to do when it does not, and one sentence for the message to the maker in English, Spanish and Chinese. A step marked `gap` leaves the whole job unfinished when it cannot be done: the record says so, and `out` tells the maker how far it got (a descaler that never ran out does not count as descaling).
- `app/line.js` works out the screen from the trail of answers. It never decides an answer: the way through is the one in `flows.js`, so a flow without an entry still works and an entry cannot lead anywhere the flow does not.
- `app/line-view.js` draws the card. Its rows of buttons have fixed heights and places on every screen: yes left, no right, lesser choices under them, back at the lower left. Drawings stand above the buttons and never move them. `app/line-scene.js` draws the picture, `app/line.css` is the layout.

The ordinary page is drawn underneath as before, and the line presses its answers. That keeps one record, one danger rule and one set of sources. To add a machine or a problem, add an entry to `line-data.js`; `tests/line.test.js` walks every way through it and fails if a node has no words, a step has no source or a way does not end.
## How do I wash this?

A small section of its own, at `#laundry` or `#laundry/wool`, with a button beside the others in the header (`Laundry`). The washing machines link to it. It is no check of a fault: the reader picks the clothes, the fabric or a thing from the home (`GROUPS`), says what the care label allows, how dirty they are and which washer it is, and gets one plan and then one act per screen. At most four presses, five with a stain; the washer is asked once and kept in the browser (`atlas-washer`).

- `app/care-data.js` holds the words: the kinds of clothes and fabrics, each with what ruins it most easily (`harm`), cycle, water, spin, detergent and drying, and the page every line rests on. A line without a source is shown as our own advice. Where pages disagree, `note` says so. `STAINS` holds what to do about one spot before the wash, `SIGNS` the symbols of a care label. Each stain has two sets of words: `do` for ordinary fabric and `soft` for fabric marked `mild` and for anything washed by hand. `care.js` takes one of them, never both, so a page cannot ask for an enzyme detergent and forbid it in the next line. `spots` in a kind holds what that fabric's own maker says about a stain (Woolmark for wool) and goes before both; `nobleach` keeps bleach and color remover away. `care` is what to do between cleanings, shown when the label rules out water (a wool coat); `head` replaces the words above a stop page; `wet` marks a coat that may have a waterproof shell, which some washers must not wash.
- `app/care.js` works out the next question and the plan. Gasoline comes before everything, then the care label, then the washer's own manual (`never`), then the pages about the clothes. A setting the washer does not offer becomes the next gentler one, never a hotter or faster one. Anything with cooking oil on it, and anything without a label, is never tumbled.
- `app/care-view.js`, `app/care-pics.js` and `app/care.css` draw it. The rows of buttons stand in the same place on every screen, as in the guided line. `app.js` only opens it, closes it and hands over the language.

The names on the panel come from `PANELS` in `wash-models.js`: every washer there appears in the question "Which washer do you have?" by itself. An entry is one model, not a whole kind of washer, because panels differ from model to model: `id`, `kind` (the entry in `wash-models.js` it belongs to), `full` (its name) and `cycles` = `{ src, page, he, never, list }`. `list` has one entry per kind of cycle (`normal`, `heavy`, `delicate`, `wool`, `perm`, `towels`, `bulky`, `sport`, `sheets`, ...) with `name` as printed on the panel, `temps`, `temp`, `spins`, `spin` and `max` in pounds. `he` is the page that asks for HE detergent, and `never` names kinds of clothes its manual rules out, with the page (and `why`, when the manual says it in its own way). `put` sends a kind of clothes to the one cycle its manual names for it, `say` holds the words on this panel where they differ from the guide's (Samsung numbers its levels, Whirlpool says Fast and Slow), `byuse` lists the levels that have a number only on the panel, so the plan says that the word beside them is matched by use, and `note` is one line about its buttons. The plan names the washer's own manual first. Without that file, `OWN` in `care-data.js` stands in with the one washer read for this page.

`tests/care.test.js` walks every way through for every washer; `tests/browser/care.js` does it in a real browser at five window sizes.

## What to buy

Readers often do not know what a supply is called, so they cannot search for it. `app/buy-data.js` holds one entry for every kind of supply, written once: its name, the description to copy (`say`), the English words for a shop search (`find`), what is easily bought by mistake (`not`) and what to know before using it (`mind`). The list is short and fixed. Common trade names need no source; a figure, a part number or a word about safety does. No shop is recommended and no link pays anybody.

`app/buy.js` opens the small card. In Chinese it gives both languages, because US shops are searched in English. Google opens only when the reader presses it, and nothing is sent before that. The way in never moves the answer buttons: in the laundry guide it is the supply in the plan and a link on the line above the question.

A section adds supplies of its own in its own file, without touching the shared one:

```js
(root.AtlasBuys = root.AtlasBuys || []).push({ S: { key: ['Title', 'https://…'] }, items: {
  id: { name: ['中文', 'English'], say: ['中文', 'English'], find: 'english words', not: [], mind: [], src: ['key'], fit: true, on: { dryer: /lint brush/i } } } });
```

`fit` adds the model on the page to the description and the search. `spec` is a pattern (with `g`) for the one figure the step itself gives, such as `54 mm`; it is added too, and nothing is added when the step gives two. `on` names the section (its id in `sections.js`) and a pattern: the supply is offered at every step there whose English words match. Ids are used once in the whole site; `not`, `mind`, `src`, `fit` and `on` may be left out. `tests/buy.test.js` checks the shared list and which supply each plan of the laundry guide asks for.

## A new section

A section is a new kind of thing, such as the 3D printers. It brings files of its own and changes none of the answers of the older ones. The printers are the example to copy: every file named `printer-…` is theirs alone.

1. **Entry**: one line in `app/sections.js` with its id, address, names and `own: true`. `word` lists only words that mean nothing else: "nozzle" and "bed" are left out, since coffee machines and cars have them too. `mark` is a part no other section has.
2. **Dangers first** (`printer-kb.js`): the parts, the sources and `risk(question)`. Every finding is `vague`, so it counts in another section only when the question names this kind of thing. `HARMLESS` lists what sounds dangerous here and is not ("print a fire truck", "the filament melts"). `covers` in the same file names the sections whose harmless phrases this one judges itself. Write the danger sentences and the ordinary ones before the rules, and keep some of them unread until the end.
3. **Answers** (`printer-models.js`, `printer-flows.js`): the models, their systems of the drawing and one function per problem, worded for each model from its maker's pages. `own` of a family lists the maker's pages that are about this model. An answer that rests on none of them is shown as general, also when another maker's page supports it. The short name of a family must not be the id of a model anywhere on the site (`node tools/replay.js <id>` would take it for that model).
4. **Drawings** (`printer-model.js`, `printer-pics.js`): the 3D drawing, a picture for every step and for every answer to a question for the eyes. `app/aim.js`, `app/steps.js` and `app/looks.js` need no change unless a drawing is always about one part.
5. **How it works** (`printer-works.js`): at least one demonstration.
6. **Words** (`printer-pack.js`): everything the page says in this section, in both languages, and its stop warnings with their sources. What one maker says about a danger goes in `stop`, which adds it only on that maker's own models. It adds itself to `AtlasPacks`. When one of its files did not arrive it adds nothing, and the button of the section goes away.
7. **Search**: names and names we do not cover in `named.js`, everyday sentences in `says.js`, and `tools/learn.js`. The search has to work without the small model (`hear.js`), which is trained later: until then `fitting` in `match.js` returns null for the new section. The sentences that measure it are never taught.
8. **Page**: the scripts and the button in `index.html`, and the files in `SPARE`. On a phone the sections have a row of their own that slides sideways.
9. **Tests**: `tests/printer.test.js`, its groups in `tests/browser/run.js` and `answers.js`, and `tools/coverage.js`. `tests/printer.test.js` also loads the section and asks the older ones the same questions again: nothing may change there.

The e-bikes (`ebike-*.js`) show the one thing the printers did not need: a section that shares its words with an older one. A bike has brakes, tires and a throttle too, so `sections.js` lists under `over` the words that still mean a car while a bike is named or open. A model may also carry `site`, a pattern for the maker's pages about it, so that the label under an answer tells its own pages from those of its sister models.

The robot vacuums (`vacuum-*.js`) are a small section: six files, one guided check worded for each maker, and plain lists for the other problems. `vacuum-models.js` holds the families (`V`), the lists by maker (`charge`, `dock`, `jam`, `wifi`, `code`) and the pages behind each list (`FROM`). They have no "how it works", because the maker's pages do not say it (`none` in the pack, and a line in `MEANT`), and they add their names to `named.js` from `vacuum-models.js`. After each thing that is cleaned, the same patch of floor is tried again, so a cause is named only once the patch came out clean. The next kinds of household machine can start from here.

A code or a bare number typed with the model chosen opens its answer, with one line above it that says what the code means there and whose page says so. `A.codesOf` in `auto-models.js` does it for a section from the same list the reader sees (`{ list, models, route, see, bare }`): it wraps `search` and adds `asked`, which `askedLine` in `app.js` shows. A code that means nothing is wrong (LG's Cd and CL) says so and opens no repair. A number that is not in the list is said to be missing, never guessed.

The dishwashers (`dish-*.js`) were made from it. After each step the shortest cycle is run again. Coffee parts go into a dishwasher too, so `word` in `sections.js` leaves out a dishwasher that something is put into. Each maker has a family of its own in `dish-models.js`: water at the bottom is a guided check in the order of that maker's pages, and the other problems are plain lists, each with its sources in `FROM`. A look that finds nothing wrong (a little clear water) opens a page that says so, and does not count as a repair. The washing machines (`wash-*.js`) follow the same plan; there the first question after the kind of washer is when it began, since one that was just installed starts with its shipping bolts. They are listed by maker and by door, front load or top load, because the makers write one page for all of a kind; what differs between makers stands in `V` in `wash-models.js`, and a model with a manual of its own gets its own entry. `PANELS` lists the cycles of single models for the laundry guide (see "How do I wash this?"), and only where the model's own guide gives the temperatures and the spin of every cycle. What a maker forbids stays with that maker: Whirlpool says to leave the inlet screens in place, LG and GE say to take them out, so `screen` in `V` differs. The dryers (`dryer-*.js`) follow the dishwashers: no heat and slow drying are guided checks that lead into each other, the rest are lists. The check for no heat asks whether the dryer is electric or gas, and each way names its kind in its first words. Codes stand in `CODES` by maker, because the same letters mean different things. Typing a code first says what it means: `codesOf` reads that from the same lines, so a code is written once. A family with `dry: 1` has no vent (Bosch, Miele): it gets the condenser, the lower filter and the water container in the drawing and in its checks, two lists of its own (`drwater`, `drcare`), and no step about a duct. The refrigerators (`fridge-*.js`) follow the dryers; a refrigerator needs a day to show a change, so every step of its two checks ends with 24 hours, and `demo` in `V` holds how each maker's shop mode is left. The ranges (`range-*.js`) are listed by maker only. A burner that will not light, an oven that stays cold and a temperature that is off are guided checks, and the oven asks for gas or electricity as the dryers do. A smell of gas always ends in the stop page, and no step touches a gas pipe, a shut valve or the regulator. The spark of an igniter and burned food are taken out in `HARMLESS` in `range-kb.js` before the danger words are looked for, except beside a plug or a heating element. "Range" alone means an electric car's, so `word` in `sections.js` needs a word beside it.

Warranty terms go in `decide.js`. `tools/replay.js` only knows coffee machines and cars. What the maker recalls goes into an answer of its own with its government page, as for the A1.

## A source

`app/origins.js` works out what kind each source is from its title and address: this model's maker, the maker in general, a maker's manual on a third-party site, government, or third party. The page groups sources that way. Repair records and answers searched on the web carry their own labels.

A source is `[title, https address]`. Each link in `relations.js` names the source and its page, and the day the two were compared. `general` marks advice that is not from this model's maker, and the page says so. A figure nobody could find is `null` and shows as "not in the sources". It is never guessed.

The key figures of the cars (oil, wheel nut torque, the note on tightening, the wait after a cold start, key battery, coolant, brake fluid) and of the coffee machines (tank, portafilter, time to switching off) are listed in `tools/figures.json` with their source, page and the day they were compared. `online` means read on the maker's site, with no saved copy.

`node tools/source.js camry` shows them for one model. `node tools/source.js --hit <source>` lists everything that rests on a source, and `--hit camry/lug` everything that uses one figure.

When a source is withdrawn, or two sources disagree, write it in `app/held.js`. The figure is then shown as "not in the sources", answers and checks that rest on it alone fall back to the general version or disappear, and nothing else changes. Take the line out once a new source is found. `tests/held.test.js` tries this for every source and every figure.

## A model

`node tools/model.js <id>` checks all of this and names the file for whatever is missing. The tests refuse a model that is not finished.

1. **Name and sources**: brand, name, and the manual or maker's page
2. **Found by its name**: a line in `named.js`, so that a question naming it opens the right model
3. **Parts and systems**: which parts it has, each in one system of the drawing
4. **Answers**: the shared ones apply by themselves; write only what this model's manual says differently
5. **Guided checks**: every one that the other models of its kind have
6. **How it works**: at least one demonstration, with a simulation for each
7. **Warranty**: the maker's terms, for "Repair or replace?"

When a machine rightly lacks something, such as a brewer that owners cannot remove, the reason goes in `MEANT` in `tools/model.js`.

### Adding one

1. Save its manual in the private library and note the page for each statement.
2. Add its line to the models file of its kind: `models.js` (with a portafilter), `auto-models.js` (fully automatic), `pod-models.js` (pods) or `cars-models.js`.
3. Run `node tools/model.js <id>` and work through what it lists, until every line says `ok`.
4. Compare its key figures with the manual and add them to `tools/figures.json`.
5. For a car, look up the places in `app/places.js`, and whether it has a dipstick, in its manual and add them. For a coffee machine, look at the overview drawing in its manual and add a row to `app/coffee-places.js`.
6. Run `node tools/coverage.js --write`, then the tests, and open the pull request.

A model of a known kind needs data only. `node tools/replay.js sentra` proves it: in a copy of the site it takes one model out completely, puts its data back file by file, and compares the result with the original. `tests/replay.test.js` does this for one model of each kind: a gasoline car, an electric car, a machine with a portafilter, a fully automatic one and a pod machine. The same command works for every other model, and `node tools/replay.js --all` checks in about a minute that each of them can be taken out without changing another one. Two rules keep it so. A source key is used once in the whole site, cars and coffee together. A general answer that quotes the manual of one model names it with `cite('camry tucson')`: the manual is a source in the library and stays when the model goes. If adding a model means changing page logic, that is a gap in the framework, not a job for that model.
