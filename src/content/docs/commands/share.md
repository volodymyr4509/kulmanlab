---
title: Share — Send a Link That Opens a Copy of Your Drawing via Google Drive
description: "The Share window saves the drawing to your Google Drive and makes a link. Anyone with the link opens a copy of their own in KulmanLab, with no sign-in, and your drawing never changes."
keywords: [share CAD drawing, share DXF link, share drawing online, Google Drive CAD share, send CAD file link, KulmanLab share, view CAD drawing link, link sharing]
group: file
order: 5
---

# Share

The `share` command makes a link to the current drawing. Turn **Link sharing** on and KulmanLab saves the drawing to your Google Drive and gives you a link; anyone who opens it gets **a copy of their own** in their browser, with no sign-in. Nothing they change reaches your drawing.

## How to share a drawing

1. Click **Share via Google Drive** at the top right of the screen, or type `share` in the terminal. The **Share** window opens.
2. Turn **Link sharing** on. The first time, Google opens a sign-in window asking for access to the files KulmanLab saves in your Drive.
3. KulmanLab saves the drawing and shows the link. Click **Copy** and send it to whoever should see the drawing.

Close the window with the ✕, by clicking outside it, or with `Escape`. The link keeps working after the window is closed.

## What the window shows

- **The drawing.** Its file name, with counts of its **Objects**, **Layers** and **Layouts** and its **Size**, so you can see what is being shared.
- **Link sharing.** The switch. Off, the drawing is not shared. On, anyone with the link can open a copy.
- **A short explanation.** The drawing is saved as a file in the KulmanLab folder of your Google Drive, and KulmanLab can see only the files it saved there itself. People open the link in KulmanLab with no sign-in, each gets a copy of their own, and turning sharing off or deleting the file stops the link from opening the drawing.
- **Sync status and the link,** once sharing is on (below).

## Keeping the link up to date

A link opens the drawing **as it was when you last synced**, not as it is now. Once sharing is on, the window says *Synced with Google Drive* with the time, and compares the file with your drawing by its content:

| Message | Meaning |
|---|---|
| The link opens the drawing as it is now | Nothing has changed since the last sync. |
| The drawing has changed since. Sync now to share the changes. | You have edited it. The **Sync now** button becomes the highlighted one. |

Click **Sync now** to save the drawing to the same Drive file again. The link itself never changes.

The file is a JSON of the drawing, the same file [Export Manager](../export-manager/) writes to Drive when you export that drawing as JSON, so exporting there also updates what the link opens.

## What the other person sees

Opening the link loads KulmanLab, reads the file from Drive, and keeps it as a **new drawing in their own browser**. The terminal tells them: *Opened <file>, shared with you: it is your own copy in this browser, and the original is not changed.* The address bar goes back to the app's own address, and the drawing is saved in their [File Manager](../file-manager/) like any other.

A link pasted into a tab where KulmanLab is already open opens the drawing there too. If the link was turned off or the file deleted, they get a warning, *The shared drawing can no longer be opened*, and their most recent drawing opens as usual. If their connection fails the warning says to check it and open the link again.

## Stopping sharing

Turn **Link sharing** off, or delete the file from your Google Drive. The link stops opening the drawing. Copies people already made stay theirs.

## When sharing fails

| Message | What to do |
|---|---|
| Google did not allow a public link for this file | Work and school Google accounts often block sharing outside the organization. Use a personal account, or [export](../export-manager/) the file and send it instead. |
| Google Drive access was not allowed | You closed or declined Google's window. Turn the switch on again and allow access. |
| The Google sign-in window was blocked | Allow pop-ups for the site, then try again. |

## Good to know

- The file in Drive is set to **anyone with the link can view**. Share the link only with people who should see the drawing.
- Sharing needs Google. In countries where Google can't be reached, the Share button and the `share` command are not shown.

## Related commands

- [Export Manager](../export-manager/) — save a DXF or JSON to your computer or Google Drive
- [Import](../import/) — open a drawing from your computer or Google Drive
- [File Manager](../file-manager/) — drawings saved in your browser, including shared copies you opened
