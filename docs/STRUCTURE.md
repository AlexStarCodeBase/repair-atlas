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

A guided check adds one question at a time. Each question names the part to look at, a picture, the answers and where each leads, and at least one link in `relations.js` that says why. "Not sure" is always one of the answers.

Three things are kept apart and never mixed: what the reader saw, what a source says, and what follows from the two. A cause is a possibility until the reader confirms that the problem is gone.

## A source

A source is `[title, https address]`. Each link in `relations.js` names the source and its page, and the day the two were compared. `general` marks advice that is not from this model's maker, and the page says so. A figure nobody could find is `null` and shows as "not in the sources". It is never guessed.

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
4. Run `node tools/coverage.js --write`, then the tests, and open the pull request.
