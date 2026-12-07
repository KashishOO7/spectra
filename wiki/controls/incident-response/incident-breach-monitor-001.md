---
id: incident-breach-monitor-001
schema_version: 1.0.0
version: 1.3.0
title: Get a warning when your email is in a leak
category: incident_response
subcategory: breach_detection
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
attack_vectors:
  - credential_stuffing
  - data_broker_aggregation
assets_protected:
  - credentials
  - cloud_data
  - financial
controls_implemented: []
score_weight: 6.5
threat_model_multipliers:
  opportunistic: 1.2
  criminal_org: 1.3
  targeted_individual: 1.1
multiplier_reasons:
  opportunistic: 'Leaked passwords are what the bulk attempts use, and an alert lets you change a password before it is tried.'
  criminal_org: 'Fraud groups trade breach data and use it soonest, so early warning is worth most against them.'
  targeted_individual: 'A person after you may look your address up in breach data, but they have other ways in, so a small rise only.'
compensating_controls: []
depends_on: []
related_items:
  - id: auth-password-manager-001
    relationship: required_companion
    note: When an alert arrives, a password manager means there is only one password to change, because no other account shares it.
status: active
superseded_by: null
last_verified: '2026-08-26'
verified_by:
  - org:eff.org
sources:
  - url: https://haveibeenpwned.com/FAQs
    title: 'Have I Been Pwned FAQ: How breach monitoring works'
    type: primary
    accessed: '2026-08-26'
emotional_register: null
tags:
  - free
  - quick
  - monitoring
  - incident_response
created_at: '2025-01-01'
created_by: github:@KashishOO7
changelog:
  - version: 1.3.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice after a gap pass and five readers; one thing at a time.
    author: github:@KashishOO7
  - version: 1.2.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-04-01'
    changes: Firefox Monitor renamed to Mozilla Monitor. Updated URL and added 20-email limit detail. Monitor Plus shut down Dec 2025; free tier unaffected.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2025-01-01'
    changes: Initial item.
    author: github:@KashishOO7
lookups:
  - lookup-choosing-a-tool-001
---

## Why
When a website you joined years ago gets hacked, the email addresses and passwords stolen from it end up on lists. Other people use those lists to try the logins on other sites. If someone tells you your address is on one, you can change that password, and every other account that used it, before anyone tries them. A breach warning is one of the few ways to find out early.
## What
If your email address and password show up in a leak, a hacker can try them on your other accounts before you know. So ask to be told when your email address shows up in a data breach, then change the password on the leaked site and on every account that used it.
## How
### all
Do this
Go to haveibeenpwned.com and type in your email address. It's free and shows which known leaks included your address. For sensitive breaches, you must first sign in and prove you can open the email address. It can't tell you which password leaked, so change the one you used on that leaked site. If you do not know the password, check the ones you might have used with the password checker, then change them everywhere.
To hear about future leaks, use the "notify me" option on the same site, then tap the link in the email it sends you. Do it for each email address you use, one at a time.
The warning goes to the address being watched, so use addresses you can still open.
If you use a password manager, look there too: some can check the accounts they hold.

When a warning arrives
Change the password you used on the leaked site. Then give every other account where you used the same password a new one of its own, because a leaked password gets tried everywhere.

Test it
Search an address you've had for a long time and see which leaks it was in. If your address isn't found, that only means the site knows of no leak with it.

## Where
### res-guide-passwords-001
lists managers, some of which check for breaches for you.
