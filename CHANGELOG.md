# Changelog

## Unreleased

- Let the FE-004 browser check wait up to 20 seconds for the canvas to follow Focus canvas, as its waits for canvas visibility and scene readiness do: in a CI run, the canvas took the new width seconds after the click.

- Make accessible names contain the visible text (WCAG 2.5.3, Label in Name), which axe 4.14 checks. Workspace and catalog cards wrap their link or button around the title (and a catalog card's preview) and stretch it over the card, and a structure group's Select button covers its piece count in the same way. A card's focus ring now shows at its edge, also on cards that clip their overflow. The viewport's Orbit, Focus and Disassemble/Assemble buttons are named after those words, and the Checks panel's conflict and unchecked-piece buttons include the text they show.

- Select Playwright's full Chromium headless browser in CI, including the explicitly WebGL-disabled fallback check.

- Adopt Fiber 9.8.1’s upstream renderer-disposal correction and refresh its resolved dependency evidence and notices. Record full CI browser traces on the first retry following Playwright guidance.

- Deliver the verified static build as a private GitHub Actions artifact, retain browser failure captures, and check bundle budgets before pushing.
- Reuse the editor's fixed environment lighting across model and presentation updates without changing its appearance or quality settings.
- Preview single-piece moves and rotations before applying them, preserving part identity and checked attachment with one-step undo.
- Keep pending brick rotations aligned, recover nearby attachments after floor placement, and show current Undo/Redo feedback.
- Resume current work from the workspace, place supported bricks with simpler previews, and inspect individual model layers.
- Edit model-derived instruction steps, notes, ordering and saved views independently of model history.
- Restore browser-local projects and download complete backups containing models, edited guides, briefs and reference images, with explicit save failures and multi-tab conflict protection.
- Define the frontend-only workbench scope, local Model Editing context and static route contracts.
- Establish global/local documentation ownership and evidence-based acceptance tracking.
- Implementation is in progress; refer to [acceptance](docs/delivery/ACCEPTANCE.md) before interpreting any behavior as tested.
