# Editing content

Everything shown in the app lives in this folder. No code changes needed.

## Add a new level
1. Copy `level-1.json` to `level-2.json` and edit it.
2. Add `"level-2"` to the list in `levels.json`.

A level picker appears automatically when there is more than one level.

## Level file format
```json
{
  "name": "Level 2",
  "sessions": [ { "label": "September", "short": "Sep" } ],
  "skills": [
    {
      "name": "Skill name",
      "icon": "glide",
      "results": ["NR"],
      "desc": "What the skill is.",
      "tip": "Optional coaching note, or null"
    }
  ]
}
```
- `sessions`: one entry per assessment, oldest first. Any number works.
- `results`: one `"R"` (Ready) or `"NR"` (Not ready) per session, same order. When you add a session, add a result to every skill.
- `icon`: one of `pool`, `steps`, `walk`, `drop`, `dive`, `bob`, `balance`, `back-float`, `front-float`, `glide`, `kick`, `wave`. Anything else falls back to `wave`. To add an icon, add a `<symbol id="i-name">` to `icons/sprite.svg` (24px grid, stroke only) and the name to `KNOWN` in `js/components/Icon.js`.
- The header count, lane rope, groups ("Practise next", "New in …", "Mastered") and chips are all calculated from `results`.
- A mistake in a file shows an error that names the file and field.

If you change a file and the old version still shows, reload once: data is fetched network-first.
