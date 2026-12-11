---
tags:
  - map
---
[[index|Home]]

# Graph Legend

How to read the graph of this garden.

## What the shapes mean

- **White nodes** are maps: Home, the 11 area maps, Start Here, and this legend.
- **Big colored nodes** are topics. They group similar notes.
- **Small nodes** are single ideas.
- **Color** shows the area a note belongs to.

## How the links are built

1. The first line of every note links to its parent: note → topic → area map → [[index|Home]].
2. Notes that form a series end with `← previous · ↑ parent · next →`, so you can read in order.
3. Links inside the text connect ideas across areas. These are the bridges.

## Areas and colors

| Area | Color group query | Color |
|---|---|---|
| Maps | `tag:#map` | `#F8F9FA` |
| Agency & Life Design | `tag:#area/agency` | `#FA5252` |
| Mind & Philosophy | `tag:#area/mind` | `#7950F2` |
| Virtue & Character | `tag:#area/virtue` | `#FCC419` |
| Psychology & Persuasion | `tag:#area/psychology` | `#CC5DE8` |
| Wealth & Economics | `tag:#area/wealth` | `#40C057` |
| Business & Entrepreneurship | `tag:#area/business` | `#12B886` |
| Software & Technology | `tag:#area/tech` | `#228BE6` |
| Society & History | `tag:#area/society` | `#FD7E14` |
| Science & Mathematics | `tag:#area/science` | `#15AABF` |
| Body & Health | `tag:#area/body` | `#82C91E` |
| Learning & Library | `tag:#area/library` | `#868E96` |

## Graph settings

These settings ship in `.obsidian/graph.json`. To copy them to another device, open the graph view, then set:

1. **Filters:** search `-path:summaries_new`. Tags off. Attachments off. Existing files only on. Orphans off.
2. **Groups:** add the queries in the table above, in the same order, with the same colors.
3. **Display:** arrows off. Node size 1.4. Link thickness 0.6.
4. **Forces:** center 0.4. Repel 17. Link force 1. Link distance 60.

The `summaries_new` filter hides the short version of each book summary, so each book shows once.

## Focused views

Paste one of these into the graph's search filter to see one part of the brain clearly.

| View | Filter |
|---|---|
| Ideas only (no tech, no books) | `-path:summaries_new -tag:#area/tech -tag:#area/library` |
| One area plus the maps | `tag:#area/agency OR tag:#map` |
| Life philosophy core | `tag:#area/agency OR tag:#area/mind OR tag:#area/virtue` |
| Wealth and business | `tag:#area/wealth OR tag:#area/business OR tag:#map` |
| The skeleton (maps and big topics) | `tag:#map OR file:tier OR file:Shelf` |

For reading, open the **local graph** of a note and set depth to 2. You see its parent, its siblings, and its bridges.
