---
id: data-backup-001
schema_version: 1.0.0
version: 2.1.0
title: Back up somewhere the provider cannot read your files
category: data_management
subcategory: backup_security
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
maturity_level: 2
adversaries:
  - opportunistic
  - criminal_org
  - domestic_government
  - foreign_government
  - data_broker
attack_vectors:
  - physical_access
  - supply_chain
  - insider_access
assets_protected:
  - local_data
  - cloud_data
controls_implemented: []
score_weight: 7
threat_model_multipliers:
  opportunistic: 0.8
  targeted_individual: 1.2
  criminal_org: 1.5
  domestic_government: 1.6
  foreign_government: 1.8
  data_broker: 1.1
  ai_automated: 0.7
multiplier_reasons:
  opportunistic: 'A backup the provider cannot read matters a little less against bulk attacks, which want money, not your files.'
  targeted_individual: 'A person after you who breaks into your cloud account cannot read an encrypted backup.'
  criminal_org: 'Groups that lock up files and demand money are beaten by having a backup, and this step also says to keep one copy offline. Was 1.0 until 2026-10-19.'
  domestic_government: 'A provider can be ordered to hand over what it can read, so a backup only you can read matters more.'
  foreign_government: 'Foreign services that reach a provider get nothing from a backup only you can read.'
  data_broker: 'A provider that reads your files can share what it learns, so a small rise.'
  ai_automated: 'AI attacks rarely aim at backups, so it matters less.'
compensating_controls: []
depends_on:
  - id: device-encrypt-001
    reason: Encrypt the device first, so the copy on your own machine is protected too.
    hard_dependency: false
related_items:
  - id: device-encrypt-001
    relationship: complementary
    note: Encryption protects the files on your device. This step protects the copy you keep online.
status: active
superseded_by: null
last_verified: '2026-03-01'
verified_by:
  - org:privacyguides.org
sources:
  - url: https://privacyguides.org/en/cloud/
    title: 'Cloud Storage: Privacy Guides'
    type: primary
    accessed: '2026-03-01'
emotional_register: null
tags:
  - free_option
  - open_source_options
  - privacy_preserving
  - one_time_setup
  - zero_knowledge
created_at: '2026-02-25'
created_by: github:KashishOO7
changelog:
  - version: 2.1.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-01'
    changes: |
      Major rewrite. Previous version led with Cryptomator, creating a friction gap
      that most users won't clear. New approach: Tier 1 = switch to a zero-knowledge
      provider by default (Proton Drive, Filen.io, Internxt, all free tiers, E2EE
      by design, zero additional steps). Tier 2 = Cryptomator for users locked into
      existing providers. Tier 3 = self-hosted/CLI. Updated difficulty from 2hr to
      30min (Tier 1 setup is just app install + sign in). Added iCloud Advanced Data
      Protection as iOS priority action.
    author: github:KashishOO7
  - version: 1.0.0
    date: '2026-02-25'
    changes: Initial item.
    author: github:KashishOO7
lookups:
  - lookup-choosing-a-tool-001
---

## Why
If your phone breaks or is stolen, the photos and messages on it go with it, unless there's a backup. And many cloud backups can be unlocked by the company that stores them. If that company is hacked, your files can be read.
## What
Turn on your phone's backup first. Then, where you can, make it end-to-end encrypted: your files are encrypted on your own phone before they upload, so only your password or recovery key can open them.
## How
### all
Do this
Turn on your phone's backup. Then check whether the company can read it.

Turn it on
- iPhone: search Settings for iCloud Backup and turn it on. Apple can unlock a normal iCloud backup. To stop that, search Settings for Advanced Data Protection, if your iPhone offers it. To use it, you set up either a recovery contact, which is a person you trust, or a recovery key, which is a long code.
- Android: search Settings for Backup and turn it on.

What to look for
Look for wording like end-to-end encrypted, which means the provider cannot read your files. Check that it covers all your files, not only one folder. If your backup can't do this, the guide below lists tools that encrypt your files before they upload.
If only you can open the backup, you lose it when you lose the password. Keep that password, and any recovery key the service gives you, where you can reach them without this device.

Also
It also helps to keep one copy somewhere not connected to the internet, like a USB stick or an external drive in a drawer, if you have one. It survives a locked account or files deleted by mistake. Turn on the drive's encryption, or anyone who takes it can read it. Keep its password with your recovery key.

Test it
Look on the company's help pages for what happens if you forget your password. If the company can give you every file back without a recovery key or contact you set up, it holds a key. If not, nobody there can unlock them.
## Where
### res-guide-cloud-001
lists storage that cannot read your files, and tools that encrypt before upload.
## Law
### global
This step is about your personal files. This is general information, not legal advice.

