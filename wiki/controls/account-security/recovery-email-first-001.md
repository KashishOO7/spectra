---
id: recovery-email-first-001
schema_version: 1.0.0
version: 1.2.0
title: Protect your main email address
category: account_security
subcategory: recovery
tracks:
  - general
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 2
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 30min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
  - criminal_org
attack_vectors: []
assets_protected:
  - account_access
  - credentials
  - cloud_data
controls_implemented: []
score_weight: 7.5
threat_model_multipliers:
  opportunistic: 1
  criminal_org: 1
multiplier_reasons:
  opportunistic: 'Email resets most other accounts, so it matters for everyone about equally.'
  criminal_org: 'Whoever gets the email gets the resets, whoever they are, so no rise.'
compensating_controls: []
depends_on: []
related_items:
  - id: auth-password-manager-001
    relationship: required_companion
    note: A unique password for this address is the point, and remembering a unique one is what a password manager is for.
  - id: recovery-routes-001
    relationship: required_companion
    note: That step checks the route into each account. This one is about the single address most of those routes run through.
  - id: stalkerware-check-001
    relationship: related_concept
    note: Written for the reader who thinks somebody else may already be watching the device they are about to change things on. Start there if that is you.
status: active
superseded_by: null
last_verified: '2026-09-07'
verified_by:
  - github:@KashishOO7
sources:
  - url: https://www.privacyguides.org/articles/2025/11/15/email-security/
    title: 'Privacy Guides: Email Security, Where We Are and What the Future Holds'
    type: primary
    accessed: '2026-09-06'
  - url: https://ssd.eff.org/module/how-enable-two-factor-authentication
    title: 'Surveillance Self-Defense: How to Enable Two-factor Authentication'
    type: supporting
    accessed: '2026-09-06'
  - url: https://www.techsafety.org/resources-survivors/technology-safety-plan
    title: 'Safety Net Project: Technology Safety Plan'
    type: supporting
    accessed: '2026-09-07'
  - url: https://ssd.eff.org/module/creating-strong-passwords
    title: "Creating Strong Passwords | EFF Surveillance Self-Defense"
    type: supporting
    accessed: '2026-12-04'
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
When you tap "forgot password" on most accounts, the reset link goes to your email. Many accounts send their sign-in codes there too. So a hacker who gets into your email can tap "forgot password" on your shopping and social media accounts, and the reset links arrive in the inbox they're already reading.
## What
If one email resets all your accounts, a hacker who gets into that email can reset every account that uses it. So protect that email first: give it a password you use nowhere else, and turn on two-factor authentication.
## How
### all
Do this
Find the email address your other accounts send their password resets to. Protect that one first:
1. Give it a password you use nowhere else.
2. Turn on two-factor authentication for it, so it asks for a second proof, such as a code or a security key, after the password.
3. Save its backup codes, the spare codes it gives you for when you don't have your phone. Keep them somewhere that isn't your phone. If you lose this account, you can lose all the others too.

A second way back in
Some accounts offer printed recovery codes. Keep those on paper with your other backup codes. With one of those accounts, you can get back in with a code, without going through your email. You won't be able to do this everywhere. Start with the two or three accounts that matter most.

Old email addresses
Some accounts may still send resets to an old email you never open. A hacker who gets into that old email can reset those accounts, and you'd never see the message. So move them to an email you read, or start checking the old one.

Test it
Pick an account that matters to you. Tap "forgot password" on its sign-in page and see which inbox the message arrives in. Do the same for a couple more. If it's the same address every time, that's the one to protect first.

## By situation
### known_person_risk
Before you change anything
A password change and a new second step both change what somebody with existing access can reach. If that somebody is a person you know, think through how they might respond first, and plan for it rather than doing it tonight.
A domestic abuse service can help you decide which changes to make first.
If you think someone can already see your email or other accounts, make these password and sign-in changes from a device they have never had access to.
