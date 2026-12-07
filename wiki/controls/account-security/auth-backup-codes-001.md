---
id: auth-backup-codes-001
schema_version: 1.0.0
version: 1.2.0
title: Save your backup codes
category: account_security
subcategory: recovery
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
  setup: 5min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
attack_vectors: []
assets_protected:
  - account_access
  - credentials
  - cloud_data
controls_implemented: []
score_weight: 5
threat_model_multipliers:
  opportunistic: 1
multiplier_reasons:
  opportunistic: 'This step is about getting back in after losing a phone, not about stopping an attacker, so no kind of attacker raises it.'
compensating_controls: []
depends_on:
  - id: auth-2fa-001
    reason: An account offers backup codes when you turn on two-factor authentication, so do that first.
    hard_dependency: true
related_items: []
status: active
superseded_by: null
last_verified: '2026-08-26'
verified_by:
  - org:privacyguides.org
sources:
  - url: https://privacyguides.org/en/basics/multi-factor-authentication/
    title: Multi-Factor Authentication, Privacy Guides
    type: primary
    accessed: '2026-08-26'
  - url: https://ssd.eff.org/module/how-enable-two-factor-authentication
    title: How to Enable Two-Factor Authentication | Surveillance Self-Defense
    type: supporting
    accessed: '2026-09-27'
  - url: https://support.google.com/accounts/answer/1187538?hl=en
    title: Sign in with backup codes - Google Account Help
    type: supporting
    accessed: '2026-09-27'
emotional_register: null
tags:
  - free
  - quick
  - recovery
created_at: '2025-01-01'
created_by: github:@KashishOO7
changelog:
  - version: 1.2.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice after a gap pass and five readers; one thing at a time.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2025-01-01'
    changes: Initial item.
    author: github:@KashishOO7
---

## Why
Your sign-in codes are made on your phone, or sent to it. If your phone is lost, broken or stolen, the code you need for your email goes with it, and some accounts have no other way back in. Backup codes get you in without that phone.
## What
If you lose the phone that makes your codes, you can be locked out of your own accounts. So save your backup codes somewhere you can reach without your phone. They're a short list of spare codes an account gives you when you turn on two-factor authentication. Each one signs you in once, in place of the code from your phone.
## How
### all
Do this
Open your email account's security settings, then the two-step or two-factor section. Look for "backup codes" or "recovery codes". Print them or write them down, and keep them with your passport or other important documents.
Then do the same for your password manager, and for your other important accounts. Not every account offers them.

How they work
Each code works once. When you use one, cross it off your paper list.
When you're down to the last one or two, or if you think someone saw them, go back to the same screen and make a fresh list. That cancels the old list with most providers; check that the old codes no longer work, then throw the old paper away and keep the new one.
Nobody who calls or messages you ever needs a backup code. Type one only into the account's own sign-in page.

Where to keep them
Don't keep them in your email or in a note on the phone that makes your codes. You need them exactly when that phone or that inbox is gone.
Keep the codes for your email and your password manager on paper, because those two unlock most of your other accounts. Keep every backup code out of the phone that makes your codes; use paper or a second device.

Test it
Imagine your phone is gone right now. Could you still get into your email? If not, print your email's backup codes now.
