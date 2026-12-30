# Acceptance criteria: Blocky World

Every line is something a person can check by hand on a phone and at desktop width.
A build is only good when every box holds at 390x844 and at 1280x800.

## Load and start
- [ ] The page loads with no console error, at both widths.
- [ ] The title offers five worlds and five characters.
- [ ] Creative and Survival both start and the world is drawn.

## Playing
- [ ] The joystick moves the player.
- [ ] Mine, Place, Jump, Tilt and Fly each do what they say.
- [ ] Mine, Place, Jump, Tilt and Fly sit in one control cluster with one background.
- [ ] The hand/tool pill sits clear of the hotbar and of the joystick at both widths.

## Hotbar
- [ ] Every slot fits at 390 without clipping: two rows, last slot inside the stage.
- [ ] Tapping a slot selects it and the selection moves.

## Menus
- [ ] The menu opens and the panel is opaque: no control behind it reads as content.
- [ ] A scrim sits behind the panel and blocks clicks on anything behind it.
- [ ] Every menu row works: Keep playing, Full screen, Sleep in bed, Settings, Save and worlds, Back to title.
- [ ] Back to title returns to the title screen.
- [ ] The X closes the panel.

## Save and load
- [ ] A save code can be copied and pasted back to restore the same world.

## Content
- [ ] No network request leaves the page for images, fonts or world data.
- [ ] No real place name, photograph or latitude/longitude appears in the source or the bundle.

## Layout
- [ ] At 390x844 and 1280x800 nothing is clipped and no control overlaps another.
- [ ] Every visible control answers a hit test at its centre (elementFromPoint returns that control).
- [ ] The top hero shows the animated blocks, the safety line and a big Play now that starts Creative, at both widths, with no sideways scroll.
- [ ] With reduced motion on, the hero blocks sit still and Play still works.
