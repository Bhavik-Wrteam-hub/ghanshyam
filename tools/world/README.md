# The 3D world: how it is made

Only needed when the 3D itself changes. Words, numbers and photos are changed in `ghanshyam-group/site-content.js` and need nothing from here.

You need [Node.js](https://nodejs.org) 20 or newer and Google Chrome. Blender 5 is only needed to change the models. Once, in this folder:

```bash
npm install
```

## Change how the world looks or moves

The code the website runs is in `src/`:

| File | What it holds |
|---|---|
| `moods.js` | The six hours of the day: sky, sun, haze and lamp colours |
| `camera.js` | How a view is described and how the camera travels |
| `island.js`, `salt.js`, `sky.js`, `light.js` | The land, the salt around it, the sky and the shadows |
| `life.js` | What moves on the island: trucks, conveyors, flamingos, smoke |
| `column.js`, `globe.js`, `sieve.js` | The journey's sand column, the globe, the sieve test |
| `materials.js`, `engine.js`, `pack.js`, `util.js` | Surfaces, the drawing loop, loading the models, small helpers |

After a change, build the one script the website loads:

```bash
npm run build
```

`npm run watch` does the same on every save. Where the camera stops on each page is not in here: see "How it is built" in the main README.

## Change the models

Everything is built by script in Blender, so nothing has to be opened by hand. `blender/slices.py` holds the five lands, `props.py` the machines and buildings, `gg.py` the tools they share.

1. Bake one land. The names are `silica`, `kaolin`, `minerals`, `processors`, `farm`, `works` (the plant at night), `plaza` (the seal) and `parts` (trucks, birds and other small things). Add `draft` at the end for a quick, rough one.

```bash
blender -b --factory-startup -P blender/bake.py -- kaolin /tmp/baked
```

2. Pack it for the browser:

```bash
npm run pack -- /tmp/baked kaolin
```

3. Make the lighter copy for phones:

```bash
npm run slim -- kaolin
```

**Bake one land at a time.** Three at once used up this Mac's memory and it restarted.

## Take the pictures again

These are photographs of the running website, so take them after any change to the 3D or the camera stops.

| Command | What it makes |
|---|---|
| `npm run stills` | The scenes shown when a browser cannot draw 3D |
| `npm run previews` | The six link previews |
| `npm run land` | Each company's land on its own, for the menu and the journey |
| `npm run hours` | The six hours on the brand page |

`stills` and `previews` take names, to make only some of them: `npm run stills -- dawn,kaolin-hero`.

The industry objects are rendered in Blender (`blender/objects.py`) and turned into website pictures with `npm run objects -- <folder>`. `npm run dots` rebuilds the globe's land.

## Check the pages

Start the preview server from the project folder with `python3 tools/serve.py`. Then, in this folder:

```bash
npm run check -- web 1440x900x1
```

It scrolls through every page the way a visitor does and lists errors, dead links, words that never appeared, links that something covers, missing names and pages wider than the screen. Other modes are `file` (opened by a double-click), `calm` (reduced motion), `flat` (no 3D) and `review`. For a phone, use the height that can really be seen between the browser's bars, not the whole screen: `390x664x2` for an iPhone, `360x668x2` for a common Android phone, `375x553x2` for an iPhone SE.

To photograph one place on one page:

```bash
npm run shoot -- http://localhost:8765/kaolin.html /tmp/kaolin 1440x900x1 open "#process"
```

Run one of these at a time: each opens its own Chrome with the full 3D.
