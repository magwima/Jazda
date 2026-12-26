# Your own 3D models in Jazda!

The 3D view can use your Blender models instead of the built-in ones: the four skaters, street props (lamps, tram shelter, benches, bins, advert columns, bike racks, trees, bushes, planters, the kiosk, the road barrier, the tram) and buildings. Everything else (gameplay, collisions, tricks, animation timing) stays the same. A model you don't supply keeps the built-in version.

> **Skaters need models.** The built-in 3D skater bodies were removed in December 2026: each skater is an invisible skeleton plus its GLB body (Stary `stary.glb`, Stara `urban_star.glb`, Kuba `backpacker.glb`, Ola `starcap.glb`). A skater without its own model borrows another skater's model. If no skater model can load at all (for example the game was opened as a file instead of from the website), the game switches to the HD view.
>
> **The 2D pictures come from the models too.** The HD/Pixel racing sprites, the character-select portraits and the victory poses are sheets in `assets/chars/` rendered from these models. After changing a skater model, re-render them: serve the folder, run `node tools/render-sprites.mjs`, convert the PNGs to WebP and copy them to `assets/chars/`.

## 1. Where the files go

Put the `.glb` files in `assets/models/` and list them in `assets/manifest.json`:

```json
{
  "models3d": {
    "skaters": {
      "stary": "models/stary.glb",
      "stara": "models/stara.glb",
      "kuba": "models/kuba.glb",
      "ola": "models/ola.glb",
      "default": "models/skater.glb"
    },
    "props": {
      "kiosk": "models/kiosk.glb",
      "barrier": "models/barrier.glb",
      "stop": "models/tram_shelter.glb",
      "tram": "models/tram.glb"
    }
  }
}
```

- `default` is used for any skater without their own file. List only what you have.
- Models load over HTTP only (GitHub Pages, or `python3 -m http.server` in the game folder). If a file is missing or broken, the console says which, and the built-in version stays.

## 2. Skaters

**Rig.** One armature. You can skin the mesh to the bones (weights), or parent rigid parts to bones; both work. The game finds bones by name. Case, dots, spaces and underscores don't matter, and Rigify-style and Mixamo names also work.

| Joint | Name to use | Also accepted |
| --- | --- | --- |
| Pelvis (root of the legs and spine) | `hips` | `pelvis` |
| Upper body | `spine` | `chest`, `torso` |
| Neck | `neck` | |
| Head | `head` | |
| Left thigh / shin / foot | `thigh.L`, `shin.L`, `foot.L` | `upper_leg.L`, `calf.L`, `LeftUpLeg`, `LeftLeg`, `LeftFoot` |
| Right thigh / shin / foot | `thigh.R`, `shin.R`, `foot.R` | same with R / Right |
| Left upper arm / forearm / hand | `upper_arm.L`, `forearm.L`, `hand.L` | `LeftArm`, `LeftForeArm`, `LeftHand` |
| Right upper arm / forearm / hand | `upper_arm.R`, `forearm.R`, `hand.R` | same with R / Right |
| Skateboard (optional) | `board` | `skateboard`, `deck` |

The legs (hips, thighs, shins, feet) are required. Arms, neck, head and board are optional: missing ones simply stay in their rest pose.

**Hierarchy.** hips → spine → neck → head; hips → thigh → shin → foot; spine → upper arm → forearm → hand. Extra bones (fingers, a backpack, a cap, hair, a chain) are fine: they ride along with their parent.

**Rest pose.** Anything works: A-pose, T-pose or arms down. The game measures each bone's direction and corrects for it. Keep the legs straight and the feet flat at the rest pose.

**Size and facing.** Model at real size (about 1.6 to 1.9 m, feet on the ground at Z = 0 in Blender). The character faces Blender's **-Y** (the Front view, numpad 1), with its left hand on +X. The game scales the model so its leg length matches the game's, and puts the hips where the game expects them.

**Skateboard.** If the rig has a `board` bone, your board is used and flipped during tricks. Without one, the built-in board stays under your skater's feet.

**Materials.** Principled BSDF with a base-colour texture exports cleanly. Flat colours with a little texture painting suit the game's cel-shaded, ink-outlined look best. Avoid heavy glossy or metal settings on cloth.

**Polygon budget.** About 5,000 to 15,000 triangles per skater, and one or two 1024 × 1024 textures. Four skaters are on screen at once, including on phones.

## 3. Props

The front of each prop faces Blender's **-Y** (Front view). The base sits on the ground at Z = 0, centred on X. The game scales each prop to the width of the footprint it uses, keeping your proportions:

| Prop | Key | Width the game fits it to | Notes |
| --- | --- | --- | --- |
| Street kiosk | `kiosk` | 12 m | A gameplay obstacle; the hitbox stays the game's own. Front = the side with the sign and window |
| Road barrier | `barrier` | 7.6 m | A gameplay obstacle, jumped over. Keep it low (about 3 m tall at that width) |
| Tram shelter | `stop` | 4.2 m deep (X) | Model it for the right-hand pavement, with the back wall on +X and the open side towards -X (the road). The game mirrors it for the left side, so writing on it will appear mirrored there |
| Tram | `tram` | 8.2 m wide | Its length is stretched to the tram's length in the game. Front (windscreen, destination display) on -Y; you see its rear while you ride behind it |

## 4. Export from Blender

File → Export → glTF 2.0 (.glb), with:

- **Format:** glTF Binary (.glb)
- **Include:** Selected Objects (select the armature and its meshes); Custom Properties off
- **Transform:** +Y Up **on**
- **Data:** Mesh with UVs, Normals, Materials; Apply Modifiers on; Skinning on for rigged characters
- **Animation:** off. The game animates the bones itself
- **Compression:** off (keeps loading simple)

Then add the file to `assets/manifest.json` and reload the game. To check a rig before exporting, compare your bone names with the table above.


## Prop collections (one GLB, many props)

A file can hold several props as separate named objects; list each one as `file.glb#name`. The file is downloaded once.

```json
"props": { "lamp": "models/props/street_furniture.glb#lamp", "bld_block": "models/props/buildings.glb#block" }
```

Meshy-style "collection sheets" come as one merged mesh. `tools/split-props.mjs` splits them: it joins touching triangles into parts, groups overlapping parts, writes a thumbnail per part (`analyze`), then writes the parts you name as one GLB with a single resized JPEG texture (`export`). `tools/night-windows.py` finds the window panes in a building texture and makes a night light map; pass it to `export` with `NIGHT=` and the windows light up after dark.

| Kind | Used for | Sized to |
|---|---|---|
| `lamp` | street lamps (mirrored on the right-hand pavement) | 8.8 m tall |
| `stop` | tram shelters, open side to the road | 8.6 m long |
| `bench`, `bin`, `column`, `kiosk`, `barrier` | obstacles in the lanes, and benches/bins/columns as pavement dressing | the obstacle's collision width (and height for low ones) |
| `rack`, `bush`, `planter` | pavement dressing | fixed heights |
| `tree_oak`, `tree_birch`, `tree_spruce`, `tree_young` | street and park trees, a city-specific mix | up to 8.8 m |
| `bld_*` (block, tenement, factory, office, shop, tower, pavilion, mill, modern, nouveau, gable, milkbar, house, hall) | about half the buildings along the street, a city-specific mix | the building slot's width |

Props without a model keep the built-in version. Collision never comes from the models. The HD and Pixel views don't use these models.
