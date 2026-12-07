---
id: ai-deepfake-video-001
schema_version: 1.0.0
version: 1.2.0
title: Check who is on a video call before you pay
category: ai_threats
subcategory: deepfake_defense
tracks:
  - general
  - ai_focused
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 5min
  ongoing: low
maturity_level: 1
adversaries:
  - targeted_individual
  - criminal_org
  - ai_automated
attack_vectors:
  - deepfake
  - social_engineering
assets_protected:
  - financial
controls_implemented: []
score_weight: 6
threat_model_multipliers:
  targeted_individual: 1.4
  criminal_org: 1.4
  ai_automated: 2.0
multiplier_reasons:
  targeted_individual: "A fake video of someone you know can be made from that person's photos and videos and aimed at the people close to them, so this step counts more against someone who has chosen you."
  criminal_org: 'Organised groups use fake video calls to pose as company managers and get large payments sent, so this step counts more against them.'
  ai_automated: 'This step exists for deepfake video, so it counts twice as much for a reader worried about attacks that use AI.'
compensating_controls: []
depends_on: []
related_items:
  - id: ai-voice-clone-001
    relationship: complementary
    note: Agree a safe word with your family, so a caller who looks or sounds like a relative can prove it is really them.
status: active
superseded_by: null
last_verified: '2026-10-19'
verified_by:
  - org:ic3.gov
sources:
  - url: https://www.ic3.gov/PSA/2024/PSA241203
    title: Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud | Internet Crime Complaint Center (IC3)
    type: primary
    accessed: '2026-10-19'
  - url: https://consumer.ftc.gov/articles/how-avoid-scam
    title: 'FTC Consumer Advice: How To Avoid a Scam'
    type: supporting
    accessed: '2026-11-28'
tags:
  - behavioral
  - ai_threat_relevant
  - free
  - no_tools_required
created_at: '2026-10-19'
created_by: github:KashishOO7
changelog:
  - version: 1.2.0
    date: '2026-11-28'
    changes: Rewritten in the comic voice after a gap pass, five readers, a gatekeeper and the sources opened; one thing at a time.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2026-10-19'
    changes: Initial item, row 7 batch C (NEXT §15.6 item 10), from the FBI's public warning on generative AI fraud; written against ai-voice-clone-001.
    author: github:KashishOO7
---

## Why
AI can learn a real person's face and voice from their photos and videos and make a deepfake. On a live video call, the scammer talks and moves, and the screen shows that person's face talking and moving.
## What
Seeing someone's face on a call doesn't prove who they are. So before you send money or private details because of a video, contact the person another way, with a number you already had or looked up yourself.
## How
### all
Do this
If someone on a video call or in a video message asks for money or private details, stop. Check with the real person another way: a number you already have for them, or one on their official website. If you've already paid, call your bank now, or the payment service you used, and report the fraud to the police or a fraud reporting service.

Signs it's a scam
- They rush you, or say something bad will happen if you don't act now.
- They tell you not to hang up, or to pay before you can check.
- They want gift cards, cryptocurrency or a money transfer.
- They hold up a police badge, an ID card or a bank letter. These are easy to fake too.

What a fake can look like
- The voice doesn't match the lips, or the sound lags behind the picture.
- The face, eyes, teeth, hands, glasses or earrings look odd.
- The shadows don't match the room, or the movements look unnatural.
A good fake can look perfect, so a video without these faults proves nothing.

Who they pretend to be
- If someone you've only met online sends you videos and then asks for money, don't send anything.
- If your boss asks for a work payment on a call, check with them another way first.
- If a famous person promotes an investment or a product in a video or a photo, don't invest or buy because of it.
- If a relative asks you for money, call them back on their usual number. If your family has agreed a secret word, ask for it.

Make deepfakes of you harder
Deepfakes are made from photos and videos posted online. Set your social media so only people you know can see yours. Strangers then have less to make one from.
