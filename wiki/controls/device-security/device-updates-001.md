---
id: device-updates-001
schema_version: 1.0.0
version: 1.1.0
title: Turn on automatic updates for your phone and computer
category: device_security
subcategory: updates_patching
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
  - criminal_org
  - targeted_individual
  - ai_automated
attack_vectors:
  - malware
  - phishing
assets_protected:
  - local_data
  - credentials
  - devices
controls_implemented: []
score_weight: 8.5
threat_model_multipliers:
  opportunistic: 1.3
  criminal_org: 1.4
  targeted_individual: 1.2
  ai_automated: 1
multiplier_reasons:
  opportunistic: 'Harmful software spread in bulk uses known holes that updates close.'
  criminal_org: 'Groups that lock up files and demand money get in through holes that updates have already fixed.'
  targeted_individual: 'A skilled person after you may use a known hole, but most get in other ways, so a smaller rise.'
  ai_automated: 'This kind is scam messages, cloned voices and deepfake video, which do not use software flaws, so no rise. Was 1.2 until 2026-10-19.'
compensating_controls: []
depends_on: []
related_items: []
status: active
superseded_by: null
last_verified: '2026-03-31'
verified_by:
  - org:cisa.gov
sources:
  - url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
    title: CISA Known Exploited Vulnerabilities Catalog
    type: primary
    accessed: '2025-01-01'
  - url: https://support.apple.com/en-us/100100
    title: Apple security releases - Apple Support
    type: supporting
    accessed: '2026-09-27'
emotional_register: null
tags:
  - free
  - set_and_forget
  - high_impact
  - quick
created_at: '2025-01-01'
created_by: github:@KashishOO7
changelog:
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
Some security updates fix flaws that hackers may already be using. If you tap "later" for months, your phone keeps that flaw long after the fix came out.
## What
So turn on automatic updates on your phone and computer. The fix then goes in as soon as it's out, without you having to remember.
## How
### all
Do this
Turn on automatic updates for your phone, computer and apps, and restart your browser now and then.

On your phone
- iPhone: search Settings for Software Update. If the screen offers automatic updates, turn them on.
- Android: search Settings for Software update. If there's a switch to download updates automatically, turn it on. Restart when an update asks.
- Apps: on iPhone, turn on App Updates in the App Store settings. On Android, turn on Auto-update apps in the Play Store's settings. If your mobile data is limited, choose the Wi-Fi-only option in the same setting.

On a computer
- Windows: open Windows Update in Settings, check that updates aren't paused, and restart when asked. An update finishes only after the restart.
- Mac: search for Software Update, click the info button next to Automatic Updates, and turn on every option.
- Browser: close it fully now and then so it updates. Click its update button if it shows one.

Test it
Open the update screen and check for updates. It should say the device is up to date. If it offers one, install it.
On Android, About phone shows the date of the last security update. If it's old and no update comes, check the maker's support page to see whether the phone still gets updates.
