# Editing content

Everything shown in the app lives in this folder. No code changes needed.

## Add a new level
1. Copy `level-1.json` to `level-2.json` and edit it.
2. Add `"level-2"` to the list in `levels.json`.

That's it – a level picker appears automatically when there is more than one level.

## Level file format
```json
{
  "name": "Level 2",
  "sessions": [ { "label": "September", "short": "Sep" } ],
  "skills": [
    {
      "name": "Skill name",
      "icon": "🏊",
      "results": ["NR"],
      "desc": "What the skill is.",
      "tip": "Optional coaching note (or null)",
      "tipType": "blue-tip"
    }
  ]
}
```
- `sessions`: one entry per assessment date, oldest first. Any number works.
- `results`: one `"R"` (Ready) or `"NR"` (Not Ready) per session, same order. When you add a new session, add a result to every skill.
- `tipType`: `green-tip`, `orange-tip`, `blue-tip`, `purple-tip`, or `null`.
- The summary, progress bars, banners (new / regressed / in progress) and tabs are all calculated from the results.
