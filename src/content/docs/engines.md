---
title: Recognition engines
description: Local models, cloud services and Apple's built-in recognition, and how to choose.
---

Open **Settings → Speech**. The top of the page always shows what is in use, and the tabs only change what you
are looking at, never the engine itself.

## Local models (recommended)

Recognition runs on your Mac. Nothing is uploaded and no account is needed. Models are downloaded inside the app, each
verified with a checksum, and can be deleted at any time.

| Model | Size | Good for | Notes |
|---|---|---|---|
| **SenseVoice** (recommended) | about 164 MB | Chinese, English, Japanese, Korean, Cantonese | Writes punctuation and formats numbers. Fast. |
| FireRedASR2 (experimental) | about 520 MB download | Mandarin and English | In our tests its accuracy matched SenseVoice, but it writes no punctuation and is about four times slower. |
| Parakeet TDT v3 (experimental) | about 490 MB download | 25 European languages | Has no Mandarin. |
| Paraformer (experimental) | about 244 MB | Mandarin mixed with English words | Fast, without punctuation. |
| Qwen3-ASR 0.6B (experimental) | about 879 MB | Mandarin, English, Cantonese, Japanese, Korean and more | Includes punctuation. A larger download with higher memory use. |

The active model appears first. Check the installed count and the languages a model supports before switching. Cloud fallback requires a local model that covers the recognition language.

Not sure which fits your voice? [Compare them with your own voice](../compare-models/).

### Recognition settings

The **Recognition settings** tab holds language, number formatting, voice-detection sensitivity and CPU use.

- **Recognition language.** Choose the language you speak under the Mac’s built-in recognition. Local models and services with automatic language detection may use it as a hint. Changing the interface language does not change this choice.
- **Voice-detection sensitivity.** Move toward "More sensitive" if you speak softly and the start gets cut off; toward
  "Fewer false starts" if background noise is treated as speech.
- **Mixed numbers.** When a local model writes a number half in digits and half in Chinese numerals (`十0本`, `二0次`), Cadenza
  writes it in digits (`10本`, `20次`). Words such as `一个`, `一下`, `第二章` and `百分之百` are never changed.

## Cloud services (optional)

Available providers include Deepgram, OpenAI, Groq, Google Cloud, Azure, AssemblyAI, ElevenLabs, iFLYTEK, Volcengine, Tencent Cloud, Alibaba Cloud and Baidu. You use your own account and credentials, which are
stored in the macOS Keychain. **Audio is sent to the provider only after you agree for that provider.** Cancelling a
recording stops further upload but cannot recall audio that was already sent.

If the cloud fails or you are offline, Cadenza can continue with a local model (the "When the cloud fails" setting on the Cloud services tab).

## Apple's built-in recognition

Uses macOS speech recognition. An extra switch decides whether Apple's servers may be used, which can be more accurate but
sends audio to Apple.

## Never go online

The switch at the top of the page hides the cloud services and Apple's recognition, and the app makes no automatic network
connections. Local models must already be downloaded.

## How accurate is it?

On a benchmark of synthesized Mandarin speech, SenseVoice reached about 10% character error rate overall and about
1% on short sentences; FireRedASR2 about 10.6%. Synthesized speech is cleaner than a person and the benchmark cannot
measure your voice or accent, so treat the numbers as a guide. See the [accuracy benchmark](../developers/accuracy/).

[See where to find each provider’s keys and fill in the fields](../cloud-credentials/).
