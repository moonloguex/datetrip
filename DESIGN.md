---
name: DateTrip
description: Korean date and travel courses, recorded as a sequence of places.
colors:
  paper: "#f8f7f2"
  ink: "#202c25"
  green: "#234f3f"
  muted: "#667068"
  line: "#dedfd5"
  soft: "#e9eddf"
  green-hover: "#153d2e"
  focus: "#ad643d"
  field: "#fffef9"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Pretendard, sans-serif"
    fontSize: "clamp(38px, 4.3vw, 62px)"
    fontWeight: 650
    lineHeight: 1.26
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Pretendard, sans-serif"
    fontSize: "27px"
    fontWeight: 650
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Pretendard, sans-serif"
    fontSize: "20px"
    fontWeight: 650
    lineHeight: 1.5
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Pretendard, sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  field: "6px"
  button: "7px"
  summary: "8px"
  card-image: "9px"
  dialog: "12px"
  hero-image: "13px"
  chip: "30px"
spacing:
  compact: "8px"
  control: "12px"
  group: "20px"
  section: "25px"
  inset: "24px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "15px 24px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "15px 24px"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  chip-selected:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.chip}"
    padding: "8px 17px"
  card:
    textColor: "{colors.ink}"
  navigation:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  sequence-marker:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    width: "29px"
    height: "29px"
---

# Design System: DateTrip

## Overview

**Creative North Star: "A shared walking journal"**

Warm cream paper and forest green frame a Korean editorial discovery experience. Large atmospheric photographs invite exploration; visible place sequences turn individual locations into a day together. The interface is calm and practical, with restrained borders and limited elevation.

This document records the implemented system in dist/style.css. The metaphor describes the existing visual direction; it is not a new user-approved identity. Reference photography is explicitly labeled and must not imply that a pictured venue is the named destination.

**Key Characteristics:**
- Cream surfaces and forest green actions.
- Self-hosted Korean typography with generous display scale.
- Photography and ordered places carry the content.
- Flat editorial cards with selective floating controls.

## Colors

Primary: forest green anchors actions and selections, with a deeper hover shade. Neutral: warm paper is the page canvas, dark ink supplies text, muted green-gray carries secondary copy, and pale green soft surfaces group supportive content. Thin neutral lines divide editorial groups. The warm focus accent is reserved for keyboard outlines.

**The Paper Rule.** Use cream as the shared page surface; reserve forest green for primary actions, selected states, and sequence markers.

The stylesheet also declares a peach variable but does not apply it; it is deliberately omitted from the active token set. Translucent photo overlays are contextual contrast treatments, not additional brand colors.

## Typography

Pretendard is self-hosted as a variable font (100–900). The display is semibold and tightly tracked; body copy uses the same family for fluent Korean reading. Headlines keep Korean words together. Course descriptions step down to secondary copy, while place names and course titles carry more weight.

At the medium and mobile breakpoints, the hero display is fixed at 43px; mobile section headings are 25px and card titles 21px. Small metadata ranges from 11–13px; do not extend that density to body prose. The wordmark uses a bold weight (800).

## Layout

The centered shell has a desktop maximum width of 1280px and a total horizontal deduction of 112px. At widths up to 1000px the deduction is 56px; up to 700px it is 36px. At 1600px and above the maximum expands to 1340px.

Desktop discovery uses a three-column editorial grid, with 25px horizontal and 34px vertical gaps. Mobile uses one column with a 29px gap. The hero uses two unequal columns and becomes a vertical composition on mobile. Course details become one column at the same breakpoint; the editor stays within 840px. Mobile navigation forms a second row beneath the brand and creation action.

Group related labels and controls tightly. Leave larger gaps between discovery, invitation, and footer sections. These are extracted layout facts, not a universal spacing grid.

## Elevation & Depth

The page is primarily flat. Pale tonal areas group summaries and invitations. Photo shading provides text contrast; photographs retain their rectangular composition.

**The Quiet Depth Rule.** Keep editorial content flat; use soft offset shadows only for floating controls and temporary feedback.

The postcard uses a soft downward shadow and slight rotation. Bookmark controls and toast feedback have progressively broader shadows. Do not apply these shadows to every course card.

## Shapes

Controls use small, gently curved corners; images have more generous corners. Chips are pill shaped, bookmark buttons and sequence markers circular. Editorial cards have no outer container border or background. Images supply the card silhouette, and a thin divider separates route content from metadata.

## Components

Primary buttons use white text on forest green; outline buttons keep the paper surface and a quiet border. Both lift slightly on hover (2px). Disabled controls have reduced opacity (0.35). Inputs use warm off-white fill and a thin pale green border. Keyboard focus uses an offset, solid warm outline (3px, 4px offset); text carets use forest green.

Navigation indicates the current view with a bottom rule. Mood chips invert to green and white when selected. Course cards show a photo, floating bookmark, region label, title, description, brief place sequence, and metadata. Sequence markers are paired with a light dashed vertical connector in detail views.

**The Sequence Rule.** Number places only where the numbers communicate visit order.

Interactions are short: button and toast transitions use 0.2s, and card image zoom uses 0.5s. Reduced-motion preference disables transitions and smooth scrolling. There is no page entrance animation in the implementation. Dialogs use a subdued backdrop and contain the share link and copy action. Empty and error states use specific Korean recovery copy.

## Do's and Don'ts

### Do:
- Do preserve the distinction between reference photography and actual places.
- Do keep the place order visible with numbered markers.
- Do retain visible keyboard focus and reduced-motion support.
- Do use the existing cream and forest palette for new screens.

### Don't:
- Don't place every content group inside a raised card.
- Don't use atmospheric photographs as verified venue imagery.
- Don't remove labels from icon-only actions.
