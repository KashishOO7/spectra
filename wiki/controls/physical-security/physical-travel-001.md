---
id: physical-travel-001
schema_version: 1.0.0
version: 2.1.0
title: Prepare devices before crossing international borders
category: physical_security
subcategory: travel_security
tracks:
  - general
  - public_work
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 3
  reversibility: 1
time_estimate:
  setup: 30min
  ongoing: negligible
maturity_level: 2
adversaries:
  - domestic_government
  - foreign_government
  - targeted_individual
attack_vectors:
  - physical_access
assets_protected:
  - local_data
  - communications
  - credentials
controls_implemented: []
score_weight: 7.5
threat_model_multipliers:
  domestic_government: 2
  foreign_government: 2
  targeted_individual: 1.4
  intimate_partner: 1
multiplier_reasons:
  domestic_government: 'Border officers can ask to search devices, which is why this step exists.'
  foreign_government: 'Border searches abroad are the reason for preparing devices before you cross.'
  targeted_individual: 'Travel is a moment when a person after you could get at a device, so a rise.'
  intimate_partner: 'About the same as for anyone.'
compensating_controls: []
depends_on:
  - id: device-encrypt-001
    reason: Turning a device off helps only if it is encrypted. Without encryption, what is on it can be read with the right tools, whether it is on or off.
    hard_dependency: true
related_items:
  - id: device-screenlock-001
    relationship: required_companion
    note: How to set a strong code, and how to make the phone ask for it instead of your face or fingerprint.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
sources:
  - url: https://www.eff.org/wp/digital-privacy-us-border-2017
    title: 'Digital Privacy at the US Border: EFF'
    type: primary
    accessed: '2026-03-04'
  - url: https://www.cbsa-asfc.gc.ca/travel-voyage/edd-ean-eng.html
    title: 'Examining personal digital devices at the Canadian border: CBSA'
    type: supporting
    accessed: '2026-09-25'
  - url: https://ssd.eff.org/module/how-enable-two-factor-authentication
    title: How to Enable Two-Factor Authentication | Surveillance Self-Defense
    type: supporting
    accessed: '2026-09-27'
emotional_register: null
tags:
  - travel
  - legal_defense
created_at: '2026-02-25'
created_by: github:@KashishOO7
changelog:
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Updated with EFF's protocol for RAM clearing and biometric disabling. Removed non-taxonomy attack vector.
    author: github:@KashishOO7
---

## Why
In some countries, border officers can search your phone or laptop, and some can require your password. Refusing can mean the device is kept. Once you unlock it, they can read whatever is on it, even if it's encrypted.
## What
So carry less: before you cross a border, remove from your phone and laptop any app you wouldn't want an officer to read, clear its data, and sign out of that account.
## How
### all
Do this
Before you travel, at home: back up your devices and remove what you don't need on the trip. Then turn them fully off before the border.

Before you go
- A deleted file can sometimes be recovered. If you have a spare phone, carry that one for anything that must not be found.
- If you use a password manager or an authenticator app, check first that you can sign in to them abroad. Text codes may not arrive there.
- Then remove the apps you wouldn't want read, or clear their data, and sign out of the accounts.

At the crossing
Turn your phone and laptop fully off shortly before the border: Power off on a phone, Shut down on a laptop. Closing a laptop's lid leaves it on, asleep. When a phone is switched back on, it asks for your code before your face or finger will work.

If an officer asks you to unlock it
Decide before you travel whether you would unlock a device or give a password. If you're not a citizen there, refusing can mean being refused entry. If you are a citizen of the country you are entering, they may keep your device or hold you for hours. If you had to unlock a device or give a password, change those passwords afterwards from a device you trust.
## Where you are
### border_device_inspection
Do this before you leave
Back up at home, then remove the apps and sign out of the accounts on the devices travelling with you. Put the apps back and sign in again once you have arrived.
In some countries, officers can ask for access to a device without a warrant, and refusing can carry a penalty.

Why remove it rather than rely on the lock
A strong code and encryption protect a device only while it stays locked. If you are ordered to unlock it, or refusing is not safe for you, what is on it can be read.
What you removed before the trip is not there to be read.
### govt_monitors_traffic
Hotel and airport networks
Treat the network as watched, and assume anything not encrypted is being recorded.
Turn your VPN on as soon as you have joined the network, before you open anything else.
## Law
### global
The powers of border officers to search devices differ from country to country. This is general information, not legal advice.
