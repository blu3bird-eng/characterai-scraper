# CharacterAI Scraper
A lightweight DevTools script for selecting and exporting clean Character.AI chat messages without UI artifacts, metadata, or formatting noise.
---

## What is this?
No more:
- copying one message at a time
- deleting “Story Writer”, `(edited)`, or pagination junk
- fighting formatting issues

Just clean, readable text you can drop into your docs, notes, or drafts.

## Built for roleplayers

If you:
- write long-form RP scenes
- archive character interactions
- turn chats into stories
- or want your writing without platform noise

This tool is for you.

It preserves what matters:  
**the scene, the dialogue, the flow.**

## Features

- **Click-to-select messages**  
  Choose exactly what you want

- **Automatic cleanup**  
  Removes:
  - character names / headers
  - `c.ai` labels
  - `(edited)`
  - pagination like `2 / 30`
  - UI junk like reply/edit/delete/copy

- **Chronological order**  
  Output matches natural reading order

- **Floating control panel**  
  Includes:
  - selection count
  - export button
  - clear
  - close

- **Clean formatting**  
  Ready for:
  - Google Docs
  - Notion
  - AO3 drafts
  - long-form writing

- **No extensions required**  
  Runs directly in your browser via DevTools

## How to use

### 1. Open your chat
Go to your Character.AI conversation page.

### 2. Open DevTools
- Press **F12**
- Or right click and choose **Inspect**
- Go to the **Console** tab

If Chrome blocks paste, type: 'allow pasting'

### 3. Paste the script
Copy the script from this repo and paste it into the console.  
Press **Enter**.

### 4. Select messages
- Click any message to select it
- Selected messages will highlight
- Click again to deselect

### 5. Export
- Click **Open selected text** in the panel
- A textbox appears with cleaned output
- Copy it with **Ctrl+C** or **Cmd+C**

### 6. Done
Paste anywhere. No cleanup needed.

## Disclaimer

This tool is intended for **personal use and manual extraction only**.

- Do not use it for automated scraping
- Respect Character.AI’s terms of service
- Do not extract or redistribute content you do not have rights to

You are responsible for how you use this tool.

## Why this exists

Because copying RP logs manually is inefficient and annoying and CharacterAI doesn't offer it as a feature.
