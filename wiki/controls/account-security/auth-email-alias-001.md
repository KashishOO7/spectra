---
id: auth-email-alias-001
schema_version: 1.0.0
version: 1.1.0
title: Use an email alias when you sign up
category: account_security
subcategory: data_minimization
tracks:
  - general
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 2
  disruption: 1
  reversibility: 2
time_estimate:
  setup: 15min
  ongoing: low
maturity_level: 2
adversaries:
  - data_broker
  - opportunistic
attack_vectors:
  - credential_stuffing
  - data_broker_aggregation
assets_protected:
  - identity
  - behavioral_data
controls_implemented: []
score_weight: 4.5
threat_model_multipliers:
  data_broker: 1.5
  opportunistic: 1.2
multiplier_reasons:
  data_broker: 'Companies that collect personal details link what you do on different websites through your email address, and with a different alias on each website, your email address alone no longer connects those websites.'
  opportunistic: 'Scammers send their emails in bulk to addresses taken in data breaches, and an alias keeps your main address off the lists taken from websites that only had the alias.'
compensating_controls: []
depends_on: []
related_items:
  - id: incident-breach-monitor-001
    relationship: complementary
    note: Breach monitoring tells you when one of your email addresses, or an alias, appears in a known data breach.
status: active
superseded_by: null
last_verified: '2026-10-19'
verified_by:
  - org:privacyguides.org
  - org:apple.com
sources:
  - url: https://www.privacyguides.org/en/email-aliasing/
    title: Email Aliasing - Privacy Guides
    type: primary
    accessed: '2026-10-19'
  - url: https://support.apple.com/en-us/105078
    title: How to use Hide My Email with Sign in with Apple - Apple Support
    type: primary
    accessed: '2026-10-19'
tags:
  - privacy
  - free_options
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
    changes: Initial item, row 7 batch B (NEXT §15.6 item 17), from Privacy Guides on email aliasing and Apple's Hide My Email help.
    author: github:KashishOO7
---

## Why
Your email address is what you sign in with on most websites. Enter a prize draw with your main address, the prize-draw site gets hacked, and now your address is on a list. Scam emails start arriving.
## What
If a website you sign up to leaks your email address, you may get scam emails at that address. So give each new website an email alias: an extra address whose mail arrives in your main inbox. The website is never given your main address. If scam emails start arriving at that alias, you can often tell which site leaked it, and you can turn off just that one.
## How
### all
Do this
Next time you sign up somewhere, like a shopping site or a prize draw, use an alias. Keep your main address for your bank, government accounts and the people you write to: you need to keep getting those emails, even if an alias ever stops working.

Where to get aliases
On an iPhone, iPad or Mac, when an app or website offers Sign in with Apple, you can pick Hide My Email. It makes an alias for that app or site only.
Some email providers make aliases, and some services only make aliases. Pick one that lets you turn each alias off on its own and lets you reply from the alias, so the person you write to doesn't see your main address either.

Two things that aren't aliases
Adding a plus sign and a word to your address, like yourname+news, isn't an alias. A website can remove that part and get your main address.
A throwaway address from a site that hands out temporary ones isn't either. Temporary mailboxes are often public. Anyone who knows the address can read the mail. Once the address expires, password reset links can't reach you. Never use one for an account you want to keep.

Keep track
If you use a password manager, save each alias next to the password for its site, so you know which address signs you in where.
Protect the account that makes your aliases with a strong password and two-factor authentication, and keep its backup codes with your other important papers. Whoever gets into that account can redirect every alias.

Before you turn an alias off
Check that no account you still use signs in with it, because that account's reset links go there. An alias you turn off can usually be turned back on to get a reset link. One you delete may not come back.
