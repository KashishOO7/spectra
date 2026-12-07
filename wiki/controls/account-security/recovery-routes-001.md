---
id: recovery-routes-001
schema_version: 1.0.0
version: 1.2.0
title: Check you can get back into your accounts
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
  setup: 30min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
attack_vectors: []
assets_protected:
  - account_access
  - credentials
controls_implemented: []
score_weight: 6.5
threat_model_multipliers:
  opportunistic: 1
multiplier_reasons:
  opportunistic: 'It guards against being locked out, which happens to anyone, so no kind of attacker raises it.'
compensating_controls: []
depends_on: []
related_items:
  - id: auth-backup-codes-001
    relationship: required_companion
    note: That one is about saving the codes in the first place. This one is about the whole route in, and about checking it still works months later.
  - id: recovery-email-first-001
    relationship: required_companion
    note: The address your other accounts reset through is the one that matters most, so it gets its own step.
  - id: stalkerware-check-001
    relationship: related_concept
    note: Written for the reader who thinks somebody else may already be watching the device they are about to change things on. Start there if that is you.
status: active
superseded_by: null
last_verified: '2026-09-07'
verified_by:
  - github:@KashishOO7
sources:
  - url: https://ssd.eff.org/module/how-enable-two-factor-authentication
    title: 'Surveillance Self-Defense: How to Enable Two-factor Authentication'
    type: primary
    accessed: '2026-09-06'
  - url: https://pages.nist.gov/800-63-4/sp800-63b.html
    title: NIST SP 800-63B-4, Digital Identity Guidelines, Authentication and Authenticator Management
    type: primary
    accessed: '2026-09-06'
  - url: https://www.techsafety.org/resources-survivors/technology-safety-plan
    title: 'Safety Net Project: Technology Safety Plan'
    type: supporting
    accessed: '2026-09-07'
emotional_register: null
tags:
  - free
  - recovery
  - account_security
created_at: '2026-09-06'
created_by: github:@KashishOO7
changelog:
  - version: 1.2.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice after a gap pass and five readers; one thing at a time.
    author: github:@KashishOO7
  - version: 1.2.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-09-07'
    changes: Added the branch for a reader whose account may already be reachable by somebody they know. The research is explicit that ordinary account-change advice can be unsafe for that reader.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2026-09-06'
    changes: Initial item. Written for B3b step 5, which added the harm about being locked out.
    author: github:@KashishOO7
---

## Why
Change your phone number, forget to tell your bank, and the next code it sends goes to your old number. You're locked out of your own bank, and nobody even attacked you. Losing your phone or travelling somewhere your number doesn't work can do the same.
## What
If an account still has your old phone number or email address, its recovery message goes there and you're locked out. So check that each important account has a number and an address that still reach you. An old number or address doesn't warn you when it stops working.
## How
### all
Do this
Start with your email, the one your other accounts send resets to. Open its security settings and check three things:
1. The recovery email address. If it's an old work address or one you closed, change it to one you read every week.
2. The recovery phone number. If you've changed number, the account still has the old one.
3. The backup codes, the spare codes for when you don't have your phone. Each works once, so if you've used a few, make a fresh set.
Then do the same for the other accounts that matter most to you.

Where to keep the codes
Keep the codes somewhere you can reach without your phone, because you need them when the phone is lost. Keep the paper copy somewhere only you can reach. If someone shares your home, use a place they cannot search. A note on the same phone isn't a good place.

Test it
Tap "forgot password" on one account and see where the message arrives. If it goes to an address you no longer read, change the recovery address in that account's security settings. If someone else may see your messages, do this test only from an account and device they cannot see.

## By situation
### known_person_risk
Before you change anything
If the person you are worried about has had your passwords, shares a plan with you, or has used your unlocked phone, then changing these settings changes what they can reach.
Think through how they might respond first, and plan for it. A domestic abuse service does this every day and can help you decide which changes to make first.
If you think someone is reading your accounts already, make the changes from a device that person has never had access to.
