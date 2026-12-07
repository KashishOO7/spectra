---
id: device-browser-extensions-001
schema_version: 1.0.0
version: 1.0.0
title: Remove the browser extensions you do not need
category: device_security
subcategory: malware_protection
tracks:
  - general
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 2
time_estimate:
  setup: 15min
  ongoing: low
maturity_level: 2
adversaries:
  - opportunistic
  - data_broker
attack_vectors:
  - malware
assets_protected:
  - behavioral_data
  - devices
controls_implemented: []
score_weight: 5.5
threat_model_multipliers:
  opportunistic: 1.2
  data_broker: 1.3
multiplier_reasons:
  opportunistic: 'Harmful extensions are offered to everyone in the same stores as honest ones, so anyone can install one by mistake.'
  data_broker: 'Companies that build profiles of people want to know which websites you visit, and an extension that can read every page sees exactly that, so this step counts a little more against those companies.'
compensating_controls: []
depends_on: []
related_items:
  - id: data-browser-hygiene-001
    relationship: complementary
    note: Your browser's tracking protection and a content blocker block many of the trackers on websites, and the content blocker is one extension worth keeping.
status: active
superseded_by: null
last_verified: '2026-10-19'
verified_by:
  - org:mozilla.org
  - org:google.com
  - org:apple.com
sources:
  - url: https://support.mozilla.org/en-US/kb/tips-assessing-safety-extension
    title: Tips for assessing the safety of an extension | Mozilla Support
    type: primary
    accessed: '2026-10-19'
  - url: https://support.google.com/chrome_webstore/answer/186213?hl=en
    title: Permissions requested by apps and extensions - Chrome Web Store Help
    type: primary
    accessed: '2026-10-19'
  - url: https://support.google.com/chrome_webstore/answer/2664769?hl=en
    title: Install and manage extensions - Chrome Web Store Help
    type: primary
    accessed: '2026-10-19'
  - url: https://support.apple.com/guide/iphone/get-extensions-iphab0432bf6/ios
    title: Get extensions to customize Safari on iPhone - Apple Support
    type: supporting
    accessed: '2026-10-19'
  - url: https://support.apple.com/guide/safari/get-extensions-sfri32508/mac
    title: Get extensions to customize Safari on Mac - Apple Support
    type: supporting
    accessed: '2026-10-19'
tags:
  - privacy
  - free
  - no_tools_required
created_at: '2026-10-19'
created_by: github:KashishOO7
changelog:
  - version: 1.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2026-10-19'
    changes: Initial item, row 7 batch B (NEXT §15.6 item 14), from Mozilla's and Google's extension help and Apple's Safari guides; written against data-browser-hygiene-001.
    author: github:KashishOO7
---

## Why
A browser extension is a small add-on that gives your browser a new feature, such as blocking ads or finding coupons. Many ask to read and change everything on the websites you visit, your bank and your email included. Some are made to collect what you do.
## What
Keep only the extensions you use and trust, with only the access they need. Each one that can read your pages is one more company that can see them.
## How
### all
Do this
Open your browser's list of extensions, remove the ones you don't use, and check what each of the others is allowed to see.

Where to look
- Computer: find Extensions or Add-ons in the browser's menu, and open each one's details to see what it can read.
- iPhone or iPad: search Settings for Extensions to turn them off. Each one comes with an app. Delete that app to remove it.
- Android: open your browser's menu and look for Extensions. If your browser has no Extensions item, there is nothing to do here.

Which ones to keep
- Keep one only if you use it, you know who made it, and you got it from your browser's own extension store.
- What it asks for should fit what it does. A coupon finder doesn't need your location.
- Some, like a password manager, need to read every page. Keep one only if it is the official one from its maker's own site or your browser's extension store.
- Some browsers let you allow an extension only on the websites you pick.

When you add one
Install only from your browser's own extension store, and read what it asks to see before you agree. If an update asks for new access and you can't see why, remove it.

What stops working
Removing one removes its feature and its saved settings. If you're not sure you need one, turn it off instead. You can turn it back on from the same list.
