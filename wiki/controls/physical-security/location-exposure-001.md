---
id: location-exposure-001
schema_version: 1.0.0
version: 1.2.0
title: Check every app and account that can see where you are
category: physical_security
subcategory: device_physical
tracks:
  - known_person_risk
  - general
platforms:
  - ios
  - android
not_applicable_if: []
sensitive: true
difficulty:
  technical: 1
  disruption: 2
  reversibility: 1
time_estimate:
  setup: 30min
  ongoing: low
maturity_level: 1
adversaries:
  - intimate_partner
  - targeted_individual
attack_vectors:
  - physical_access
  - insider_access
  - osint_passive
assets_protected:
  - location
  - behavioral_data
  - relationships
controls_implemented: []
score_weight: 8.5
threat_model_multipliers:
  intimate_partner: 2
  targeted_individual: 1.6
  opportunistic: 0.2
  data_broker: 1.2
multiplier_reasons:
  intimate_partner: 'Location sharing set up during a relationship often stays on afterwards, which is why this step exists.'
  targeted_individual: 'A person after you can follow you through an app or account that shows where you are.'
  opportunistic: 'Bulk scammers do not follow people, so hardly a reason.'
  data_broker: 'Some apps that can see where you are pass that location on to brokers, and this step checks those apps, so a rise. Was 0.5 until 2026-10-19.'
compensating_controls: []
depends_on: []
related_items:
  - id: stalkerware-check-001
    relationship: required_companion
    note: Stalkerware and hidden location sharing can both be used to watch you, so check for both at the same time.
  - id: data-permissions-001
    relationship: complementary
    note: That step covers every app permission, not only location.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
sources:
  - url: https://www.techsafety.org/resources-survivors
    title: 'Technology Safety Resources for Survivors: NNEDV TechSafety'
    type: primary
    accessed: '2026-03-06'
  - url: https://support.apple.com/guide/personal-safety/safety-check-iphone-ios-16-ips2aad835e1/web
    title: 'Safety Check for an iPhone with iOS 16 or later - Apple Support'
    type: primary
    accessed: '2026-09-27'
  - url: https://support.apple.com/guide/personal-safety/checklist-2-manage-location-information-ips3dbc70436/1.0/web/1.0
    title: 'Checklist 2: Manage location information - Apple Support'
    type: primary
    accessed: '2026-09-27'
  - url: https://support.google.com/accounts/answer/9363497?hl=en
    title: 'Manage your Location Sharing settings - Google Account Help'
    type: primary
    accessed: '2026-09-27'
  - url: https://support.google.com/maps/answer/6258979?hl=en
    title: 'Manage your Google Maps Timeline - Google Maps Help'
    type: primary
    accessed: '2026-09-27'
  - url: https://support.google.com/accounts/answer/3067630?hl=en
    title: 'See devices with account access - Google Account Help'
    type: primary
    accessed: '2026-09-27'
emotional_register: null
tags:
  - free
  - sensitive
  - intimate_partner_threat
  - safety_planning_required
  - location_privacy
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
Your location can reach someone else through a shared account, a family locator app, or sharing you agreed to once and never turned off. That sharing keeps running after you stop trusting someone, until it is turned off.
## What
Go through every app and account that can share where you are, and switch off any sharing you didn't intend, after you have talked to someone you trust. Chat, social and photo apps, and the account your phone signs in with, can all share a location, sometimes all the time.
## How
### all
Before you start
If you think you might be in danger, talk to someone you trust before you change anything, because the person you are worried about may notice when sharing stops.

Do this
Start with the people you share your location with, then the apps that can see it. Turn off anything you did not choose.

People and apps
- Start with the people you share with. On iPhone, open Safety Check, then Manage Sharing & Access. On Google, open your Google Account. Location Sharing is under People & sharing.
- Next, check which apps can see your location. iPhone: search Settings for Location Services, then set apps that do not need location to Never and the few that do to While using the app. Android: open App location permissions, then set apps that do not need location to Don't allow and the few that do to Allow only while using the app.

History and photos
- A maps app can keep a record of places you have been. Search its settings for Timeline, or iPhone Settings for Significant Locations. If you might go to the police, note down the record first, because turning off and deleting Timeline removes your own copy too.
- A photo can carry the place it was taken. Set your camera app's location access to Never. For photos you already have, remove the location before you share them.

Your account password can share your location
An account someone else can sign in to shares your location with no app at all. If someone knows your account password, none of the settings above stop them. To see which devices are signed in, open Your devices in your Google Account. When it is safe, sign out the devices you do not recognize, then change the password and turn on two-factor authentication. They may notice. A family plan with your phone company can share where you are too.
## By situation
### known_person_risk
Before you switch this off
The person who was receiving your location can see when you turn sharing off, and for some people that is the dangerous part.
If the person who may react is someone close to you, make a safety plan before you change anything. A domestic abuse service will help you decide the order.
The Coalition Against Stalkerware lists services that can help: stopstalkerware.org/resources/
