---
id: auth-2fa-001
schema_version: 1.0.0
version: 2.2.0
title: Turn on two-factor authentication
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
  reversibility: 1
time_estimate:
  setup: 30min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
  - targeted_individual
  - criminal_org
  - intimate_partner
  - ai_automated
attack_vectors:
  - credential_stuffing
  - phishing
  - sim_swap
assets_protected:
  - credentials
  - cloud_data
  - communications
  - financial
  - identity
controls_implemented: []
score_weight: 9.5
threat_model_multipliers:
  opportunistic: 1.2
  targeted_individual: 1.5
  criminal_org: 1.4
  intimate_partner: 1.3
  domestic_government: 1.6
  foreign_government: 1.8
  ai_automated: 1.5
multiplier_reasons:
  opportunistic: 'A password tried in bulk gets nowhere without the second proof.'
  targeted_individual: 'A person who learns your password, by watching or guessing, still does not have your phone or key.'
  criminal_org: 'Groups with stolen passwords in hand are stopped at the second proof unless they also take the phone number, which the SIM PIN step covers.'
  intimate_partner: 'A partner may already know your passwords; a second proof on your own device stops them signing in from theirs, though not if they can unlock your phone.'
  domestic_government: 'Phishing the accounts of people they watch is a common first move, and a second proof, a security key above all, is the main defence. Below a foreign government because your own can ask the provider for the data instead.'
  foreign_government: 'Foreign services phish the accounts of chosen targets, and a second proof defeats a stolen password; they cannot simply ask your provider.'
  ai_automated: 'AI makes fake sign-in pages convincing enough to collect passwords, and the second proof stops a collected password on its own. A page that relays the code at once still gets past it, as the step says, so not higher.'
compensating_controls: []
depends_on: []
related_items:
  - id: auth-backup-codes-001
    relationship: required_companion
    note: Save the backup codes an account offers when you turn on two-factor authentication.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:privacyguides.org
  - org:eff.org
sources:
  - url: https://privacyguides.org/en/basics/multi-factor-authentication/
    title: Multi-Factor Authentication, Privacy Guides
    type: primary
    accessed: '2026-03-04'
  - url: https://ssd.eff.org/module/how-enable-two-factor-authentication
    title: How to Enable Two-Factor Authentication, EFF Surveillance Self-Defense
    type: supporting
    accessed: '2026-03-05'
  - url: https://support.google.com/accounts/answer/185839?hl=en
    title: Turn on 2-Step Verification - Google Account Help
    type: supporting
    accessed: '2026-09-27'
  - url: https://www.ncsc.gov.uk/news/use-credential-stuffing-tools
    title: "Use of credential stuffing tools: NCSC"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - foundation
  - phishing_defense
created_at: '2026-02-25'
created_by: github:KashishOO7
changelog:
  - version: 2.2.0
    date: '2026-11-27'
    changes: Rewritten in the comic voice from the approved final mock; one account at a time, the sign-in question and fake pages added to the how-to.
    author: github:@KashishOO7
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Tiered recommendations (TOTP vs Hardware Keys). Added SIM-swapping warning.
    author: github:KashishOO7
---

## Why
Websites get hacked all the time, and the passwords stolen from them get tried on other sites. If you used the same password on an old shopping site and on your email, a hacker who steals that password can sign in to both.
## What
If a hacker gets your password, they can sign in as you. So turn on two-factor authentication: after your password, the site also asks for a code from your phone.
## How
### all
Do this
Open an account's security settings and turn on two-factor authentication. Some apps call it two-step verification. It's the same thing. Go one account at a time, in this order:
1. Your email. If you only do one today, make it this one: most of your other accounts send their password resets to your email.
2. The account that backs up your phone's photos and files, if you use one
3. Your social media and chat apps, if you use them
4. Your password manager, if you use one
5. Anything with money in it: your bank, payment apps, shopping websites with a saved card
While you set it up, the account may show you backup codes: a short list of spare codes for when you don't have your phone. Write them down and keep the list with your important papers, not on your phone.

Which kind of code?
If you can, pick an authenticator app: a free app that makes the codes on your phone. Look for "authenticator" in your phone's app store, or see the guides below. Its codes work with no signal. If an account only offers codes by text message, turn that on anyway. It still stops a hacker who only has your password.

"Are you trying to sign in?"
Some accounts ask this on your phone instead of sending a code. Anyone who has your password can make that question appear. Only tap Yes if you're signing in right now. If you didn't just try to sign in, tap No, then change the password for that account.

Fake sign-in pages
A message sends you to a page that looks like your email's sign-in. If you type your password and code there, the person behind that page types them into the real site straight away, and gets in. So never sign in from a link in a message. Open the app yourself, or type the address.

Why an app beats text messages
A text goes to your phone number. A hacker can trick your phone company into giving them your phone number. That trick is called a SIM swap. After that, your texts go to their phone, codes included. An authenticator app's codes aren't sent to your number, so a SIM swap doesn't send them to the hacker.

Passkeys
Some accounts offer a passkey. With a passkey, you unlock your phone with your face, fingerprint or PIN, and your phone confirms it is you to the real site. A passkey only works on the real site, so a fake page can't use it. If you see the option in the account's security settings, turn it on, and keep your backup codes too.

Already have an authenticator app?
Keep using it. Open its settings and check that it backs up your codes, and that the backup is end-to-end encrypted. That way a new phone doesn't erase your codes. If the app can't back up, your backup codes get you back in.

Test it
Have your backup codes with you first. If the account remembers this device, it may not ask for a code. Test on a device or browser the account does not remember.

## Where
### res-guide-mfa-001
lists recommended authenticator apps.
### res-guide-security-keys-001
lists security keys, small devices you plug in or tap to sign in. A fake website cannot trick them, but most people do not need one.
