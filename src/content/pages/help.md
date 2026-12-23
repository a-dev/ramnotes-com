---
title: Help
description: How to show, write, find, tint, and keep your notes in RAMnotes, and what to do when a note does not save.
updated: 2026-12-23
---

RAMnotes keeps short notes as Markdown (`.md`) or text (`.txt`) files in a folder you choose. Press one shortcut to show your notes. Press it again to hide them.

## Get started

1. Open RAMnotes. The first time, a welcome window asks you to choose a folder for your notes.
2. Click **Choose Notes Folder…** and select a folder. To create one, click **New Folder**. Then the note list opens.

   <picture>
     <source srcset="/images/welcome-dark.webp" media="(prefers-color-scheme: dark)">
     <img data-window src="/images/welcome-light.webp" width="480" height="350" alt="The Welcome to RAMnotes window. It asks you to choose a new or existing folder for your notes and has two buttons, Quit RAMnotes and Choose Notes Folder.">
   </picture>

3. Press <kbd>⌘N</kbd> to make a new note. Each note opens in its own window.
4. Type. RAMnotes saves your text automatically.
5. Press <kbd>Esc</kbd> to hide your notes.

RAMnotes uses Markdown for new notes by default as of version 1.2.0. Both formats use UTF-8. A blank note stays in the folder until you delete it.

To see all menus and commands, press <kbd>⇧⌘?</kbd> in any RAMnotes window.

## Show and hide your notes

The default shortcut is <kbd>⌃\\</kbd> (Control and Backslash). Press it to show the notes that were open. Press it again to hide them. Hiding a note does not close or delete it.

When your notes appear, the note you used last has the focus. If no notes were open, RAMnotes opens the note list.

A second shortcut, <kbd>⌃⌘\\</kbd>, shows your notes and the note list together.

Press <kbd>⌘L</kbd> inside RAMnotes to open or focus the note list. Press it again while the list has focus to hide the list.

By default, your notes hide after you spend three minutes in another app. Change **Hide notes after inactivity** in **Settings → Windows**, or choose **Never** to keep them visible.

You can also hide your notes with <kbd>Esc</kbd>. If a menu or a dialog is open, the first <kbd>Esc</kbd> closes it.

### Dock and menu bar icons

As of version 1.3.0, RAMnotes has an icon in the Dock and an icon in the menu bar. Click the Dock icon to show your notes. Click the menu bar icon to make a new note, show your notes or the note list, open Settings, or quit RAMnotes.

To hide an icon, open **Settings → General** and clear **Show icon in Dock** or **Show icon in menu bar**. You can hide both. Your shortcuts still work, and you can also open RAMnotes again to show your notes.

### Scroll over the menu bar

You can show your notes with a scroll gesture. The menu bar is the thin strip at the top of the screen. Turn on the gesture in **Settings → Windows → Menu Bar Gestures**:

- **Vertical menu-bar scroll shows notes.** Scroll up or down over the menu bar.
- **Horizontal menu-bar scroll shows notes and the note list.** Scroll left or right over the menu bar.

Scroll again to hide your notes. The gesture works with a trackpad or a mouse with precise scrolling. Both options are off by default. Turn on vertical scrolling first to enable the horizontal option. If the gesture does not work, read the status message below the options.

## Write a note

RAMnotes shows the text you type. In a Markdown note, you’ll see the `#` in a heading and the asterisks around `**bold**`. Open the same file in a Markdown viewer to preview the formatting. macOS spelling, grammar, and Services work as in other Mac apps.

Each note has its own text size. Press <kbd>⌘+</kbd> to make the text larger and <kbd>⌘−</kbd> to make it smaller. Press <kbd>⌘0</kbd> to reset it. The size changes only on this Mac. The file stays the same.

### Links

RAMnotes finds web and mail links in your text. Hold <kbd>⌘</kbd> and move the pointer over a link to underline it. Then click to open it. You can also put the cursor on a link and press <kbd>⌥⌘Return</kbd>.

When you paste or drop formatted text, RAMnotes removes the formatting but keeps the links. For example, a link on the words “release notes” becomes `[release notes](https://example.com)`. This works in both Markdown and text notes.

RAMnotes reads your clipboard only when you paste.

### Close a note window

Press <kbd>⌘W</kbd> or click the close button. RAMnotes saves your last edits first. The note stays in the note list. To open it again, select it in the list.

## Find a note

Press <kbd>⇧⌘F</kbd>. The note list opens with the cursor in the search field.

- Search looks at filenames and note text. Capital and small letters match the same.
- If you type two or more words, a note must contain all of them.
- Each result shows a short piece of the matching text.
- The most recently edited notes come first. With an empty search field, the list shows all notes.

Press <kbd>↑</kbd> and <kbd>↓</kbd> to move through the results. Press <kbd>Return</kbd> to open the selected note.

To search inside the open note, press <kbd>⌘F</kbd>.

## Tint a note

A tint gives a note a light background color. Use tints to tell notes apart. For example, make all notes for Project A green and all study notes blue.

To set a tint, click the palette button in the note window. Or choose **View → Background Tint**. The choices are **No color**, **Gray**, **Blue**, **Green**, **Yellow**, **Red**, and **Purple**.

In the note list, a small colored dot shows the tint of each note. RAMnotes keeps tints on this Mac. A tint does not change the file, and it does not go with a copy of the file.

## Where your notes live

### Choose a file format

Open **Settings → General → Default new file format**. Choose **Markdown** for `.md` or **Text** for `.txt`. The choice applies to the next note you create. You can open and edit either format at any time.

If your default folder contains notes in the other format, RAMnotes offers to change their extensions too. Accept to rename those files in place, or decline to keep their current names. The text stays the same. Conversion skips subfolders and notes stored elsewhere. If a file with the new name already exists, RAMnotes leaves both files alone.

### The default folder

RAMnotes keeps new notes in the default folder. You choose this folder when you first open RAMnotes. To open it in Finder, choose **File → Show Notes Folder in Finder**.

To use a different folder:

1. Open **Settings → General**.
2. Click **Choose Default Folder…** and select a folder.
3. Keep **Move existing notes to the new location** selected to move your notes. Clear it to leave them where they are.
4. If macOS asks, give RAMnotes access to the folder.

The move option does not move notes that you added from other folders.

RAMnotes reads `.md` and `.txt` files directly in the folder. It does not look in subfolders. A note file can be 20 MB at most.

### Sync with iCloud Drive or another cloud service

To back up and sync your notes, choose a default folder in iCloud Drive, Dropbox, Google Drive, or a similar service. That service syncs the files. RAMnotes does not send your notes anywhere.

### Add files from other folders

A note can live in any folder, for example inside a project. To add `.md` or `.txt` files that you already have, choose **File → Add Existing Files…**. RAMnotes keeps each file where it is.

### Move or rename a note

In the note list, click the folder name below a note. The **Note location** dialog opens. In this dialog you can:

- Change the folder or the filename.
- Move the note back to the default folder with **Move to default**.
- Show the file in Finder.
- Save a copy of the note.

You can also move or rename a note file in Finder. RAMnotes updates the list when it finds the change.

### Use another Mac

On a new Mac, choose your existing notes folder in the welcome window. macOS gives folder access to one Mac at a time, so the access does not move with the app.

## Delete a note

To delete a note, click **Move to Trash** in the note window or press <kbd>⌘⌫</kbd>. RAMnotes asks you to confirm. Then it moves the file to the macOS Trash.

To get the note back, press <kbd>⌘Z</kbd>. This undoes your last deletion while RAMnotes is still open. If another note now has the same name, the restored note gets a new name. You can also restore the file from the Trash in Finder.

## If a note does not save

If RAMnotes cannot save a note, the note window shows an error. Do not close the window. Then do one of these steps:

- Click **Export** to save the text to a different file.
- Open **More Recovery Actions** for more choices, such as **Save a Copy…** or **Locate File…**.

When it can, RAMnotes also keeps a recovery copy of your text. Close the window only after the error is gone or after you export the text.

If RAMnotes has unsaved text that no longer belongs to a note, the bottom of the note list shows it. Click the line to open the text. Then export it or discard it.

### When the file changes outside RAMnotes

A file can change or disappear while you have unsaved edits. For example, another app can edit it. In this case, RAMnotes keeps your text as a separate recovery note. The note window shows links to the original file and to the recovery copy.

If iCloud Drive or a disk is not available for a short time, wait until it comes back. Then open the note again.

## Settings

Press <kbd>⌘,</kbd> to open Settings.

- **General.** Choose the folder and file format for new notes. Show or hide the Dock and menu bar icons. Turn on **Launch at login** to start RAMnotes when you log in.
- **Windows.** Choose when notes hide, set global shortcuts and menu bar gestures, or turn on **Keep note windows on top**.
- **Appearance.** Choose the font family, weight, size, and line spacing. Choose a System, Light, or Dark color theme.
- **Shortcuts.** Change keyboard shortcuts for commands inside RAMnotes.
- **About.** See the version. If you installed RAMnotes from GitHub, you can also check for updates here.

With **Launch at login** on, RAMnotes starts in the background and opens no windows. Use your shortcut to show the notes you left open.

## Keyboard shortcuts

Change the two global shortcuts in **Settings → Windows**. For other commands marked "Yes", open **Settings → Shortcuts**.

| Action                               | Shortcut                         | Change |
| ------------------------------------ | -------------------------------- | ------ |
| Show or hide notes                   | <kbd>⌃\\</kbd>                   | Yes    |
| Show or hide notes and the note list | <kbd>⌃⌘\\</kbd>                  | Yes    |
| Toggle the note list                 | <kbd>⌘L</kbd>                    | Yes    |
| Next note                            | <kbd>⌘]</kbd>                    | Yes    |
| Previous note                        | <kbd>⌘[</kbd>                    | Yes    |
| Move the note to Trash               | <kbd>⌘⌫</kbd>                    | Yes    |
| New note                             | <kbd>⌘N</kbd>                    |        |
| Search all notes                     | <kbd>⇧⌘F</kbd>                   |        |
| Search inside the note               | <kbd>⌘F</kbd>                    |        |
| Open the link at the cursor          | <kbd>⌥⌘Return</kbd>              |        |
| Make text larger or smaller          | <kbd>⌘+</kbd> / <kbd>⌘−</kbd>    | Yes    |
| Reset text size                      | <kbd>⌘0</kbd>                    | Yes    |
| Hide notes or close a menu           | <kbd>Esc</kbd>                   |        |
| Close the window                     | <kbd>⌘W</kbd>                    |        |
| Next or previous window              | <kbd>⌘\`</kbd> / <kbd>⇧⌘\`</kbd> |        |
| Show all commands                    | <kbd>⇧⌘?</kbd>                   |        |
| Open Settings                        | <kbd>⌘,</kbd>                    |        |
| Quit RAMnotes                        | <kbd>⌘Q</kbd>                    |        |

On German and similar keyboard layouts, the default shortcut for the next note is <kbd>⇧⌘Ü</kbd>.

Undo, redo, cut, copy, paste, and select all use the usual macOS shortcuts.

If one of your other shortcuts already uses <kbd>⌥⌘Return</kbd>, the open-link shortcut does not work.

## Update RAMnotes

If you installed RAMnotes from GitHub, choose **RAMnotes → Check for Updates…**. To turn automatic checks on or off, use **Automatically check for updates** in **Settings → About**.

### Update from 1.2.0 or earlier

If you never chose a default folder, RAMnotes asks you to choose one when you first open version 1.3.0. Then it moves your notes there from its original built-in folder. If you already chose a folder, nothing changes.
