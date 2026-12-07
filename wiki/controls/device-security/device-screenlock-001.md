---
id: device-screenlock-001
schema_version: 1.0.0
version: 2.1.0
title: Set a strong screen lock, not just your face or thumb
category: device_security
subcategory: physical_security
tracks:
  - general
  - public_work
platforms:
  - all
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 2
  reversibility: 1
time_estimate:
  setup: 5min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
  - intimate_partner
  - targeted_individual
  - domestic_government
attack_vectors:
  - physical_access
assets_protected:
  - local_data
  - credentials
  - communications
controls_implemented: []
score_weight: 8.5
threat_model_multipliers:
  opportunistic: 1
  intimate_partner: 2
  targeted_individual: 1.5
  domestic_government: 1.8
multiplier_reasons:
  opportunistic: 'A lock stops whoever picks up a lost phone, which is about the same for anyone.'
  intimate_partner: 'A partner has the phone in reach every day, and a lock they do not know is the first thing that keeps them out.'
  targeted_individual: 'A person after you who gets the phone for a moment is stopped by a strong lock.'
  domestic_government: 'A passcode is harder to force from you than a face or a finger, and in some countries officers can make you unlock with those, which is why this step warns about them.'
compensating_controls: []
depends_on: []
related_items:
  - id: device-encrypt-001
    relationship: required_companion
    note: On a laptop, a login password alone does not stop someone taking the drive out and reading it. That step turns on the encryption that does.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
sources:
  - url: https://ssd.eff.org/module/how-to-get-to-know-android-privacy-and-security-settings
    title: 'Android Privacy and Security Settings: EFF Surveillance Self-Defense'
    type: primary
    accessed: '2026-03-06'
  - url: https://www.eff.org/wp/digital-privacy-us-border-2017
    title: 'Digital Privacy at the US Border: EFF'
    type: supporting
    accessed: '2026-09-26'
  - url: https://www.legislation.gov.uk/ukpga/2000/23/section/53
    title: 'Regulation of Investigatory Powers Act 2000, section 53: legislation.gov.uk'
    type: supporting
    accessed: '2026-09-26'
  - url: https://www.cbsa-asfc.gc.ca/travel-voyage/edd-ean-eng.html
    title: 'Examining personal digital devices at the Canadian border: CBSA'
    type: supporting
    accessed: '2026-09-25'
  - url: https://support.apple.com/en-us/118430
    title: Use a computer to reset your iPhone and your passcode - Apple Support
    type: supporting
    accessed: '2026-09-27'
  - url: https://support.microsoft.com/en-us/accounts-billing/security/sign-in-options-in-windows
    title: Sign-In Options in Windows - Microsoft Support
    type: supporting
    accessed: '2026-12-04'
  - url: https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows
    title: Keyboard shortcuts in Windows - Microsoft Support
    type: supporting
    accessed: '2026-12-04'
  - url: https://support.apple.com/guide/mac-help/change-lock-screen-settings-on-mac-mh11784/mac
    title: Change Lock Screen settings on Mac - Apple Support
    type: supporting
    accessed: '2026-12-04'
  - url: https://support.apple.com/en-us/102650
    title: Mac keyboard shortcuts - Apple Support
    type: supporting
    accessed: '2026-12-04'
  - url: https://support.apple.com/guide/personal-safety/ips93055ab1a/web
    title: "Stolen Device Protection: Apple Personal Safety User Guide"
    type: supporting
    accessed: '2026-12-07'
  - url: https://support.google.com/android/answer/9079129?hl=en
    title: "Set screen lock on an Android device: Android Help"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - physical_security
  - legal_defense
created_at: '2026-02-25'
created_by: github:@KashishOO7
changelog:
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Explicitly addressed the legal/compulsion risk of biometrics vs PINs.
    author: github:@KashishOO7
---

## Why
If your phone or laptop is stolen, or someone at a repair shop picks it up, an easy code lets them in to read everything on it. And someone you live with could open it with your finger while you're asleep.
## What
Set a PIN of at least six digits, or a password. Face or fingerprint unlock can stay on as a quicker way in, and the code is still needed after a restart. The phone's encryption depends on that code, and a four-digit PIN is easier to guess or see than a six-digit one.
## How
### all
Do this
Set a six-digit PIN or a password, not just your face or your thumb.
Don't choose a code that is easy to guess, such as your birthday.

Where to set it
- iPhone: search Settings for Passcode.
- Android: search Settings for Screen lock.
- Windows: search Settings for Sign-in options, and set a PIN or a password.
- Mac: search System Settings for Lock Screen, and choose how soon it asks for your password after the screen turns off. The sooner, the safer.

Lock the computer when you walk away
- Windows: press the Windows key and L.
- Mac: press Control, Command and Q.

A longer password
A phone without a strong password is easier to break into with tools that try to guess the code. For the strongest lock, use a password instead of a PIN. The longer it is, the stronger it is.

If you forget a phone's code, you may have to erase the phone to get back in. A backup or your cloud photo library may get your photos back.

Make the next unlock need your code
- iPhone: hold the side button and either volume button until the sliders appear, then let go and tap Cancel. Don't keep holding: that starts a countdown to call emergency services.
- Any phone: restart it.

Turn on theft protection
- iPhone: search Settings for Stolen Device Protection. When the phone is away from places like home or work, changing your Apple Account password then needs your face or fingerprint and an hour's wait, so a thief who saw your code can't do it straight away.

Test it
- Any phone: do one of the steps under Make the next unlock need your code, then try your face or finger. If the phone asks for your code instead, it worked.
- Windows: lock it, then press any key. If it asks you to sign in, it worked.
- Mac: lock it, then press any key. If it asks for your password or your finger, it worked.
## Where you are
### border_device_inspection
Why the code matters more here
Someone can hold the phone up to your face or press your finger on it. A code only works if you give it.
Some countries protect a code more than a face or finger, but at some borders you can be required to give your code too, and refusing can mean the phone is kept.

What to do
Switch face and fingerprint off before you reach the checkpoint, using the steps under Make the next unlock need your code. Powering the phone fully off does the same thing.
Face and fingerprint work again once you have unlocked the phone with your code.
## Law
### global
Whether you can be made to unlock a phone, and how, depends on the country and the situation. In some countries a code you remember has more legal protection than your face or finger. In others you can be ordered to give the code as well.
