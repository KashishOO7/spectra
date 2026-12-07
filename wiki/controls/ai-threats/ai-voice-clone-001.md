---
id: ai-voice-clone-001
schema_version: 1.0.0
version: 1.3.0
title: Agree a safe word with your family
category: ai_threats
subcategory: voice_clone_defense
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
  ongoing: negligible
maturity_level: 2
adversaries:
  - targeted_individual
  - criminal_org
  - ai_automated
attack_vectors:
  - voice_clone
  - social_engineering
  - deepfake
assets_protected:
  - financial
  - identity
  - relationships
controls_implemented: []
score_weight: 7.5
threat_model_multipliers:
  targeted_individual: 1.5
  criminal_org: 1.5
  ai_automated: 2
  foreign_government: 1
multiplier_reasons:
  targeted_individual: 'A person after you could clone the voice of someone in your family, though most of these calls come from groups, so a rise below the reason the step exists. Was 1.6 until 2026-10-19.'
  criminal_org: 'Groups run fake emergency calls in the voice of a relative to get money sent fast, and the safe word stops the payment.'
  ai_automated: 'This step exists because AI can clone a voice from a short clip of audio.'
  foreign_government: 'A family safe word is not what protects anyone from a foreign government, so no rise. Was 1.8 until 2026-10-19.'
compensating_controls: []
depends_on: []
related_items:
  - id: human-urgency-001
    relationship: complementary
    note: A call in an AI-made voice asks for money straight away. That step is about stopping when a call rushes you.
  - id: money-scam-first-hour-001
    relationship: complementary
    note: If you have already sent money to a caller using a cloned voice, this step says what to do in the first hour.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
sources:
  - url: https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes
    title: 'FTC Consumer Advice: Scammers use AI to enhance their family emergency schemes'
    type: primary
    accessed: '2026-09-27'
  - url: https://www.ic3.gov/PSA/2024/PSA241203
    title: 'FBI IC3: Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud'
    type: supporting
    accessed: '2026-09-27'
  - url: https://consumer.ftc.gov/articles/how-avoid-scam
    title: 'FTC Consumer Advice: How To Avoid a Scam'
    type: supporting
    accessed: '2026-09-27'
emotional_register: null
tags:
  - behavioral
  - family_safety
created_at: '2026-02-25'
created_by: github:KashishOO7
changelog:
  - version: 1.3.0
    date: '2026-11-28'
    changes: Rewritten in the comic voice after a gap pass, five readers, a gatekeeper and the sources opened; one thing at a time.
    author: github:@KashishOO7
  - version: 1.2.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-03-04'
    changes: Clarified in-person/E2EE transmission requirement for the safe word.
    author: github:KashishOO7
lookups:
  - lookup-is-this-a-scam-001
---

## Why
With voice cloning, a scammer takes a short clip of someone's voice, like a video they posted, and uses AI to make that voice say whatever they type. Then they call you, pretending to be that person, say they're in trouble, like a car crash or an arrest, and ask for money right away. The number on your screen can be faked too. So neither the voice nor the number tells you who's calling.
## What
AI can make a voice sound just like someone in your family. So when a relative's voice asks for money fast, hang up and call them back on the number you have. A safe word your family agrees beforehand lets you check during the call: a scammer won't know it.
## How
### all
Do this
Agree a safe word with your family, to ask for when someone calls in trouble and wants money.

Setting it up
- Agree it privately, not in a public post.
- Pick an unusual word or short phrase that would not come up in normal talk. Don't use a birthday, a pet's name or anything your family posts.

On the call
- Ask the caller to say the word. Never say it first or hint at it.
- If they can't say it, hang up and call your relative's usual number, even if the caller says there's no time.
- If you can't reach your relative, call another relative.
- If the caller wants a money transfer, cryptocurrency or gift cards, that alone is a sign of a scam.

Already sent money?
Call your bank or the payment service now. [See what to do first](/checklist/money-scam-first-hour-001).
