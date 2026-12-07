---
id: auth-password-manager-001
schema_version: 1.0.0
version: 2.2.0
title: Use a password manager
category: account_security
subcategory: authentication
tracks:
  - general
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 2
  reversibility: 2
time_estimate:
  setup: 2hr
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
  - targeted_individual
  - criminal_org
  - ai_automated
attack_vectors:
  - credential_stuffing
  - phishing
assets_protected:
  - credentials
  - financial
  - cloud_data
  - identity
controls_implemented: []
score_weight: 9
threat_model_multipliers:
  opportunistic: 1.3
  targeted_individual: 1.2
  criminal_org: 1.4
  ai_automated: 1.3
multiplier_reasons:
  opportunistic: 'Passwords leaked from one site are tried on others in bulk, and a different password on every site is what stops that working.'
  targeted_individual: 'A person who knows you can guess a password built from your life; a long random one cannot be guessed.'
  criminal_org: 'Fraud groups buy lists of leaked passwords and test them against banks and email at scale, so reuse costs most here.'
  ai_automated: 'A well-written fake sign-in page fools people, but the password manager fills a password only on the site it was saved for.'
compensating_controls: []
depends_on: []
related_items:
  - id: auth-2fa-001
    relationship: required_companion
    note: A stolen password alone does not get into an account that also asks for a second proof.
status: active
superseded_by: null
last_verified: '2026-08-26'
verified_by:
  - org:privacyguides.org
  - org:privacytools.io
sources:
  - url: https://privacyguides.org/en/passwords/
    title: 'Password Managers: Privacy Guides'
    type: primary
    accessed: '2026-08-26'
  - url: https://www.ncsc.gov.uk/news/use-credential-stuffing-tools
    title: "Use of credential stuffing tools: NCSC"
    type: supporting
    accessed: '2026-12-07'
  - url: https://www.ncsc.gov.uk/collection/passwords/password-manager-buyers-guide
    title: "Password managers: buyers guide: NCSC"
    type: supporting
    accessed: '2026-12-07'
  - url: https://www.eff.org/dice
    title: "EFF Dice-Generated Passphrases"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - open_source_options
  - foundation
created_at: '2026-02-25'
created_by: github:KashishOO7
changelog:
  - version: 2.2.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice after a gap pass and five readers; one thing at a time.
    author: github:@KashishOO7
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Tiered recommendations (Cloud vs Local). Integrated Privacy Tools sourcing.
    author: github:KashishOO7
lookups:
  - lookup-choosing-a-tool-001
---

## Why
Websites get hacked, and the passwords stolen from them get tried on other sites. If your shopping site and your email share one password, a hack at the shopping site lets someone into your email. Trying stolen passwords on other sites like this is called credential stuffing.
## What
If you use the same password on more than one site, one hack lets someone into all of them. So use a password manager: it makes a different password for every account, remembers them all and fills them in for you, so you only remember one.
## How
### all
Do this
Get a password manager's app on your phone, and on your computer if you have one, and unlock it with your one password. To pick one, open the Where section below.
On your phone, turn on autofill for it in the phone's settings, or it can't fill anything in.
Then, each time you sign in somewhere, let it save the login. When you have a minute, change that password to a new one it makes for you.
If your password manager has an online account, turn on two-factor authentication for it too, since it holds the passwords for everything else.

Which kind?
Some good password managers are free. There are two kinds.
A syncing one keeps a locked copy of your passwords with the company, so they're on every device you sign in on. Lose your phone and you don't lose them. Most people find this kind easier.
An offline one keeps your passwords in one locked file on your device, with no company account. To use it on another device, you copy that file there yourself.
Either way, pick one where only you can unlock it. A service that can reset your one password may be able to open what you save, so pick one that cannot.

Your one password
Your one password is the only one you remember. Use six random words. Let the password manager's generator pick them: words you choose yourself are easier to guess. Look for "passphrase" in the generator and set it to six words.
If you forget it and the service cannot reset it, everything inside is gone.
So write it down once, on paper, and keep it with your passport or other important documents. Don't keep it in a file on your phone or computer, or inside the password manager itself.

Test it
On your phone, open an app or website you saved a login for and tap the sign-in box. If the password manager offers your login, it's working.

## Where
### res-guide-passwords-001
lists recommended password managers, synced and offline.
