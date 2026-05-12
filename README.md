# Patriot or Loyalist? SCORM Package

This package is a self-contained SCORM 1.2 activity built for Canvas LMS.

## What it does

- Presents a branching Revolutionary War role-play set in New York in 1775-1776.
- Gives students repeated decision points shaped by trade, safety, liberty, crowd pressure, reconciliation, and war.
- Includes linked source cards with short excerpts or context from the Library of Congress, National Archives, and Founders Online.
- Tracks progress in SCORM and reports a completion score of `100` when any ending is reached.

## Canvas / SCORM behavior

- The package uses `cmi.core.lesson_status` and `cmi.core.score.raw`.
- While in progress, the package reports `incomplete`.
- At the end of the activity, the package reports:
  - `lesson_status = completed`
  - `score.raw = 100`

This makes the activity appropriate for completion-based grading in Canvas SCORM workflows.

## Historical design note

The prompt for this project mentioned that most colonists were loyalists at the beginning. That is a common simplification, but historians usually describe the colonies in 1775 as divided, with many people cautious, moderate, or neutral rather than firmly loyalist. The activity reflects that nuance directly.

## Files

- `index.html` - main activity
- `styles.css` - visual design
- `app.js` - branching logic and SCORM tracking
- `imsmanifest.xml` - SCORM manifest
