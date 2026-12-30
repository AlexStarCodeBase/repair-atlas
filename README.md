# Repair Atlas

[![Repair Atlas: find the right fix](app/social-preview.jpg)](https://alexstarcodebase.github.io/repair-atlas/)

A free, interactive 3D guide to finding out what is wrong with cars, coffee machines, home appliances, 3D printers and e-bikes. Pick a model, click the part that is acting up or describe the problem in your own words, and follow the checks one step at a time. Every step has a picture and every answer links its sources.

**[Open Repair Atlas](https://alexstarcodebase.github.io/repair-atlas/)** (beta; nothing to install, no account)

- **Find the problem** by words, by part on the 3D drawing, or by picture, including car warning lights. Unusual words are explained beside the step
- **Check a repair quote** for common car jobs such as brakes, a 12-volt battery or the AC, and for home appliances (control board, drain pump, compressor, motor, heating element, ice maker and more): what is missing from it, and what to ask the shop, in English, Spanish or Chinese. It gives no verdict on the price
- **Repair or replace?** Warranty and free checks come first, then the costs you fill in
- **How do I wash this?** The cycle, water, spin, detergent and drying for clothes, coats, shoes and bedding
- **What to buy**: press a supply or part in a step to get a description you can copy

The answers are written in advance from makers' manuals, help pages and other linked sources; no chatbot makes them up while you read. The page opens in Chinese if your browser is set to Chinese, and in English for everyone else. The button at the top right switches, and your choice is remembered.

> **Disclaimer.** Repair Atlas is a knowledge base we put together from the sources shown. It may contain mistakes. It is for information only and is not professional repair advice. You act on it at your own risk and, as far as the law allows, we accept no liability for any loss, damage or injury. The manual for your model comes first. If unsure, use a professional.

## What it covers

The library keeps growing, and the model menu on the site is always the current list.

| | Models | What it helps with |
|---|---|---|
| **Cars** | More than 80 models from over 30 brands sold in the US, gasoline, hybrid and electric, with the manual year shown for each | Will not start, warning lights, brakes, overheating, AC, leaks, noises, electrics, everyday questions |
| **Coffee machines** | More than 40: espresso machines with a handle, fully automatic ones, and Keurig and Nespresso pod machines | No water, weak steam, leaks, no heat, coffee that runs too fast or slow or tastes wrong |
| **Washing machines** | LG, Samsung, GE, Whirlpool, Maytag, Amana, Speed Queen, Electrolux, Bosch and Miele, and the LG WashTower | Door, not starting, leaks, filling, draining, smells, shaking, codes |
| **Dryers** | LG, Samsung, GE, Whirlpool, Maytag, Amana, Electrolux, Frigidaire, Speed Queen and Kenmore; without a vent, Bosch and Miele | No heat, takes too long, stops early, not starting, noise, smells, codes, the vent |
| **Refrigerators** | LG, Samsung, GE, Café, Whirlpool, Maytag, KitchenAid, Amana, Frigidaire, Electrolux, Bosch, Kenmore, Hisense, Sub-Zero, Fisher & Paykel, Haier and Thermador | Not cold enough, no ice, no water, leaks, noises, frost, food that freezes, codes |
| **Ranges and ovens** | GE, Café, Whirlpool, Maytag, KitchenAid, Samsung, LG, Frigidaire, Electrolux, Bosch and Kenmore, by brand, gas and electric; 93 groups, 14 of them wall ovens and 21 cooktops without an oven, such as GE JB645 and JGBS66, LG LREL6323, the wall oven Bosch HBL5351UC or the cooktop Whirlpool WCG55US by their own manuals | A gas burner that will not light, an oven that stays cold, a temperature that is off, clicking, an electric burner that stays cold, codes, a locked door, cracked glass, knob recalls |
| **Dishwashers** | Bosch, Whirlpool, KitchenAid, Maytag, GE, Samsung, LG, Frigidaire and Miele | Water left at the bottom, dirty or wet dishes, leaks, not starting, codes |
| **Robot vacuums** | iRobot Roomba, Roborock, Shark and eufy | Debris left behind, charging, finding the base, stuck brushes and wheels, errors, Wi-Fi |
| **3D printers** | Bambu Lab, Elegoo and Creality | Prints that do not stick, stringing, layer shifts, clogs, heating, codes |
| **E-bikes** | Lectric, Aventon and Rad Power Bikes. The RadRunner models start with the battery number, because of a US fire warning | No power, no motor, error codes, charging, range, brakes |

Some appliances are covered by exact model and others by brand. Where we could not find a figure for a model, the page says so.

Answers for espresso and fully automatic machines also show **real repairs**: what happened to 378 home espresso machines taken to community repair events, including the ones that could not be fixed. The records rarely name a model, so they are shown by problem, as plain counts, and never as a brand ranking.

When the library has no reliable answer, it lists the closest entries and labels them as guesses. Dangerous situations such as smoke, shock, a smell of gas or brake failure show a stop warning instead of repair steps.

## Run it

Open `app/index.html` in a browser. There is no build step.

Run the tests with Node.js:

```
node tests/all.js            # every test file, several side by side; node tests/all.js cars runs one
```

Test the page itself in a real browser (needs Playwright with Chromium; nothing is sent out). Name one or more groups to run only those: `risk web match layout reach replay map works speed`.

```sh
npm install --no-save playwright && npx playwright install chromium
OUT=/tmp/atlas node tests/browser/run.js
node tests/browser/pace.js copy/app was/app   # how long a slow device waits, now and in an earlier version; how to make the copies: job `pace` in .github/workflows/site.yml
perl tests/safari/run.pl   # on a Mac: the main paths in the real Safari, on the published site
```

`node tools/links.js` opens every source link and lists the ones that are gone. GitHub runs it every Monday (Actions > Check source links) and marks the run as failed when a page is dead.

`node tools/coverage.js` lists what each model is covered for and what was added or removed since the last count (`tests/coverage.json`).

To go back to an earlier version of the site: Actions, "Test and publish site", Run workflow, and give the commit. Saved records stay in the reader's browser. Add `?web=off` to the address to switch the web lookup off.

## Where things are

[docs/STRUCTURE.md](docs/STRUCTURE.md) says how a page, an answer and a model are put together, and how to add a model. `node tools/model.js` lists what each model still lacks. `node tools/source.js` shows where a figure comes from and what rests on a source.

- `app/route.js`: the address of each model and problem, such as `#cars/camry/nostart`
- `app/app.js`: page logic. Each category is one entry in `PACKS`
- `app/plain3d.js`: draws the same 3D model without the graphics card when the browser has no WebGL
- `app/kb.js`, `app/models.js`, `app/model.js`: coffee machine answers, models and 3D drawing
- `app/cars-kb.js`, `app/cars-models.js`, `app/cars-model.js`: the same for cars
- `app/cars-more.js`: everyday car trouble that is not a worn part (windows, doors, wrong fuel, a battery that keeps going flat, resets), with its drawings and the steps that differ by model
- `app/cars-daily.js`: more everyday car questions in the same form (beeping, cruise control, mirrors, smells, scratches), and what to tell the shop at the end of the older answers
- `app/coffee-ask.js`: the same kind of questions about a coffee machine that is not broken: how long to warm up, whether it can stay on, which basket or pods, first use, lattes and iced coffee, what is dishwasher safe, water spilled on it, another voltage, insects, storage by model, what to check on a used one
- `app/cars-ask.js`: questions people would otherwise ask a search engine, a forum or a shop: fuel grade and EV charging by model, what a fault code means and what not to buy yet, whether a service is really due (each car's own schedule), whether a quote is fair, one tire or four, buying used. A question about cost gets the US average range for the repair it leads to (`PRICE`, `COSTS`), with the survey it comes from linked; repairs with no reliable average get no figure. `info` marks the line that answers the question; these entries show on one page instead of step by step
- `app/cars-road.js`: questions from the road, the shop and selling: long downhills, rain, sleeping in the car, finding a shop, a repair that did not hold, a refused warranty claim, wrong coolant, a battery swap, a small spare's limits, selling the car
- `app/cars-keep.js`: owning a car: snow chains by model, a fallen mirror or headliner, a totaled car, worn bearings and axles, brakes and oil at home, charging an electric car at home, plugs and one-pedal driving, lost plates, the end of a lease
- `app/named.js`: which model a question names, so the page can offer to switch to it, and which names leave the version open (`OPEN`: "Corolla" is a sedan or a hatchback), so that nobody guesses it
- `app/match.js`: finds answers by meaning when the exact words do not match; the reader always picks
- `app/steps.js`: turns each step into a picture, short lines and the part to light up, without changing the words
- `app/line.js`, `app/line-data.js`, `app/line-view.js`, `app/line-scene.js`, `app/line.css`: the guided line, one screen at a time from the question to the repair and the try-out (Bambino, no water; computers only). See [docs/STRUCTURE.md](docs/STRUCTURE.md#the-guided-line)
- `app/care.js`, `app/care-data.js`, `app/care-view.js`, `app/care-pics.js`, `app/care.css`: "How do I wash this?", from the kind of clothes to the cycle, water, spin, detergent and drying. See [docs/STRUCTURE.md](docs/STRUCTURE.md#how-do-i-wash-this)
- `app/buy.js`, `app/buy-data.js`, `app/buy.css`: "What to buy": press a supply and a small card opens with a description to copy, for a shop search or an AI tool. See [docs/STRUCTURE.md](docs/STRUCTURE.md#what-to-buy)
- `app/flows.js`: guided checks that ask one question at a time: no water, weak steam, a leaking handle, water underneath, no power and no heat, on all 19 machines with a portafilter. Steps rest on the model's own manual or its maker's help pages first. Where those say nothing, a general source is used and the page marks the step as general
- `app/brew-flows.js`: three more for the same 19 machines: coffee runs too fast, too slow, or tastes sour or bitter
- `app/cars-flows.js`: the guided checks for cars: brake noise, shaking and pulling to one side (all 87; anything that could make the car unsafe ends at "do not drive, have it towed"), will not start (all 87 cars; the Teslas and the Rivian have their own version, "dead or will not shift to Drive", and the hybrids and the other electric cars start from the ready light), tire pressure light (all 87 cars, electric ones too), check engine light (80 cars with an engine; the seven electric ones have no such light and get "does not charge" instead), and engine overheating (the same 80; the electric ones get "range drops faster than expected"), AC not cold (all 87), glass that smears and glares on rainy nights (all 87; where the maker rules out abrasive cleaners on glass, polishing is left to a shop), and a key fob that does nothing (all 87; the Teslas and the Rivian start with the key card); anything beyond owner steps goes to a shop
- `app/says.js`, `app/match.js`: everyday sentences for each answer, and the search that learns from them in the browser. When it is not sure it shows three answers at most and asks one question
- `tools/learn.js`: works out before each publishing what that search would otherwise learn in every reader's browser (`learned.gz`, made anew each time and never committed). If a sentence, answer, title or rule here differs from the ones it was made from, the page does not use it and learns by itself
- `app/hear.js`, `app/small/`: a small language model that runs in the reader's browser (about 32 MB, fetched once after the page is up, skipped on a phone network or with data saving on). It only understands the wording and points at an answer that is already written; it never writes or changes one, the danger rules go before it, and the search works without it. Where it comes from and its licenses: `app/small/NOTICE.txt`. A newly trained one goes in with `node tools/small.js <folder>`; answers written after it was trained are found by the other two ways
- `app/narrow.js`: the kinds of trouble that question offers, and which answers stand under each. A new answer without a place here is shown under the last kind (tests/narrow.test.js names it)
- `app/sorts.js`: guided checks for problems that every car or every machine with a portafilter has (steering, weak engine, gearbox, battery that keeps going flat, heater, noises, smells, lights, windows, doors, parking brake, wipers, water inside, beeping; pump air, water sensor, drips, a handle that will not lock, a tripped breaker). One function per problem, fitted to each model. A model with an answer of its own keeps it
- `app/sorts-more.js`: the same for the less common problems (traction light, misted windows, phone and camera, alarm, seat belts, cruise, driver assistance, mirrors, key that will not turn, cabin light, start-stop, emissions test, wrong fuel and others; low pressure, spraying, grounds in the cup, wet pucks). `sorts.js` reads it and puts it on the models
- `app/cars-fuses.js`: where each car keeps its fuses and which one feeds the windows, wipers, lights and so on, with the page of that car's manual
- `app/cars-steps.js`: steps each car's manual describes in its own way: resetting one-touch windows, freeing a stuck shift lever, the remote start buttons, releasing the parking brake, taking an electronic gearbox out of Park, resetting a gearbox in its protection mode, switching off traction control when stuck. An entry with only a page means that the manual says the same as the general step
- `app/coffee-steps.js`: the same for the home espresso machines: letting air out, freeing a slipping handle, how far it locks, the pump test with a blind basket
- `app/cars-own.js`: puts what a car's own manual says into the steps of `sorts.js` and `sorts-more.js`, so that they name the fuse, the button or the number of seconds for that car
- `app/held.js`: sources that were withdrawn and figures in doubt; whatever rests on them is no longer shown
- `app/relations.js`: why a check looks at a part, with the manual page that says so
- `app/auto-*.js`: the fully automatic machines: their models and answers, guided checks, how they work, drawings and 3D shape. They load after the files for the other coffee machines and add to them
- `app/pod-*.js`: the same for the pod and capsule machines
- `app/works.js`, `app/works-view.js`, `app/works.css`: how a machine works, step by step, and a "what if" simulation next to it, for the same 19 machines. Pipes inside are never drawn, and a simulation stops where the manual says nothing
- `app/cars-works.js`: the same for all 87 cars: how a gasoline car starts (74), how the hybrid version starts (the 36 of them that are also sold as a hybrid), how a hybrid starts (6), how an electric car drives off (7), and how the car knows a tire is low (87). A sentence from a general source says that it is not from the model's manual
- `app/cars-quote.js`: the other jobs that card can check, a 12-volt battery, the AC, an alternator, a starter, tires, shocks or struts, spark plugs, a water pump, a wheel bearing, transmission fluid, a catalytic converter, a CV axle, a timing belt, a radiator, a head gasket, a replaced or rebuilt transmission, a fuel pump, ball joints or control arms, a coolant change, a brake fluid change, cleaning the fuel injectors, a wheel alignment, and a whole list in one price such as a 60,000-mile service (the words from spark plugs on are in `app/cars-quote-more.js`): the words they are known by, the evidence a shop should have (test report and battery model; proof that the compressor failed, leak check, cost lines; charging test; tread depth; what was found on each shock; with two or three jobs in one price, the main proof for each and a price for each) and what goes with what the reader sees.
- `app/quote.js`: checks a shop's quote for brakes (front, rear with discs or drums, or both axles at once, each axle with its own parts and thickness), and for the jobs in `cars-quote.js`. It reads the amount, the parts and what the shop already showed from the reader's words, lists what is missing, and writes the question for the shop in English, Spanish and Chinese. It gives no verdict on the price and sends nothing. `named.js` reads the model year: when a car's figures come from another year, the whole page stays general.
- `app/quote-es.js`: a quote typed in Spanish. It reads danger from the Spanish words first, and any word it does not know leads to the question about danger before a price is shown. The rest is turned into the plain English words `quote.js` knows, so there is one set of rules, and the card, the warnings and the general advice come back in Spanish. The same jobs are read as in the other languages (brakes, 12-volt battery, AC, alternator, starter, tires, shocks, spark plugs, water pump, wheel bearing, transmission fluid, catalytic converter, CV axle, timing belt, radiator, head gasket, transmission, fuel pump, ball joints and control arms, coolant, brake fluid, fuel injector cleaning, wheel alignment, service packages); the rest of the site stays in English and Chinese. No native speaker has checked the Spanish yet
- `app/home-quote.js`: checks a quote for a home appliance: a control board (washing machine, dryer, refrigerator, dishwasher, range), a drain pump (washing machine, dishwasher), a circulation pump (dishwasher), a drum bearing, door seal, or door or lid lock (washing machine), a water inlet valve (washing machine, refrigerator, dishwasher), a motor (washing machine, dryer), a heating element, thermal fuse, igniter or belt (dryer), or a compressor, ice maker, fan, defrost heater, door gasket or refrigerant recharge (refrigerator), or an igniter, spark module, heating element, burner, temperature sensor, door lock, door hinge, door glass, burner switch, oven gas valve, convection fan or glass top (range or oven). It keeps the service call fee apart from the price, says what to rule out first and how long LG, Samsung, Whirlpool, Maytag and KitchenAid cover a refrigerator's compressor, and writes the questions for the shop in English, Spanish and Chinese. It gives no verdict on the price. No native speaker has checked the Spanish yet
- `app/shopnote.js`: two moments with a shop, read from the reader's own words. A repair that did not last (so far the AC of a car): it asks whether it ever worked afterwards and writes the note for the shop in English, Spanish and Chinese, with only what was confirmed; unknown warranty terms are asked about. And the amounts around "repair or replace": still to pay, already paid, price of a new one. `decide.js` weighs them; an unknown amount is never zero.
- `app/decide.js`, `app/decide-view.js`, `app/decide.css`: "Repair or replace?" for every machine and car. Danger comes first, then the warranty, then the free checks, then the costs the reader fills in. It also makes a repair record the reader can edit, copy, download or keep in the browser. Nothing is uploaded
- `app/pics.js`: our own simple drawing for every step
- `app/cases.js`, `app/real.js`: real repair records for coffee machines, and the page that shows them
- `app/report.js`, `app/report.css`: the "This is wrong" form. It fills in the machine, answer and step, takes out personal details, and opens the report ready to submit
- `app/looks.js`: for readers who know no part names: what each problem looks like now and once fixed, plain words for parts and terms, and the warning-light picker
- `tests/`: search, danger wording and data checks

## Contributing

Found a wrong step? Use "This is wrong" under the answer, or [open an issue](https://github.com/AlexStarCodeBase/repair-atlas/issues/new) with the model and a link to the maker's page. Write steps in your own words. Do not add manual PDFs, copied passages, photos or brand logos. Do not turn anything the maker reserves for technicians into an owner step.

## 中文说明

Repair Atlas 是一个免费的 3D 维修自查网站，目前是测试版，不用安装，也不用注册。现在能查汽车、咖啡机、洗衣机、烘干机、冰箱、炉灶和烤箱、洗碗机、扫地机器人、3D 打印机和电动自行车。选好型号，点击出问题的零件，或者用自己的话描述问题，再一步一步排查。每一步都有图，每个答案都附来源链接。也可以直接看图找问题，包括汽车仪表盘上的警告灯。

除了排查故障，还可以核对常见的汽车维修报价（缺了什么、该问店家什么）、比较修和换、查衣服怎么洗，以及看步骤里的用品该怎么买。

答案都是根据厂家手册、官网和其他注明的来源事先写好的，不是聊天机器人临时生成的。内容还在增加，型号以网站上的菜单为准。浏览器设为中文时页面显示中文，其他语言显示英文；点右上角可以切换，下次打开会记住。

**[打开 Repair Atlas](https://alexstarcodebase.github.io/repair-atlas/)**

**免责声明：**Repair Atlas 是一个维修知识库，内容由我们根据注明的来源整理，可能有错漏，仅供参考，不是专业维修建议。按这里的内容操作，风险由你自行承担；在法律允许的范围内，我们不对由此造成的损失、损坏或人身伤害承担责任。请以你的机型手册为准，没有把握就找专业人员。

## License

[MIT](LICENSE), except `app/cases.js`. That file is adapted from [Open Repair Data](https://openrepair.org/open-data/) by the Open Repair Alliance and its partner organisations (July 2025 edition) and is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). We kept the coffee machine records, sorted them by problem and summarised cases in our own words. 3D rendering uses [three.js](https://threejs.org/) 0.147.0 (MIT, see `app/vendor/three-LICENSE.txt`). The 3D drawings are original and schematic. Brand and model names belong to their owners and only identify which product the steps are for. This project is not affiliated with or endorsed by them.
