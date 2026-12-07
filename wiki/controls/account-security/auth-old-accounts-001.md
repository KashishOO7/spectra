---
id: auth-old-accounts-001
schema_version: 1.0.0
version: 1.1.0
title: Delete accounts you no longer use
category: account_security
subcategory: data_deletion
tracks:
  - general
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 3
time_estimate:
  setup: 2hr
  ongoing: low
maturity_level: 2
adversaries:
  - opportunistic
  - criminal_org
attack_vectors:
  - credential_stuffing
assets_protected:
  - credentials
  - cloud_data
  - identity
controls_implemented: []
score_weight: 5.5
threat_model_multipliers:
  opportunistic: 1.3
  criminal_org: 1.2
multiplier_reasons:
  opportunistic: 'Passwords taken from websites that were broken into are tried on other sites by machine, and an old account often still has a password you used elsewhere.'
  criminal_org: 'Criminal groups sell the details taken in website break-ins, but a forgotten account usually holds less worth taking than one you use, so this step is rated a little lower against these groups than against mass attacks.'
compensating_controls: []
depends_on: []
related_items:
  - id: incident-breach-monitor-001
    relationship: complementary
    note: Breach monitoring alerts you when your email address appears in a known data breach, so you know which old accounts to delete first.
  - id: auth-password-manager-001
    relationship: complementary
    note: An account you cannot delete is safer with a unique password kept in a password manager.
status: active
superseded_by: null
last_verified: '2026-10-19'
verified_by:
  - org:consumerreports.org
sources:
  - url: https://securityplanner.consumerreports.org/tool/delete-old-accounts
    title: Delete Unused Accounts | CR Security Planner
    type: primary
    accessed: '2026-10-19'
tags:
  - free
  - no_tools_required
created_at: '2026-10-19'
created_by: github:KashishOO7
changelog:
  - version: 1.1.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice after a gap pass and five readers; one thing at a time.
    author: github:@KashishOO7
  - version: 1.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 1.0.0
    date: '2026-10-19'
    changes: Initial item, row 7 batch A (NEXT §15.6 item 16), from Consumer Reports' Security Planner.
    author: github:KashishOO7
---

## Why
Say you bought something from a website once and never went back. That account still has your name, your email address, and maybe a password you use somewhere else. If that website ever gets hacked, your details are stolen along with everyone else's, and you might never hear about it.
## What
An account you don't use any more still holds your details, and it can still be hacked. So find the accounts you no longer use and delete them. Deleting an app from your phone doesn't close the account: you delete the account itself, usually in its settings.
## How
### all
Do this
Make a list of accounts you don't use any more. Sign in to each one and delete it.

Where to find them
- The passwords saved in your browser or password manager show many of the sites you signed up to.
- Search your email for "welcome to", "new account" or "confirm your email".
- If you signed in to other apps with a social media account, its settings list them. Delete the accounts you don't use on those apps first, then remove them from that list.

Which ones first
Start with accounts on sites that have been hacked, then the ones holding a card or bank details. The step [Get a warning when your email is in a leak](/checklist/incident-breach-monitor-001) tells you when your email appears in a known leak.

Before you delete one
- Download anything you want to keep, like photos or messages. Once it's gone, it usually can't come back.
- Remove any card or bank details saved in it.
- If you sign in to other apps with this account, with a button such as "Sign in with...", set up another way to sign in to them first, like an email address and password. If you don't, you won't be able to get into them.
- Before you delete an email account, change the reset address on every account that sends resets to it.

If you can't delete one
Give that account a new password you use nowhere else, remove whatever details it lets you, and keep the password in your password manager.
