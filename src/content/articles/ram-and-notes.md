---
title: Why I built RAMnotes, a quick notes app for Mac
headline: RAM and notes, or why I built a short-term notes app for Mac
description: Why I built RAMnotes, a small and fast Mac app for short-term notes, and how I use it with my AI projects.
updated: 2026-12-23
---

It all started with a few ideas I wanted to save for later. And... classic! While I was deciding which app to put them in, I forgot what they were. Those ideas are gone, but now we have RAMnotes, and I think that's an even better idea.

I tried Apple Notes first. It's great and it's fast, but getting back to a note takes longer than I'd like. It's the right place for long, important things you always want with you, and it syncs well across all your Apple devices. For short, quick notes, though, it's more than I need. When I used it that way, old notes piled up very quickly. If you don't clean them up often, it gets hard to find anything, and the notes lose their value.

Then there are Notion, Coda, and similar apps built mainly for collaboration, and knowledge-base apps like Obsidian. They're all good tools, but so many features make an app big and heavy. My job for it was simple. Be fast, be there when I need you, and open with one click or one shortcut.

Then I remembered how RAM (random-access memory) works in a computer. It's short-term memory, and it's very fast to write and read. I tried to turn that idea into an app, and it became RAMnotes.

|                   | RAM in your Mac              | RAMnotes                                             |
| ----------------- | ---------------------------- | ---------------------------------------------------- |
| Holds             | What programs need right now | What you need right now                              |
| Speed             | Very fast to write and read  | One shortcut to show or hide                         |
| Lifetime          | Until you turn the Mac off   | Until you decide a note is done                      |
| Long-term storage | The disk                     | Apple Notes, Obsidian, or wherever your keepers live |

The more I worked on it, the more useful tricks I found for myself and, I hope, for you. Here they are.

## Small and fast

RAMnotes is written in Swift, the main language for Mac apps. The only outside library is Sparkle, which installs updates in the GitHub version. The whole app is smaller than 10 MB, and it has almost no effect on your computer's performance, because it's just plain text.

RAMnotes can start when your computer starts,[^1] and it stays hidden until you need it. Press <kbd>⌃\\</kbd> (Control + Backslash),[^2] and your notes appear. Or just one note, if that's all you keep open. Press <kbd>Esc</kbd> or the same shortcut again to hide them. Don't like shortcuts? No problem, scroll over the menu bar.[^3] Scroll once to show your notes, and scroll again to hide them. It's hard to think of anything simpler.

The cursor is always in the note you used last, so you pick up exactly where you stopped.

A few keys are worth remembering:

| Keys                            | What they do                                   |
| ------------------------------- | ---------------------------------------------- |
| <kbd>⌃\\</kbd>                  | Show or hide your notes                        |
| <kbd>⌃⌘\\</kbd>                 | Show your notes together with the note list    |
| <kbd>Esc</kbd>                  | Hide your notes                                |
| <kbd>⇧⌘F</kbd>                  | Search all notes                               |
| <kbd>⌘+</kbd> and <kbd>⌘−</kbd> | Make the current note's text larger or smaller |

You could keep just one note forever. It's your short-term memory, so organize it however you like. But there are good reasons to have a few.

## Divide and conquer

A long time ago, people invented sticky notes, small squares of colored paper you could stick on your monitor or anything else around you. It feels like a very natural way to remember something... and Hollywood has built more than one plot around a password written on one. That password is a perfect example of short-term memory.[^4] Today our phones are full of reminders, but where are our sticky notes?[^5]

Sticky notes are a really quick way to put something in front of your brain, and they're simply good design. The colors help you tell them apart, and you remember where each one is, because it stays where you put it.

RAMnotes works the same way. Keep the default background or pick one of six light tints, and you'll know which note is which before you read a word. For example, Project A can be green and your study notes can be blue.

<ul data-stickies>
<li data-tone="green">Project A<br>ask about the logo sizes</li>
<li data-tone="blue">Study<br>chapter 4, page 112</li>
<li data-tone="yellow">Café Wi-Fi<br>croissant2026</li>
<li data-tone="red" data-size="large">CALL THE DENTIST</li>
</ul>

Every note also has its own font size. Press <kbd>⌘+</kbd> or <kbd>⌘−</kbd>, and a note can whisper or shout. In the settings, you can choose the font, the default size, and the line spacing. Those options are there for accessibility, and for making your notes look the way you like.

There are no formatting tools, and that's on purpose. Once you start formatting, you're already processing the information, and RAMnotes is for the moment before that. I have no plans to add visual formatting. I did make `.md` the default in 1.2.0, so other tools can use the same file. For example, I can open a project note in Obsidian without exporting it.

If you prefer `.txt` for new notes, choose Text in Settings → General.

## Keep it. Use it.

RAMnotes does something unusual for a notes app. It lets you keep notes in different places.

You start with a default folder. RAMnotes asks for it when you open the app for the first time, and you can change it later in the settings. If you want your notes backed up and synced, choose a folder in iCloud Drive, Dropbox, Google Drive, or another cloud service.

But my favorite place for a note is inside an AI project.[^6]

There's a lot of talk about Andrej Karpathy's pattern for personal knowledge[^7] and similar ideas. In short, you let AI manage your notes. It works well with Obsidian and other apps that have their own system for storing your 10,000 notes and show you a beautiful graph of your knowledge.

What frustrates me about all these tools is how hard it is to do something small, like writing down a thought or saving a link.

With RAMnotes, it goes like this:

<ol data-steps>
<li>Keep the note inside your project folder.</li>
<li>Run a task, or schedule one, that reads the note and adds the information to your knowledge base the way you want.</li>
<li>Let the AI edit the note when it's done. It can clear the text, add a report, or do anything else you ask for.</li>
<li>Next time you open RAMnotes, the changes are already there.</li>
</ol>

RAM gives the programs in your computer fast, short-term storage. RAMnotes does the same for your mind. It's a buffer for your thoughts.[^8]

If you'd like to see how RAMnotes compares with other apps, I wrote [Which notes app for which job? 12 Mac apps compared](/articles/mac-note-taking-apps).

[^1]: This is off by default. Turn on Launch at login in the settings. I recommend it, because it makes life simpler.

[^2]: This is the default shortcut, and you can change it in the settings. Why Control (⌃) and not Command (⌘)? A long time ago I changed my Caps Lock key to work as Control, and it's so useful! I don't understand why this isn't the default. Really, who needs Caps Lock these days? You can do it in System Settings. You're welcome.

[^3]: The menu bar is the thin strip at the top of the screen with app menus and controls. The scroll gesture is off by default. Turn it on in Settings → Windows.

[^4]: I don't encourage you to keep passwords or keys in RAMnotes, even though I sometimes do it myself for a short time.

[^5]: macOS has had Stickies since 1994 (System 7.5), and it still comes with macOS today. Its design is so skeuomorphic that the notes look really glued to your screen. (I'm joking.)

[^6]: Remember, different notes (with different tints) can be saved in different projects. Do you see where I'm going with this?

[^7]: [gist.github.com/karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

[^8]: My other idea was to call the app "BufferNotes". But RAM is expensive and valuable these days, so it's good to have more of it. Also, a ram is a badass sheep. 🐏
