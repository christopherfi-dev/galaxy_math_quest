# Galaxy Math Quest · Tamber handoff

8 December 2026, Bangkok · Build proposal for Claude Code

Tamber is a mostly dark, independently explorable destination for Grade 4. The Night Hall is the major cave quest. The surface has two small quests with their own endings and room for discoveries. The package is an implementation brief, not a coding branch. It includes a complete proposed route, source stories, character review, checked puzzle cases and art references.

## Read in this order

| File | Use |
|---|---|
| [CLAUDE_CODE_PROMPT.md](CLAUDE_CODE_PROMPT.md) | Copy into Claude Code when working in the Galaxy Math Quest repository. |
| [World and character decisions](design/WORLD_AND_STORY.md) | Setting, moon placement, darkness, narrative, character decisions, dialogue and surface quest rules. |
| [Map and screen specifications](design/MAP_AND_CONTENT.md) | Twelve surface locations and twelve cave screens, choices, paths, shortcuts, objects and story outcomes. |
| [Puzzle rules and scope and sequence](design/PUZZLES_AND_SCOPE_SEQUENCE.md) | Four required math decisions, one optional puzzle, worked examples, mistakes and support. |
| [Implementation and acceptance](design/IMPLEMENTATION_AND_QA.md) | Repo inspection, order of work, state, art constraints and manual checks. |
| [Visual index](visuals/ART_INDEX.md) | Flowchart and the three concept references. |
| [Source index](sources/SOURCE_INDEX.md) | Original PDFs, searchable text copies, earlier designs and inspiration. |
| [How we designed Tamber](design/HOW_WE_DESIGNED_TAMBER.md) | Actual chronology, why the approach changed and prompts to repeat it for another world. |

The files under `design/` and `data/` describe the same current proposal and take precedence over earlier drafts for build decisions. The authors’ PDFs explain the culture and scenes. The revised Part One supersedes Claude’s first Part One. The PNG flowchart summarizes the cave progression. The room table and structured graph give the exact paths proposed here.

## Decision status

- **Project direction.** Exploration before and after the cave, a substantial Night Hall, the rotating bridge, practical math, and reasons to revisit places. The target is about 12 surface screens and 12 cave screens. Give the surface activities their own outcomes.
- **Working build choices.** Selectable moon near Chronosia, late Long Day, the two optional surface character quests, two-way bridge once latched, four required cave math puzzles, one optional pane puzzle, and a service exit with an optional reward. These choices are specific enough to prototype. They remain reversible.
- **Open.** Check actual galaxy placement and engine conventions in the repository. Defer an orbital parent until it fits existing canon. The far fog, the identity behind the four-fingered mark, and the ship upgrade’s exact stats and effect remain open. No other world’s puzzle or quest is a prerequisite for Tamber’s first playable adventure.

## Build status

The supplied checker verifies the proposed graph and core puzzle examples. It does not test the game engine. Repo integration, finished room art, and student playtesting are still to come. Start with one integrated surface-to-bridge route, then deliver the complete working escape and the two surface quests. The full map is the target. The smaller first build is for testing.

From this folder, run `python3 data/verify_handoff.py` to recheck the included cases. No external dependencies.
