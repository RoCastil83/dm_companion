# Session Tracker — DM’s Companion

A standalone browser app for keeping tabletop campaign notes, preparing encounters, organizing characters, and playing sound effects.

Open the HTML file in your browser. No installation, account, or server is required. The app works without an internet connection; any website shortcuts you add open their destinations separately.

## Screenshots

The screenshots below show a campaign in use. Campaign content is entered by the user and is not bundled with a new campaign.

### Session notes

Previous-session bullets, personal reminders, and current-session events in one workspace.

![Session notes](docs/screenshots/session-notes.png)

### Campaign summaries

Review session bullets from newest to oldest and edit entries when needed.

![Campaign summaries](docs/screenshots/summaries.png)

### Foes and encounters

Keep creature cards ready with editable HP, AC, conditions, and a visual HP border.

![Foes and encounters](docs/screenshots/foes-encounters.png)

### Names and NPCs

Generate names, organize NPC details, and download reference cards.

![Names and NPCs](docs/screenshots/names-npcs.png)

### Game reference

Keep players, goals, places, factions, quests, and website shortcuts together.

![Game reference](docs/screenshots/game-reference.png)

## Quick start

1. Download and open **dm-companion-standalone.html**. In the source package, the same app is named **outputs/dm-companion-v3.html**.
2. Enter a campaign name and click **New campaign**.
3. Check the date. A new campaign starts at **S00**.
4. Write events in **In this session**, preferably one event per line.
5. Add characters, encounters, references, or sounds as needed.
6. Click **Download save** before finishing. Keep the resulting JSON file as your campaign backup.

Hover over an icon to see its button label. Use the moon/sun button to switch between light and dark mode.

## What each tab does

### Session notes

The page has three main areas:

- **Last session:** Bullets from the previous session, on the upper left.
- **Personal notes:** Your reminders and observations, below the previous-session notes.
- **In this session:** Current events, using the right half of the page.

Write one event per line in **In this session**. These entries also appear as bullets in the session history and Summaries tab. Personal notes stay separate from those bullets.

Expandable sections provide space for next-session ideas, loose threads, loot, rewards, and discoveries. **All summaries** opens the full summary history; the history button beside the date opens the campaign-history popup.

The app does not record audio or automatically rewrite your notes into a summary. You choose and edit the event bullets yourself.

### Summaries

Read session bullets from newest to oldest. In DM view, click **Edit** on an entry to correct it. Editing a historical summary also updates that session’s stored event notes.

### Foes & encounters

Keep creature cards ready and manage their HP, AC, and conditions.

**Add a quick foe:**

1. Click **+ Quick foe**.
2. Paste a creature stat block.
3. Review the card preview and extracted values. Fill in missing information.
4. Set its name and quantity, then add it.

You can edit HP and AC directly on each active card or use its plus/minus controls. The card’s border reflects its remaining HP. Enter conditions in the field below the creature’s name.

**Prepare an encounter:**

1. Click the square **+** button labeled **Prepare encounter**.
2. Enter an encounter name.
3. Paste each creature’s stat block, review its values, and choose a quantity.
4. Add the creature, then repeat for other types.
5. Save the encounter.

Use **Saved encounters** to retrieve prepared encounters. Opening one replaces the active foes after confirmation and restores its creatures to full HP. Encounter download and load buttons let you transfer encounter files separately from a campaign.

**Numbered creatures:** Naming a creature `Bear 6` and choosing a quantity of `3` produces `Bear 6`, `Bear 7`, and `Bear 8`.

**Foe library:** Base statistics are remembered when you add foes or save encounters. Combat damage and AC adjustments do not change those saved base statistics. Reuse a library entry in a quick foe or a prepared encounter. You can also download or load a library file.

To delete an entry, open **Foe library**, expand the creature, and click **Remove from library**. This keeps existing active foes and saved encounters. Using a saved encounter again can remember its creatures in the library again.

**Clear combat** empties the active encounter while keeping saved encounters and the foe library.

### Names & NPCs

Choose a race and trade, then click **Generate names**. Create an NPC and add details such as occupation, location, appearance, personality, and story hook.

Paste creature statistics into the NPC editor’s supported text fields and use **Read stat block** to create a stat-card layout. NPC story details remain below the statistics. **Download reference cards** produces a printable document that your browser can print or save as a PDF.

### Game Reference

Organize:

- Players, classes, short-term and long-term goals, and backstory notes.
- Places, their notes, and faction cards within each place.
- Quests, goals, status, and loose ends.
- Your own campaign reference notes.
- Website shortcuts with nicknames.

Use each section’s add button to create a card. For website shortcuts, enter a nickname and URL, then click **Add website**. Clicking the nickname opens the website in a new tab. A locked shortcut cannot be edited or removed until you unlock it.

### DM References

This workspace starts empty. Click **+ Add reference**, enter a name and your own reference text, and save it. Buttons on the left select references; the main panel displays their content. References can be edited or removed.

No rule cheat sheets are bundled with this edition.

## Sound bar and sound library

The sound bar sits below the tabs. New sound buttons appear immediately beside **+**, pushing older sounds to the right.

### Add and play a sound

1. Click **+** on the sound bar.
2. Choose **Upload from device**.
3. Select an audio file and enter a name.
4. Click **Add sound**.
5. Press the sound’s play button. Press it again to stop.

Sounds play only on this device. Multiple sounds can play together.

Use **Choose from library** to preview and reuse sounds you have already added. The library is available across local campaigns in the same browser storage context.

### Rename or remove a sound

Open the sound button’s **⋮** menu:

- **Rename** updates the name in the library and campaigns using that library entry.
- **Remove from campaign** removes the button while keeping the audio in your library.

To remove the actual audio, open **Choose from library** and click **Delete**. First remove it from the current campaign’s bar. Deletion asks for confirmation; other saved campaigns referencing the same sound will need the audio restored from a library backup.

### Back up or transfer sounds

Open **+ → Choose from library → Export sound library**. This downloads a JSON backup containing the audio files.

On another device, use **Import sound library** to restore that backup. Import it before using a campaign that references those sounds.

Limits: **100 sounds**, **20 MB per file**, and **70 MB total audio** per library. Actual playback depends on your browser’s supported audio formats.

If browser audio storage is unavailable, the app reports that sounds last only for the current visit. Export the library before closing the page.

## Saving campaigns and starting the next session

**Download save** creates a JSON file containing campaign notes, history, NPCs, references, encounters, the foe library, and sound selections. It does **not** contain the audio files; export the sound library separately.

Save filenames follow this pattern:

```text
Year_Month_Day_CampaignName_SessionNumber.json
2026_Nov_30_MyCampaign_S00.json
```

The date is the download date. Spaces and punctuation are removed from the campaign-name portion.

**Loading a campaign starts the next session.** For example, loading a save ending in `_S00.json` opens **S01** and preserves the earlier session in history. Repeated downloads during the same session keep the same session number.

To continue on another computer:

1. Copy the HTML app, your latest campaign JSON, and your sound-library backup.
2. Open the HTML in the destination browser.
3. Import the sound library if needed.
4. Use **Load save** to load the campaign and begin the next session.

Loading replaces the campaign currently open in the app after confirmation. Download its save first if you want to keep it.

## Clearing and deleting

**Clear campaign**, at the bottom right, asks whether to download a save first. **Yes** requests a campaign download before resetting; **No** resets without downloading. Check that the download completed if you chose Yes. Clearing a campaign keeps the separate sound library.

**Delete session** is in the hamburger menu at the top left. It removes the current session after confirmation. Download a backup before deleting information you may need later.

## Where your data lives

The browser stores a campaign recovery copy when it can. Audio uses a separate browser database. These are conveniences, not substitutes for downloaded backups.

Clearing browser data, using a different browser/profile, private browsing, or moving the HTML file may change or remove access to stored data. Export campaign and audio backups before moving or cleaning up files.

Local DM and Player views are display modes, not separate secure accounts. Anyone with access to the browser or a campaign save can access its stored information. The app does not synchronize devices.

## Troubleshooting

- **An old campaign or creature appears:** The browser may have restored saved data. Remove unwanted library entries or back up and clear the campaign.
- **A sound is missing:** Import the sound-library backup that contains it. A campaign save includes the selection, not the audio.
- **A sound will not play:** Try an MP3 or WAV supported by your browser and check the device’s volume.
- **A stat block is parsed incorrectly:** Review the preview, supply missing HP/AC values, and check the pasted formatting before adding the foe.
- **A downloaded file has not appeared:** Check your browser’s download list and permissions.

## Your content

This edition starts without creature statistics, rule sheets, audio files, or preset website shortcuts. Add your own material. Before sharing campaign saves or sound-library backups, check that they do not contain private notes and that you have permission to distribute their contents.

## Development checks

No build is needed to use the HTML. If you have the source package and Node.js installed, run:

```sh
npm test
```

These checks use simulated browser controls and audio storage. They do not verify actual browser rendering or audio playback.
