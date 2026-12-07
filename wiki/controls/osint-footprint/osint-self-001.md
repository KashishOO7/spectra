---
id: osint-self-001
schema_version: 1.0.0
version: 2.1.0
title: Look yourself up the way a stranger would
category: osint_footprint
subcategory: self_osint_audit
tracks:
  - general
  - public_work
  - known_person_risk
platforms:
  - web
not_applicable_if: []
sensitive: true
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 2hr
  ongoing: low
maturity_level: 2
adversaries:
  - targeted_individual
  - data_broker
  - opportunistic
  - intimate_partner
attack_vectors:
  - osint_passive
  - data_broker_aggregation
assets_protected:
  - location
  - identity
  - relationships
  - reputation
controls_implemented: []
score_weight: 8
threat_model_multipliers:
  targeted_individual: 2
  data_broker: 1.6
  intimate_partner: 1.8
  opportunistic: 0.8
multiplier_reasons:
  targeted_individual: 'Seeing what a stranger finds about you is the defence against someone who has decided to find you.'
  data_broker: 'Broker listings are much of what turns up, so searching shows what to remove.'
  intimate_partner: 'An ex may search for your new address or work, and this shows what they would find.'
  opportunistic: 'Bulk scammers use what is public less than a person who wants you, so slightly less.'
compensating_controls: []
depends_on: []
related_items:
  - id: data-broker-optout-001
    relationship: complementary
    note: When your searches find a people-search site that lists you, that step shows how to have your page removed.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
sources:
  - url: https://inteltechniques.com/workbook.html
    title: IntelTechniques Data Removal Workbook
    type: primary
    accessed: '2026-03-04'
  - url: https://haveibeenpwned.com/
    title: 'Have I Been Pwned'
    type: primary
    accessed: '2026-09-27'
emotional_register: null
tags:
  - audit
  - discovery
created_at: '2026-02-25'
created_by: github:KashishOO7
changelog:
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Explicit OSINT mapping steps added.
    author: github:KashishOO7
---

## Why
Someone who wants to find or trick you can start with what a search already shows: your address, your phone number, old accounts and past leaks. If a search for your name and town shows your home address, that page is where they would start.
## What
A search for yourself shows what a stranger can find. The list tells you what to ask sites to remove.
## How
### all
Do this
Look yourself up the way a stranger would, and write down what you find.

What to search
1. Your full name, in quotes. Do the same for any earlier name, such as a name you used before you married.
2. Your name with each town you've lived in.
3. Your phone number in several formats, with and without spaces or dashes, and each email address you use, in quotes.
4. Your usual username. Old accounts you forgot about can still hold old details.
5. Your profile photo, with a reverse image search, to find accounts using it.

Also check
Put your main email into Have I Been Pwned at haveibeenpwned.com, a free site that lists the known data leaks your email turned up in. It needs no account. If you used the password from one of those sites on other accounts, change it on those accounts too.

What to do with the list
Deal first with anything that could lead someone to your home, then whatever surprised you most. The [data broker step](/checklist/data-broker-optout-001) shows how to ask sites to remove you.
