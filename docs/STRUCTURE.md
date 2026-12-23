# How Repair Atlas is put together

Three things are fixed: how a page is laid out, what an answer contains, and what a model must have. A new model fills in the same form. It does not get a page or a format of its own.

## The page

| Place | What it answers | Address |
|---|---|---|
| Section | What kind of thing is broken? | `#coffee`, `#cars` |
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

A guided check adds one question at a time. Each question names the part to look at, a picture, the answers and where each leads, and at least one link in `relations.js` that says why. "Not sure" is always one of the answers. When an answer leads into another check, the answers so far go with it: `fill` in `flows.js` takes over what was already said, so nothing is asked twice, and Back returns to the check before. What the reader could not tell is listed as not sure, apart from what was seen. What was not done is listed as not done and never counts as evidence: a possible cause may only come from something seen or tried. A step left out may add one line on how to stay safe until it is checked.

Problems that every car has share one check (`sorts.js`, `sorts-more.js`). Where a car's own manual says more, `cars-own.js` puts it into that step: `cars-fuses.js` holds the fuse boxes and fuses of each manual. What a manual does not say is left out, and the step stays marked as general.

Three things are kept apart and never mixed: what the reader saw, what a source says, and what follows from the two. A cause is a possibility until the reader confirms that the problem is gone.

### Where a step points, and what it shows

- `part` is the part the reader looks at or touches. Never a sealed one (pump, boiler, valve, board), unless the step is done by ear.
- `app/aim.js` lists the steps about something that is not on the machine, such as your own grinder or the wall outlet. The drawing then keeps the mark on the place of the symptom and the card names the thing.
- `app/places.js` holds where the 12-volt battery, fuse box, washer tank, fuel door and charge port are on each car, with the page of its manual. A car without an entry is drawn the usual way and says "rough position". Never fill one in from memory.
- `app/pairs.js` gives every answer to a question for the eyes its own drawing. The words must be enough without it. A question without drawings has its reason in `NONE` (by ear, by feel, from memory, a number, nothing to compare).
- `app/recalls.js` lists the US recalls of each car, from NHTSA's public file. `tools/recalls.js` builds it: make and model must match exactly, and each recall is given a topic and our own words in `tools/recall-topics.txt`. A problem shows the recalls that may explain it. Only the VIN tells whether one car is included, so the page never claims it.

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
5. For a car, look up the five places in `app/places.js` in its manual and add them.
6. Run `node tools/coverage.js --write`, then the tests, and open the pull request.

A model of a known kind needs data only. `node tools/replay.js sentra` proves it: in a copy of the site it takes one model out completely, puts its data back file by file, and compares the result with the original. `tests/replay.test.js` does this for one model of each kind: a gasoline car, an electric car, a machine with a portafilter, a fully automatic one and a pod machine. The same command works for every other model. If adding a model means changing page logic, that is a gap in the framework, not a job for that model.
