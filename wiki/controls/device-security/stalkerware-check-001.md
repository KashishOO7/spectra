---
id: stalkerware-check-001
schema_version: 1.0.0
version: 1.1.0
title: Check your devices for hidden tracking apps
category: device_security
subcategory: malware_protection
tracks:
  - known_person_risk
platforms:
  - android
  - ios
not_applicable_if: []
sensitive: true
difficulty:
  technical: 2
  disruption: 2
  reversibility: 2
time_estimate:
  setup: 2hr
  ongoing: low
maturity_level: 2
adversaries:
  - intimate_partner
  - targeted_individual
attack_vectors:
  - malware
  - physical_access
  - insider_access
assets_protected:
  - location
  - communications
  - local_data
  - relationships
  - behavioral_data
controls_implemented: []
score_weight: 9
threat_model_multipliers:
  intimate_partner: 2
  targeted_individual: 1.5
  opportunistic: 0.1
  criminal_org: 0.2
multiplier_reasons:
  intimate_partner: 'Hidden tracking apps are most often put on by a partner with access to the phone, which is why this step exists.'
  targeted_individual: 'A person after you who gets the phone for a few minutes can install one.'
  opportunistic: 'Tracking apps need someone to hold your phone, which a bulk scammer never does.'
  criminal_org: 'Groups rarely install tracking apps on one person, so hardly a reason.'
compensating_controls: []
depends_on:
  - id: device-screenlock-001
    reason: Stalkerware is usually put on by someone who had your unlocked phone in their hands, or who knows your account password. A screen lock they cannot guess makes the first of those harder, but changing it can be noticed by whoever put stalkerware there.
    hard_dependency: false
related_items:
  - id: location-exposure-001
    relationship: required_companion
    note: Someone can also keep track of you without stalkerware, for example through location sharing you did not agree to, so check for both at the same time.
  - id: device-screenlock-001
    relationship: complementary
    note: Stalkerware is usually put on by someone who had your unlocked phone in their hands, or who knows your account password, so a screen lock they cannot guess helps only against the first of those.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
sources:
  - url: https://stopstalkerware.org/resources/
    title: 'Resources: Coalition Against Stalkerware'
    type: supporting
    accessed: '2026-03-04'
  - url: https://support.apple.com/guide/personal-safety/safety-check-iphone-ios-16-ips2aad835e1/web
    title: Safety Check for an iPhone with iOS 16 or later - Apple Support
    type: primary
    accessed: '2026-09-27'
  - url: https://support.google.com/accounts/answer/3067630?hl=en
    title: See devices with account access - Google Account Help
    type: primary
    accessed: '2026-09-27'
  - url: https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/
    title: "Stalkerware detection, removal and prevention: Coalition Against Stalkerware"
    type: supporting
    accessed: '2026-12-07'
  - url: https://www.techsafety.org/spyware-and-stalkerware-phone-surveillance
    title: "Spyware and stalkerware: phone surveillance: NNEDV Safety Net"
    type: supporting
    accessed: '2026-12-07'
  - url: https://consumer.ftc.gov/articles/stalkerware-what-know
    title: "Stalkerware: what to know: FTC"
    type: supporting
    accessed: '2026-12-07'
  - url: https://support.apple.com/guide/personal-safety/ips327569a75/web
    title: "Manage configuration profiles: Apple Personal Safety User Guide"
    type: supporting
    accessed: '2026-12-07'
  - url: https://support.google.com/accessibility/android/answer/6376570?hl=en
    title: "Get started on Android with TalkBack and Accessibility settings: Android Accessibility Help"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - sensitive
  - intimate_partner_threat
  - safety_planning_required
  - high_impact
created_at: '2026-03-04'
created_by: github:KashishOO7
changelog:
  - version: 1.0.0
    date: '2026-03-04'
    changes: Initial item. Reviewed for trauma-informed framing.
    author: github:KashishOO7
---

## Why
Stalkerware is a spy app someone puts on your phone to see your messages, calls, location and photos, often with no sign on the phone. It is usually put there by someone who had your unlocked phone in their hands, or who knows your account password. If it is there, someone is watching you in secret, and that can be part of other abuse.
## What
Check your phone for apps you never put there, and for apps with more access than they need. Also check who is signed in to your accounts, because someone who has your password doesn't need an app at all.
## How
### all
Before you start
If you think you may be in danger, don't search the web about spy apps on the phone you suspect. Use a friend's phone: if a spy app is on yours, the person watching you can see what you search.
Removing or changing anything may alert the person, so wait until you have help.

Do this
Look for apps you did not install, and for permissions that give an app more reach than it needs.

Apps to look for
- Look for apps you don't recognise in the full list of apps, not just on the home screen. A spy app can have a plain, ordinary name. iPhone: search Settings for iPhone Storage. Android: open the full list of apps in Settings. The names differ between phones, so if there is an option to show system apps, turn it on.
- Android: search Settings for Accessibility, and look for an app there that you didn't turn on yourself.
- iPhone: look for a profile you didn't set up. Search Settings for VPN & Device Management.

Who is in your accounts
- iPhone: search Settings for Safety Check, and open Manage Sharing & Access to see who can see your location. Don't tap Emergency Reset yet: it stops all sharing at once, and the person may notice.
- Google: open Your devices in your Google Account's security settings.

Don't remove anything yet
Finding nothing doesn't prove the phone is clean. Note anything you find. A screenshot may sync to an account the person can see, so ask whoever is helping you where to keep it.
If the person watching you could become dangerous, talk to a domestic abuse service before you change anything. Its staff help people whose phones are watched every day, and can help you plan what to change first. The Coalition Against Stalkerware lists organisations that can help: stopstalkerware.org

## Law
### global
In some countries, putting monitoring software on someone's device without their consent is a crime.
