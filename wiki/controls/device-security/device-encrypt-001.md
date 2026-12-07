---
id: device-encrypt-001
schema_version: 1.0.0
version: 2.1.0
title: Turn on encryption so a lost or stolen device cannot be read
category: device_security
subcategory: encryption
tracks:
  - general
  - work_accounts
  - public_work
platforms:
  - windows
  - macos
  - linux
  - android
  - ios
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 2
time_estimate:
  setup: 10min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
  - targeted_individual
  - intimate_partner
  - domestic_government
  - foreign_government
  - criminal_org
attack_vectors:
  - physical_access
assets_protected:
  - local_data
  - credentials
  - identity
  - financial
controls_implemented: []
score_weight: 9.5
threat_model_multipliers:
  opportunistic: 1
  targeted_individual: 1.5
  intimate_partner: 1
  domestic_government: 1.8
  foreign_government: 2
  criminal_org: 1.2
multiplier_reasons:
  opportunistic: 'A lost or stolen device is about the same risk for anyone.'
  targeted_individual: 'A person after you who takes the device wants what is on it, and encryption keeps it unreadable while the device is locked. Was 1.6 until 2026-10-19.'
  intimate_partner: 'A partner usually reaches the phone unlocked or knows the PIN, and encryption does not help then; the screen lock step does. Was 2.0 until 2026-10-19.'
  domestic_government: 'A seized device that is off and encrypted cannot be read without the password.'
  foreign_government: 'Devices are taken or copied at borders and in hotels, and encryption is what keeps a copy unreadable.'
  criminal_org: 'Thieves cannot read the data on a device that is off and encrypted, so a small rise.'
compensating_controls: []
depends_on: []
related_items:
  - id: device-screenlock-001
    relationship: required_companion
    note: A phone's encryption is unlocked by its PIN or passcode, so it is only as strong as that code.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:privacyguides.org
  - org:anonymousplanet.org
sources:
  - url: https://privacyguides.org/en/encryption/
    title: 'Encryption: Privacy Guides'
    type: primary
    accessed: '2026-03-04'
  - url: https://ssd.eff.org/module/how-encrypt-your-windows-device
    title: 'How to Encrypt Your Windows, Mac, or Linux Computer: EFF Surveillance Self-Defense'
    type: supporting
    accessed: '2026-03-06'
emotional_register: null
tags:
  - foundation
  - physical_security
created_at: '2026-02-25'
created_by: github:@KashishOO7
changelog:
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Refined platform notes for explicit local key storage advice. Added Anonymous Planet sourcing.
    author: github:@KashishOO7
---

## Why
If a laptop with no encryption is stolen from a car, the thief doesn't need your password. They can take out the drive, where the files are kept, connect it to another computer and copy everything. Full-disk encryption encrypts everything on the drive, so without your password nobody can read it while the laptop is off. While the laptop is on and you're signed in, the files are unlocked.
## What
Phones can be encrypted too. This step is about your computer, so check it now, because you can't turn encryption on after the laptop is gone. Then save the computer's recovery key, a long code that opens the drive if you forget your password.
## How
### all
Do this
Turn encryption on, so a lost or stolen device cannot be read.
Back up the files you cannot lose before you start.

Where to look
- Windows: search Settings for Device encryption and turn it on. On Pro, Enterprise or Education editions, search the Start menu for BitLocker. You need an administrator account. If you don't see either one, the guide linked below lists what you can do.
- Mac: search System Settings for FileVault and turn it on.
- Linux: encryption is chosen when Linux is installed. If you did not choose it then, you may need to reinstall to turn it on.

The recovery key
Keep it in your password manager, or on paper away from the computer. Without it, a forgotten password can lock you out.
- Windows: if you're signed in with a Microsoft account, the key may already be saved there, at aka.ms/myrecoverykey.
- Mac: FileVault offers your iCloud account or a recovery key. If you pick the key, save it.

Test it
Open the same setting again. Device encryption, BitLocker or FileVault should say On. Don't judge by the start-up screen: an encrypted computer starts up looking the same as before.
## Where
### res-guide-eff-ssd-001
has a guide to encrypting Windows, Mac and Linux computers, including what to do when Windows offers no encryption.
## Where you are
### border_device_inspection
What encryption covers here, and what it does not
Encryption protects what is on a device that is taken from you while it is switched off. It protects nothing on a device you have been made to unlock.
In many countries officers at a crossing can require you to unlock your device. What happens if you refuse depends on the country, and on whether you are a citizen there.

What actually helps
Take less on the device when you travel. Nobody can ask to see what isn't on it.
Power the device fully off before you arrive, so on most phones the first unlock after a restart needs your code.
