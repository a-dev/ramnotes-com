---
title: Help
description: How to show, write, find, tint, and keep your notes in RAMnotes, and what to do when a note does not save.
updated: 2026-12-23
---

RAMnotes keeps short notes as Markdown (`.md`) or text (`.txt`) files in a folder that you choose. Press one shortcut to show your notes. Press it again to hide them.

## Get started

1. Open RAMnotes. The first time, a welcome window asks you to choose a folder for your notes.
2. Click **Choose Notes Folder…** and select a folder. To create a folder, click **New Folder**. Then the note list opens.

   <picture>
     <source srcset="/images/welcome-dark.webp" media="(prefers-color-scheme: dark)">
     <img data-window src="/images/welcome-light.webp" width="480" height="350" alt="The Welcome to RAMnotes window. It asks you to choose a new or existing folder for your notes and has two buttons, Quit RAMnotes and Choose Notes Folder.">
   </picture>

3. Press <kbd>⌘N</kbd> to create a note. Each note opens in its own window.
4. Type your text. RAMnotes saves it automatically.
5. Press <kbd>Esc</kbd> to hide your notes.

New notes are Markdown files by default (version 1.2.0 or later). A blank note stays in the folder until you delete it.

To see all commands, press <kbd>⇧⌘?</kbd> in any RAMnotes window.

## Show and hide your notes

Press <kbd>⌃\\</kbd> (Control and Backslash) in any app to show your open notes. Press it again to hide them. A hidden note stays open, and its file does not change.

When your notes appear, you can type immediately in the note that you used last. If no notes are open, RAMnotes shows the note list.

To show your notes and the note list together, press <kbd>⌃⌘\\</kbd>.

To open the note list, press <kbd>⌘L</kbd> in RAMnotes. Press it again in the note list to hide the list.

You can also press <kbd>Esc</kbd> to hide your notes. If a menu or a dialog is open, the first <kbd>Esc</kbd> closes it.

### Hide notes automatically

Your notes hide after you use another app for three minutes. To change the time, open **Settings → Windows** and use **Hide notes after inactivity**. To keep your notes on the screen, choose **Never**.

### Dock and menu bar icons

RAMnotes has an icon in the Dock and an icon in the menu bar (version 1.3.0 or later).

- Click the Dock icon to show your notes.
- Click the menu bar icon to open a menu. Use the menu to create a note, show your notes or the note list, open Settings, or quit RAMnotes.

To hide an icon, open **Settings → General** and clear **Show icon in Dock** or **Show icon in menu bar**. You can hide both icons. Your shortcuts continue to work. You can also open RAMnotes again to show your notes.

### Scroll over the menu bar

You can scroll over the menu bar to show your notes. The menu bar is the thin strip at the top of the screen. This gesture is off by default.

1. Open **Settings → Windows** and find **Menu Bar Gestures**.
2. Turn on **Vertical menu-bar scroll shows notes**. Then scroll up or down over the menu bar to show your notes.
3. If you also want the note list, turn on **Horizontal menu-bar scroll shows notes and the note list**. Then scroll left or right.

Scroll again to hide your notes. The gesture works with a trackpad or a mouse with precise scrolling. If the gesture does not work, read the status message below the options.

## Write a note

RAMnotes shows the exact text that you type. In a Markdown note, you see the `#` before a heading and the asterisks around `**bold**`. To see the formatted text, open the same file in a Markdown viewer.

The macOS spelling, grammar, and Services commands work in RAMnotes.

Each note has its own text size. Press <kbd>⌘+</kbd> for larger text and <kbd>⌘−</kbd> for smaller text. Press <kbd>⌘0</kbd> to use the default size again. RAMnotes keeps the text size on this Mac and does not change the file.

### Links

RAMnotes finds web links and mail links in your text. To open a link:

1. Hold <kbd>⌘</kbd> and move the pointer over the link. A line appears below the link.
2. Click the link.

You can also put the cursor on a link and press <kbd>⌥⌘Return</kbd>.

When you paste or drop formatted text, RAMnotes keeps the words and the links, but not the formatting. For example, a link on the words “release notes” becomes `[release notes](https://example.com)`. This is the same in Markdown notes and text notes.

RAMnotes reads your clipboard only when you paste.

### Close a note window

Press <kbd>⌘W</kbd> or click the close button. RAMnotes saves your last edits before the window closes. The note stays in the note list. To open the note again, select it in the list and press <kbd>Return</kbd>.

## Find a note

1. Press <kbd>⇧⌘F</kbd>. The note list opens with the cursor in the search field.
2. Type one or more words.
3. Press <kbd>↑</kbd> or <kbd>↓</kbd> to select a result.
4. Press <kbd>Return</kbd> to open the note.

How the search works:

- RAMnotes searches filenames and note text.
- Capital letters and small letters give the same results.
- If you type two or more words, RAMnotes finds only the notes that contain all of them.
- Each result shows a short part of the matching text.
- The notes that you edited most recently are first. If the search field is empty, the list shows all notes.

To search in the open note, press <kbd>⌘F</kbd>.

## Tint a note

A tint gives a note a light background color. Use tints to identify your notes quickly. For example, use green for all Project A notes and blue for all study notes.

To set a tint, click the palette button in the note window. You can also choose **View → Background Tint**. The choices are **No color**, **Gray**, **Blue**, **Green**, **Yellow**, **Red**, and **Purple**.

In the note list, a small colored dot shows the tint of each note. RAMnotes keeps tints on this Mac. A tint does not change the file, and a copy of the file does not include the tint.

## Where your notes are

### The default folder

RAMnotes keeps new notes in the default folder. You choose this folder when you first open RAMnotes. To open it in Finder, choose **File → Show Notes Folder in Finder**.

To use a different folder:

1. Open **Settings → General**.
2. Click **Choose Default Folder…** and select a folder.
3. To move your notes, keep **Move existing notes to the new location** selected. To leave them in the old folder, clear it.
4. If macOS asks, give RAMnotes access to the folder.

RAMnotes does not move the notes that you added from other folders.

RAMnotes reads the `.md` and `.txt` files directly in the default folder. It does not read subfolders. A note file can be 20 MB at most.

### Choose a file format

1. Open **Settings → General**.
2. In **Default new file format**, choose **Markdown** for `.md` files or **Text** for `.txt` files.

RAMnotes uses this format for each new note. You can open and edit both formats at any time. Both formats use UTF-8 text.

If the default folder contains notes in the other format, RAMnotes asks if you want to convert them. Accept to change the extension of each file. Decline to keep the files as they are. The text of your notes does not change.

RAMnotes does not convert notes in subfolders or in other folders. If a file with the new name already exists, RAMnotes does not change either file.

### Sync with iCloud Drive or another cloud service

To back up and sync your notes, choose a default folder in iCloud Drive, Dropbox, Google Drive, or a similar service. That service syncs the files. RAMnotes does not send your notes to a server.

### Add files from other folders

A note can be in any folder. For example, you can keep a note in a project folder. To add `.md` or `.txt` files that you already have, choose **File → Add Existing Files…**. RAMnotes keeps each file in its folder.

### Move a note

1. In the note list, Control-click the note and choose **Move To…**.
2. Choose a folder. You can also change the filename.
3. Click **Move**.

To move a note back to the default folder, use the same steps and choose the default folder.

### Rename a note in the default folder

1. In the note list, click the folder name below the note. The **Note location** window opens.
2. Type a new filename.
3. Click **Save**.

You can also move or rename a note file in Finder. RAMnotes updates the list when it finds the change.

### Find or copy a note file

To see a note file in Finder, Control-click the note in the list and choose **Show in Finder**.

To save a copy of a note from another folder, click the folder name below the note. Then click **Save a Copy…**.

### Use another Mac

On the new Mac, choose your existing notes folder in the welcome window. The permission to use a folder applies to one Mac only. For this reason, you must choose the folder on each Mac.

## Delete a note

1. Click **Move to Trash** in the note window or press <kbd>⌘⌫</kbd>. RAMnotes asks if you want to move the note.
2. Click **Move to Trash**. RAMnotes moves the file to the macOS Trash.

To get the note back, open the Trash in Finder. Control-click the file and choose **Put Back**. If the note does not appear in the note list, choose **File → Add Existing Files…** and select the file.

## If a note does not save

If RAMnotes cannot save a note, the note window shows a warning. **Do not close the window.** Then do one of these steps:

- Click **Export** to save the text to a different file.
- Use one of the other buttons in the warning, for example **Save a Copy…**, **Locate File…**, or **Restore File Access…**. RAMnotes shows only the buttons that can help with this note.

When it can, RAMnotes also keeps a recovery copy of your text. Close the window only after the warning disappears or after you export the text.

If some unsaved text no longer belongs to a note, the bottom of the note list shows it. Click the line to open the text. Then export the text or discard it.

### When the file changes outside RAMnotes

Another app can change or delete a file while your edits are not saved. If this occurs, RAMnotes keeps your text as a separate recovery note. To open the two notes, use **Open Original** and **Open Recovery** in the note window. Read both notes before you delete one of them.

If iCloud Drive or a disk is not available, wait until it is available. Then open the note again.

## Settings

Press <kbd>⌘,</kbd> to open Settings.

- **General.** Choose the folder and the file format for new notes. Show or hide the Dock icon and the menu bar icon. Turn on **Launch at login** to start RAMnotes when you log in.
- **Windows.** Choose when your notes hide. Set the global shortcuts and the menu bar gestures. Turn on **Keep note windows on top** to show your notes above other windows.
- **Appearance.** Choose the font family, weight, size, and line spacing. Choose a System, Light, or Dark color theme.
- **Shortcuts.** Change the keyboard shortcuts for commands in RAMnotes.
- **About.** See the version. If you installed RAMnotes from GitHub, you can also find updates here.

If **Launch at login** is on, RAMnotes starts in the background and opens no windows. Use your shortcut to show your open notes.

## Keyboard shortcuts

You can change the shortcuts marked "Yes". For the first two shortcuts, open **Settings → Windows**. For the others, open **Settings → Shortcuts**.

| Action                               | Shortcut                         | Change |
| ------------------------------------ | -------------------------------- | ------ |
| Show or hide notes                   | <kbd>⌃\\</kbd>                   | Yes    |
| Show or hide notes and the note list | <kbd>⌃⌘\\</kbd>                  | Yes    |
| Show or hide the note list           | <kbd>⌘L</kbd>                    | Yes    |
| Next note                            | <kbd>⌘]</kbd>                    | Yes    |
| Previous note                        | <kbd>⌘[</kbd>                    | Yes    |
| Move the note to Trash               | <kbd>⌘⌫</kbd>                    | Yes    |
| New note                             | <kbd>⌘N</kbd>                    |        |
| Search all notes                     | <kbd>⇧⌘F</kbd>                   |        |
| Search in the open note              | <kbd>⌘F</kbd>                    |        |
| Open the link at the cursor          | <kbd>⌥⌘Return</kbd>              |        |
| Make text larger or smaller          | <kbd>⌘+</kbd> / <kbd>⌘−</kbd>    | Yes    |
| Use the default text size            | <kbd>⌘0</kbd>                    | Yes    |
| Hide notes or close a menu           | <kbd>Esc</kbd>                   |        |
| Close the window                     | <kbd>⌘W</kbd>                    |        |
| Next or previous window              | <kbd>⌘\`</kbd> / <kbd>⇧⌘\`</kbd> |        |
| Show all commands                    | <kbd>⇧⌘?</kbd>                   |        |
| Open Settings                        | <kbd>⌘,</kbd>                    |        |
| Quit RAMnotes                        | <kbd>⌘Q</kbd>                    |        |

On German and similar keyboard layouts, the default shortcut for the next note is <kbd>⇧⌘Ü</kbd>.

Undo, redo, cut, copy, paste, and select all use the usual macOS shortcuts.

If you set <kbd>⌥⌘Return</kbd> as the shortcut for a different command, it does not open links.

## Update RAMnotes

If you installed RAMnotes from GitHub, choose **RAMnotes → Check for Updates…**. To turn automatic checks on or off, use **Automatically check for updates** in **Settings → About**.

### Update from 1.2.0 or earlier

If you did not choose a default folder in an earlier version, RAMnotes asks you to choose one when you first open version 1.3.0. Then RAMnotes moves your notes from its original built-in folder to the new folder. If you already chose a folder, nothing changes.
