---
id: auth-sim-pin-001
schema_version: 1.0.0
version: 1.1.0
title: Add a PIN to your mobile account
category: account_security
subcategory: account_recovery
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
  setup: 15min
  ongoing: negligible
maturity_level: 2
adversaries:
  - targeted_individual
  - criminal_org
attack_vectors:
  - sim_swap
  - social_engineering
assets_protected:
  - credentials
  - financial
  - communications
controls_implemented: []
score_weight: 7
threat_model_multipliers:
  targeted_individual: 1.5
  criminal_org: 1.3
multiplier_reasons:
  targeted_individual: 'A SIM swap needs your number and your personal details, so it is aimed at one person, and the PIN makes it harder.'
  criminal_org: 'Fraud groups do this to reach bank and crypto accounts that send codes by text; they choose victims, so below the targeted case.'
compensating_controls: []
depends_on: []
related_items:
  - id: auth-2fa-001
    relationship: complementary
    note: A code sent by text goes to whoever has your number. An authenticator app or a security key does not move with it.
status: active
superseded_by: null
last_verified: '2026-09-29'
verified_by:
  - org:ftc.gov
sources:
  - url: https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself
    title: 'SIM Swap Scams: How to Protect Yourself | Consumer Advice'
    type: primary
    accessed: '2026-09-29'
tags:
  - high_impact
  - free
  - no_tools_required
created_at: '2026-09-29'
created_by: github:KashishOO7
changelog:
  - version: 1.1.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice after a gap pass and five readers; one thing at a time.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2026-09-29'
    changes: Initial item, phase 7 of NEXT §15.4, from the FTC's SIM swap advice.
    author: github:KashishOO7
---

## Why
A SIM swap is when a scammer tricks your phone company into giving them your phone number. They may already have details about you from what you shared online or from a phishing message. Then they call your phone company, say your phone was lost or damaged, and ask for a new SIM card connected to your number on a phone they own. If the company believes it, your calls and texts go to the scammer's phone, including the codes that sign you in to your email and your bank. It can cost you a lot.
## What
If someone tricks your phone company into giving them your number, they get your calls, texts and sign-in codes. So ask your phone company to put a PIN or password on your account. Then someone pretending to be you also has to know the PIN. It makes the trick harder, not impossible: a dishonest worker at the company can still ignore it.
## How
### all
Do this
Set up a PIN or password on your phone company account. Its website or app says how, or ask when you call it.
Pick a number you don't use for anything else, and keep it somewhere safe, like your password manager. The company may ask for it when you get a new SIM or switch to another company.
Also ask whether it can lock your number, so no one can put it on a new SIM card or take it to another phone company until you unlock it. Ask whether it can message you when someone tries to move your number. Not every phone company offers these.

Signs someone has taken your number
- Your phone suddenly has no signal: no calls, no texts, no data, where it normally works. Check whether other phones nearby have signal; if they do, treat it as urgent. A network fault or a broken SIM can look the same, so check right away.
- Your phone company tells you your number is now on a new SIM card, and you didn't ask for one.

If that happens
Contact your phone company right away, from another phone or a friend's, to get your number back.
Then change your email password and the passwords for your other accounts, and check your bank and card accounts for payments you didn't make. If you think they got other personal details, report it to your country's identity theft service and follow its steps.

Codes by text
A code sent by text goes to whoever has your number. Where an account offers an authenticator app, a free app that makes the codes on your phone, or a security key, use that instead. Where you can, don't use your phone number as the way to reset your important accounts. The step [Turn on two-factor authentication](/checklist/auth-2fa-001), in this chapter, shows how.
