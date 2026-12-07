---
id: data-social-visibility-001
schema_version: 1.0.0
version: 1.1.0
title: Set your social media accounts so only people you choose can see them
category: osint_footprint
subcategory: social_media_exposure
tracks:
  - general
  - known_person_risk
  - public_work
platforms:
  - web
  - android
  - ios
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 30min
  ongoing: low
maturity_level: 1
adversaries:
  - targeted_individual
  - data_broker
  - intimate_partner
  - opportunistic
  - ai_automated
  - employer
attack_vectors:
  - osint_passive
  - social_engineering
  - data_broker_aggregation
  - spear_phishing
assets_protected:
  - relationships
  - location
  - reputation
  - identity
  - behavioral_data
controls_implemented: []
score_weight: 7.5
threat_model_multipliers:
  targeted_individual: 1.8
  data_broker: 1.6
  intimate_partner: 1.8
  opportunistic: 1
  ai_automated: 1.5
  employer: 1.4
multiplier_reasons:
  targeted_individual: 'Public profiles are where a person after you starts, so limiting who sees them matters most.'
  data_broker: 'Brokers copy public profiles into the files they sell, so a private profile takes away one of their main sources.'
  intimate_partner: 'An ex can keep watching a public profile, so restricting it matters a lot.'
  opportunistic: 'About the same for anyone.'
  ai_automated: 'Public photos and posts feed AI scams that copy your face, voice and friends, so a rise.'
  employer: 'An employer or school may look at public profiles, so a rise.'
compensating_controls: []
depends_on: []
related_items:
  - id: osint-self-001
    relationship: required_companion
    note: Look yourself up first to see what is already out there, then change the settings for what you find.
  - id: data-ecosystem-audit-001
    relationship: complementary
    note: That step covers what the company collects about you. This one covers what other people can see.
  - id: data-permissions-001
    relationship: complementary
    note: That step controls what apps can reach on your phone. This one controls what your profiles show to other people.
status: active
superseded_by: null
last_verified: '2026-08-26'
verified_by:
  - org:eff.org
sources:
  - url: https://ssd.eff.org/module/protecting-yourself-social-networks
    title: 'Protecting Yourself on Social Networks: EFF SSD'
    type: primary
    accessed: '2026-08-26'
emotional_register: null
tags:
  - free
  - high_impact
  - quick_win
  - anti_doxxing
  - anti_stalking
created_at: '2026-04-01'
created_by: github:@KashishOO7
changelog:
  - version: 1.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2026-04-01'
    changes: Initial item.
    author: github:@KashishOO7
lookups:
  - lookup-account-settings-001
---

## Why
Anyone can see a public profile, including someone trying to find you or pretend to be you. A known scam is to use names from your friend list to make a fake account in a friend's name. Your photos can show where you were. Addresses, street signs or reflections in a photo can reveal where it was taken.
## What
Set each social media account so your posts, photos and friend list are seen only by people you approve, and so strangers can't find you by your phone number or email address. Many apps have a privacy check-up that goes through these settings one by one.
## How
### all
Do this
Set your social accounts so only people you approve can see you.

What to change
- Who can see your profile, friend or follower list, posts and stories. Set each to people you approve.
- Who can find you: turn off being found by phone number, email or search engines, where offered.
- Who can contact you: limit messages and comments, where the app lets you.
- Where you are: turn off adding your location to posts.

Also
- Review your old posts and set who can see them, where the app offers it. Privacy settings can change, so check them now and again.
- Accept friend requests only from people you know. A second account in a friend's name is a known scam.
- In your phone's settings, stop the app reading your contacts. It then can't suggest friends from them.

If you need to be found
If you use an account for work or so people can find you, keep that one public and keep your personal accounts private.

Test it
Ask a friend who doesn't follow you to look at your profile. What they see is roughly what a stranger sees.
