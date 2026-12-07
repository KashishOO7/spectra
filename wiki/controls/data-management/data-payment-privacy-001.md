---
id: data-payment-privacy-001
schema_version: 1.0.0
version: 1.1.0
title: Review privacy and data sharing settings in payment apps
category: data_management
subcategory: data_minimization
tracks:
  - general
  - known_person_risk
platforms:
  - android
  - ios
  - web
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
  - data_broker
  - intimate_partner
  - opportunistic
  - targeted_individual
  - employer
attack_vectors:
  - data_broker_aggregation
  - osint_passive
  - insider_access
assets_protected:
  - financial
  - behavioral_data
  - location
  - identity
controls_implemented: []
score_weight: 6.5
threat_model_multipliers:
  data_broker: 1.8
  intimate_partner: 1.6
  opportunistic: 0.8
  targeted_individual: 1.3
  employer: 1
multiplier_reasons:
  data_broker: 'Payment apps share purchase data for advertising, and the settings stop much of it.'
  intimate_partner: 'Some payment apps show your payments to friends, which a partner or ex can watch.'
  opportunistic: 'Bulk scammers gain little from payment settings, so slightly less.'
  targeted_individual: 'Public payment feeds show who you know and where you go, so a rise.'
  employer: 'Little of what payment apps share reaches an employer, so no rise. Was 1.2 until 2026-10-19.'
compensating_controls: []
depends_on: []
related_items:
  - id: data-ecosystem-audit-001
    relationship: complementary
    note: That step covers what the companies behind your main accounts record about you.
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
  - url: https://news.mit.edu/2015/identify-from-credit-card-metadata-0129
    title: "Privacy challenges | MIT News"
    type: primary
    accessed: '2026-09-27'
  - url: https://ico.org.uk/for-the-public/getting-copies-of-your-information-subject-access-request/
    title: "Getting copies of your information (SAR) | ICO"
    type: supporting
    accessed: '2026-12-04'
  - url: https://oag.ca.gov/privacy/ccpa
    title: "California Consumer Privacy Act | Office of the Attorney General"
    type: supporting
    accessed: '2026-12-04'
  - url: https://www.techsafety.org/financial-abuse-and-technology
    title: "Financial Abuse and Technology | Safety Net Project"
    type: supporting
    accessed: '2026-12-04'
emotional_register: null
tags:
  - free
  - quick_win
  - financial
  - data_leakage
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
What you pay for shows where you live, work, eat and travel, and who you spend time with. MIT researchers took three months of card records for 1.1 million people, with names removed, and found that the dates and places of four purchases were enough to single out 90 percent of them. Anyone who can see a shared payment account can follow your movements through it.

## What
What you buy shows where you live, where you eat and who you see. So turn off the marketing and data-sharing settings in the apps you pay with, so that each app stops the sharing that those settings control. Look in each app's own privacy settings and switch the sharing off.
## How
### all
Do this
In the payment and banking apps you use, turn off offers picked for you, sharing with partners, and the use of what you buy to suggest things.

What to look for
In each app's settings, look for a section about privacy and data sharing. Apps name it differently. If you cannot find one, sign in to your account on the provider's website and look there.
Turn off offers picked for you, sharing with partners, and anything about using what you buy to suggest things. You will see fewer offers chosen for you.

Worth knowing
Do not assume a payment app passes nothing on. Privacy policies are hard to read, so read only the parts that say what the company shares, with whom, and how to opt out.

Test it
If the app, or the account you sign in to it with, has an ads or interests page, open it. The page may show interests based on your activity. If you see a shop or brand you know, turn off the setting that chooses ads for you.
## By situation
### known_person_risk
If someone you know can see the account
A shared or family payment account shows the other person what you buy and where. If that person could be a danger to you, they might notice when you change or leave the account, so plan it first with someone you trust or a service that supports people being stalked or abused. When it is safe to do so, check the app's list of people on the account and remove anyone who should not be there. If the account is held jointly, you may need to close it and open a new one.
## Where you are
### has_data_protection_rights
You can ask what they hold and who else has it
Where you live, a payment or banking provider has to tell you what it keeps about your spending and who it has passed that to, or at least what kinds of company, and it has to answer within a set time.

How to ask
Write to each provider separately and use the words subject access request, or data access request. Using those words makes clear what you are asking for.
Ask two things plainly: what do you hold about me, and who have you shared it with.
Where to send it is in the privacy section of their site or app, usually as a form or an address for their data protection contact.
## Law
### global
The rules on what banks and payment apps may share depend on where you live. In some places you can opt out of some of that sharing. Your provider's privacy notice says what it must do. This is general information, not legal advice.
