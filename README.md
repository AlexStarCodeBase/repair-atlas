# Repair Atlas

An interactive 3D repair guide for coffee machines and cars. Pick a model, click the part that is acting up, describe the problem in Chinese or English, and follow the checks one step at a time. Every answer links its sources. On a computer, coffee machines show their systems first and their parts as you zoom in, and any part or system can be shown alone. The page opens in English; the button at the top right switches to Chinese and remembers your choice.

**[Open Repair Atlas](https://alexstarcodebase.github.io/repair-atlas/)**

> **Beta.** For information only, not professional repair advice. The steps have not been reviewed by a technician. You act on them at your own risk, and your maker's manual comes first.

## What it covers

- **Coffee machines:** 19 semi-automatic espresso machines from 9 brands
- **Cars:** 38 models from 30 brands sold in the US, with the manual year shown for each. Where we could not find a figure, the page says so

When the library has no reliable answer, it lists the closest entries and labels them as guesses. Dangerous situations such as smoke, shock or brake failure show a stop warning instead of repair steps.

## Run it

Open `app/index.html` in a browser. There is no build step.

Run the tests with Node.js:

```
for f in tests/*.test.js; do node "$f"; done
```

## Where things are

- `app/app.js`: page logic. Each category is one entry in `PACKS`
- `app/kb.js`, `app/models.js`, `app/model.js`: coffee machine answers, models and 3D drawing
- `app/cars-kb.js`, `app/cars-models.js`, `app/cars-model.js`: the same for cars
- `app/match.js`: finds answers by meaning when the exact words do not match; the reader always picks
- `app/steps.js`: turns each step into a picture, short lines and the part to light up, without changing the words
- `app/flows.js`: guided checks that ask one question at a time: weak steam on 11 coffee machines, no water on 9. A machine is added only when its own manual lists the causes
- `app/relations.js`: why a check looks at a part, with the manual page that says so
- `app/works.js`, `app/works-view.js`, `app/works.css`: how a machine works, step by step, and a "what if" simulation next to it, for the 13 coffee machines whose manuals we could check. Pipes inside are never drawn, and a simulation stops where the manual says nothing
- `app/pics.js`: our own simple drawing for every step
- `tests/`: search, danger wording and data checks

## Contributing

Found a wrong step? [Open an issue](https://github.com/AlexStarCodeBase/repair-atlas/issues/new) with the model and a link to the maker's page. Write steps in your own words. Do not add manual PDFs, copied passages, photos or brand logos. Do not turn anything the maker reserves for technicians into an owner step.

## 中文说明

Repair Atlas 是一个 3D 维修自查工具，目前有咖啡机和汽车两个版块。选择型号，点击出问题的零件，用中文或英文描述问题，再按步骤排查。每个答案都附来源链接。在电脑上，咖啡机先显示各个系统，拉近后显示零件，也可以单独看一个零件或系统。页面默认显示英文，点右上角的“中文”即可切换，下次打开会记住。

**[打开 Repair Atlas](https://alexstarcodebase.github.io/repair-atlas/)**

目前是测试版，步骤未经维修人员审核。内容仅供参考，不是专业维修建议，操作风险由使用者自行承担，请以厂家手册为准。

## License

[MIT](LICENSE). 3D rendering uses [three.js](https://threejs.org/) 0.147.0 (MIT, see `app/vendor/three-LICENSE.txt`). The 3D drawings are original and schematic. Brand and model names belong to their owners and only identify which product the steps are for. This project is not affiliated with or endorsed by them.
