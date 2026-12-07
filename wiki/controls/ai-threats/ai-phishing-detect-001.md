---
id: ai-phishing-detect-001
schema_version: 1.0.0
version: 1.3.0
title: Check who a message is really from, however well written
category: ai_threats
subcategory: ai_phishing_detection
tracks:
  - general
  - ai_focused
platforms:
  - all
platform_notes_verified:
  all: '2026-03-04'
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 5min
  ongoing: low
maturity_level: 2
adversaries:
  - opportunistic
  - targeted_individual
  - criminal_org
  - ai_automated
  - foreign_government
attack_vectors:
  - phishing
  - spear_phishing
  - social_engineering
assets_protected:
  - credentials
  - financial
  - cloud_data
  - identity
controls_implemented: []
score_weight: 8
threat_model_multipliers:
  opportunistic: 1.2
  targeted_individual: 1.6
  criminal_org: 1.4
  ai_automated: 2
  foreign_government: 1.6
multiplier_reasons:
  opportunistic: 'Bulk phishing is now written by AI too, and checking who really sent a message catches it however well written.'
  targeted_individual: 'A person after you can write a message in the voice of someone you know, so checking the real sender matters more.'
  criminal_org: 'Groups send convincing phishing at scale, and checking the sender address and link is what stops it.'
  ai_automated: 'This step exists because AI removed the spelling mistakes people used to spot scams by.'
  foreign_government: 'Foreign services send carefully written phishing to chosen people, so checking the real sender is a main defence.'
compensating_controls: []
depends_on:
  - id: human-urgency-001
    reason: A message that rushes you is the one to check most carefully, however well it is written.
    hard_dependency: false
related_items:
  - id: human-verify-001
    relationship: required_companion
    note: Check a request by contacting the person or company through a number or website you found yourself.
status: active
superseded_by: null
last_verified: '2026-09-02'
verified_by:
  - org:arxiv.org
sources:
  - url: https://arxiv.org/abs/2305.06972
    title: 'Spear Phishing With Large Language Models: Julian Hazell'
    type: primary
    accessed: '2026-09-02'
  - url: https://support.google.com/mail/answer/180707?hl=en
    title: Check if your Gmail message is authenticated - Gmail Help
    type: supporting
    accessed: '2026-09-27'
  - url: https://www.fcc.gov/consumers/guides/spoofing
    title: Caller ID Spoofing | Federal Communications Commission
    type: supporting
    accessed: '2026-09-27'
  - url: https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/password-managers
    title: 'NCSC: Top tips for staying secure online, Managing your passwords'
    type: supporting
    accessed: '2026-11-28'
  - url: https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams
    title: 'FTC Consumer Advice: How To Recognize and Avoid Phishing Scams'
    type: supporting
    accessed: '2026-11-28'
  - url: https://consumer.ftc.gov/articles/how-avoid-scam
    title: 'FTC Consumer Advice: How To Avoid a Scam'
    type: supporting
    accessed: '2026-11-28'
  - url: https://www.ic3.gov/PSA/2022/PSA221221
    title: 'FBI IC3: Cyber Criminals Impersonating Brands Using Search Engine Advertisement Services to Defraud Users'
    type: supporting
    accessed: '2026-12-06'
  - url: https://www.ncsc.gov.uk/collection/passwords/password-manager-buyers-guide
    title: "Password managers: buyers guide: NCSC"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - behavioral
  - ai_defense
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
    changes: Formalized Zero-Trust Evaluation model in platform notes.
    author: github:KashishOO7
lookups:
  - lookup-is-this-a-scam-001
---

## Why
Many scam messages had bad spelling and a greeting like "Dear customer" that could be for anyone. Now AI tools write them for scammers with no mistakes. They can also add real details about you, like things you have posted publicly. In one study, AI wrote a personal scam email for each of over 600 politicians, for almost nothing each.
## What
A message with perfect spelling and your real details can still be a scam. Its link, attachment, number and reply address can all lead to the scammer. So check with the company itself, never through the message.
## How
### all
Do this
When a message asks you to click, pay, sign in or send details, don't use anything in it. Open the company's own app, type its web address yourself, or call the number on your card, and check there.

Who really sent it?
Anyone can type any name as the sender.
- Email: tap the sender's name to see the address. A fake address can look very close to the real one, so read all of it.
- Some email apps put a question mark by a sender they couldn't check. If there's no mark, that still doesn't prove it's real.
- Texts, calls and chats: the name, number and photo can be faked.

Searching for a company's website
Criminals pay for adverts in search results that lead to copies of real sites. The copy's web address has a small typo or one letter changed.
- Before you open a result, read its whole web address.
- If you know the address, type it yourself.
- An ad blocker, a browser extension that hides adverts, also hides them in search results.

If you use a password manager
It normally fills in your password only on the real website. If it offers nothing on a page that looks like your bank, check the web address before you type anything.

Already clicked or typed something?
- If you typed a password, change it on the real site and anywhere else you used it.
- If you gave card or bank details, call your bank now to block the card.
- If you opened an attachment on a computer, run a full scan with its built-in security app, like Windows Security.
- Report the message as phishing in your app.

Test it
Next time a message says an account has a problem, open the company's app yourself instead and sign in. If there's no problem there, don't trust the message.
