---
title: Getting started
description: Install Cadenza, choose how it recognizes your speech, and type your first sentence.
---

Cadenza turns speech into text where your cursor is. Hold a shortcut, speak, release.

## What you need

- A Mac (Apple silicon or Intel) running **macOS 14 or later**.
- About 200 MB of free space for the recommended local model (the app downloads it when you ask).
- A microphone.

Choosing a microphone or building a voice button? See the [hardware and buying guide](../hardware/).

## 1. Install

[Download the disk image](../download/) from GitHub Releases, open it and drag Cadenza to Applications. The app is not notarized, so macOS blocks the first launch:
open **System Settings → Privacy & Security** and choose **Open Anyway**. You can also [build it from source](../download/#source)
in a few minutes.

## 2. First run

A short wizard opens the first time. It explains the privacy promise, guides you through the permissions and lets you
choose how speech is recognized. The sensible choice is a **local model**: recognition happens on your Mac and nothing is
uploaded. **SenseVoice** is recommended; the app downloads it for you.

## 3. Allow the permissions

| Permission | Why |
|---|---|
| Microphone | Capture your speech while you record |
| Accessibility | Find the text field and type the result |
| Input Monitoring | Detect the global shortcut |
| Speech Recognition | Only if you choose Apple's built-in recognition |
| Screen Recording | Optional, for screenshots and text recognition from the screen. |

Launch the app from Applications before granting permissions. If the app is missing from a permission list, use the setup guide or **Settings → Privacy** to open the relevant pane. Drag the app icon from the helper panel into the list.

Settings → Privacy shows the state of each one. If the shortcut page says a permission is "on but not working", see
[Shortcuts and permissions](../shortcuts-and-permissions/).

## 4. Dictate

1. Click in a regular text field, such as a new note.
2. **Hold your shortcut** (Left Option by default), speak, then release.
3. The text is typed at the cursor. If it cannot be typed, the app keeps it so you can copy it.

Press **Esc** to cancel a recording. You can change the shortcut, or use "tap to start, tap to stop", on the Shortcut page.

## Find the controls

Cadenza runs in the menu bar by default. Click or right-click its icon to switch microphones or engines, copy the last result or open Settings. Option-click for the classic menu. To show the Dock icon, go to **Settings → General**.

The plush waveform follows your voice while you record. After you let go, a label shows that recognition is underway. Change the indicator in **Settings → General**.

## Interface and recognition languages

The app has ten interface languages. English and Simplified Chinese have been reviewed. Traditional Chinese, Japanese, Korean, German, Spanish, French, Brazilian Portuguese and Russian are machine translations awaiting native-speaker review. The privacy notice and terms are available in English and Simplified Chinese.

Set the language you speak separately in **Settings → Speech**. Check the [model list](../engines/) for language coverage. Changing the interface language leaves this choice intact.

## Next

- [Choose a recognition engine](../engines/)
- [Compare models with your own voice](../compare-models/)
- [Troubleshooting](../troubleshooting/)
