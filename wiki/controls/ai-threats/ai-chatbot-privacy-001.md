---
id: ai-chatbot-privacy-001
schema_version: 1.0.0
version: 1.2.0
title: Keep private details out of AI chat apps
category: ai_threats
subcategory: ai_data_exposure
tracks:
  - general
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 10min
  ongoing: low
maturity_level: 2
adversaries:
  - data_broker
  - opportunistic
attack_vectors:
  - metadata_analysis
assets_protected:
  - credentials
  - identity
controls_implemented: []
score_weight: 5.5
threat_model_multipliers:
  data_broker: 1.3
  opportunistic: 1.1
multiplier_reasons:
  data_broker: 'What you type into an AI chat app may be kept and used for training or advertising, so keeping details out matters more where data is collected and sold.'
  opportunistic: 'A chat history can be read if the account is broken into, so a small rise only.'
compensating_controls: []
depends_on: []
related_items: []
status: active
superseded_by: null
last_verified: '2026-09-29'
verified_by:
  - org:google.com
  - org:openai.com
sources:
  - url: https://support.google.com/gemini/answer/13594961?hl=en
    title: Gemini Apps Privacy Hub - Gemini Apps Help
    type: primary
    accessed: '2026-09-29'
  - url: https://help.openai.com/en/articles/7730893-data-controls-faq
    title: Data controls in ChatGPT | OpenAI Help Center
    type: primary
    accessed: '2026-09-29'
  - url: https://support.google.com/gemini/answer/13278892?hl=en
    title: Manage & delete your activity in Gemini Apps - Gemini Apps Help
    type: supporting
    accessed: '2026-09-29'
  - url: https://support.microsoft.com/en-us/topic/privacy-faq-for-microsoft-copilot-27b3a435-8dc9-4b55-9a4b-58eeb9647a7f
    title: Privacy FAQ for Microsoft Copilot | Microsoft Support
    type: supporting
    accessed: '2026-09-29'
tags:
  - free
  - no_tools_required
created_at: '2026-09-29'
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
    date: '2026-09-29'
    changes: Initial item, phase 7 of NEXT §15.4, from Google's, OpenAI's and Microsoft's own privacy pages.
    author: github:KashishOO7
---

## Why
What you type into an AI chat app goes to the company behind it, which keeps a copy. Paste in a bank statement to ask about a charge, and that company now holds your account number. At some companies, people read some chats to check the answers. Many companies use your chats to train their AI model, so the AI learns from them, unless you switch that off. One company that makes these apps asks you, on its own help page, not to type anything private, because those people may read it.
## What
Leave out passwords, card numbers and other private details, and switch off the setting that lets the company train its AI model on your chats.
## How
### all
Do this
Before you paste or upload something, take out anything private: passwords and codes, card and bank numbers, ID numbers, health details, other people's names and messages, and work files you haven't been told you can share. Then switch off training in settings.

Turn off training
Open the app's settings and find the switch about using your chats to train or improve its models, often under Data controls, Privacy or Activity. Turn it off. The company still keeps your chats.
- If you use it by voice, there may be a separate switch.
- In some apps the same switch also stops saving your chat history.

Memory and temporary chats
- Some apps remember things like your name for later chats. That's a separate setting: look for Memory or Personalisation to see it, delete things or turn it off.
- If the app offers a temporary chat, use it for anything you'd rather not keep. It isn't in your history or used for training. The company may still keep a copy for weeks, to check for misuse.

Your old chats
- Delete chats you don't need. Some companies keep chats for months.
- The company's policy says how long it keeps chats, including ones a person has read.
- Feedback may be used to train the model, and some companies also have people review chats.
- If you shared a chat by link, delete the link too. Deleting the chat may not remove it.
