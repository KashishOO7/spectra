---
id: money-card-alerts-001
schema_version: 1.0.0
version: 1.1.0
title: Turn on payment alerts for your cards
category: account_security
subcategory: card_fraud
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
  setup: 10min
  ongoing: negligible
maturity_level: 1
adversaries:
  - opportunistic
  - criminal_org
attack_vectors:
  - identity_fraud
assets_protected:
  - financial
controls_implemented: []
score_weight: 7
threat_model_multipliers:
  opportunistic: 1.3
  criminal_org: 1.3
multiplier_reasons:
  opportunistic: 'Card details taken in website break-ins are tested on many websites at once, often with a small payment first, and an alert, if your bank offers one, can show you that payment sooner.'
  criminal_org: 'Criminal groups buy stolen card details and spend as much as they can before the card is stopped, so the sooner you notice, the less they can take.'
compensating_controls: []
depends_on: []
related_items:
  - id: money-scam-first-hour-001
    relationship: complementary
    note: If you were tricked into paying a scammer yourself, the linked step says who to contact.
  - id: human-verify-001
    relationship: complementary
    note: A call from someone claiming to be your bank's fraud team can be a scam. Check it by calling the bank yourself, on the number from your card or the bank's official website.
status: active
superseded_by: null
last_verified: '2026-10-19'
verified_by:
  - org:ftc.gov
  - org:consumerfinance.gov
  - org:ncsc.gov.uk
sources:
  - url: https://www.consumerfinance.gov/consumer-tools/bank-accounts/watch-accounts-closely-when-card-data-is-hacked/
    title: Watch accounts closely when card data is hacked | Consumer Financial Protection Bureau
    type: primary
    accessed: '2026-10-19'
  - url: https://consumer.ftc.gov/articles/lost-or-stolen-credit-atm-and-debit-cards
    title: Lost or Stolen Credit, ATM, and Debit Cards | Consumer Advice
    type: primary
    accessed: '2026-10-19'
  - url: https://www.ncsc.gov.uk/guidance/shopping-online-securely
    title: Shopping and paying safely online | National Cyber Security Centre
    type: supporting
    accessed: '2026-10-19'
tags:
  - high_impact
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
    changes: Initial item, row 7 batch A (NEXT §15.6 item 15), from CFPB, FTC and NCSC card advice.
    author: github:KashishOO7
---

## Why
When a website you once paid gets hacked, your card details can be stolen while the card is still in your wallet. Whoever has your card details often tries a tiny payment first, to see if the card works. Then they take more. This can happen months later. Without an alert, you might not see that tiny payment until your statement.
## What
If someone uses your card details, you want to hear about the first payment, not the tenth. So check your account often, and turn on alerts if your bank offers them. Then you may see a payment you didn't make sooner. The sooner your bank knows, the less you're likely to lose. That matters most with a debit card, because the money leaves your account at once.
## How
### all
Do this
Open your bank's app, or your card company's app, and find its notification settings. Turn on payment alerts for each card you use, if your bank offers an alert for every payment. If you don't have the app, ask your bank for alerts by text or email.

Keep opening your statements and checking your account activity too, not only the alerts.

Switch off what you don't use
Many banking apps let you switch a card's payments on and off by kind: online, abroad, contactless (tap to pay), paying with your phone, and cash machines. Turn off the kinds you never use. This can block some payments, but not every one. Switch it back on when you need it.
If your bank offers spending limits, set one that fits what you really spend.
Switching off online payments may not stop subscriptions you already have, so check them after.

If you see a payment you didn't make
Tell your bank or card company right away, in its app or on the number on the back of your card, even if it's tiny.
Ask your bank to cancel the card and send a new one. When it arrives, give the new number to anything that takes regular payments from it, like subscriptions.

If you were tricked into making the payment yourself, tell your bank and report it as a scam.

If your card goes missing
Freeze the card in your bank's app as soon as you notice, if the app offers that. A freeze can stop new payments, but ask your bank what it covers. If you find the card again, unfreeze it.
If it's really gone, or you think it was stolen, report it lost or stolen so the bank cancels it and sends a new one. Do the same if your app can't freeze cards.

Save your bank's number
Save your bank's phone number in your contacts now, from the back of your card or the bank's own website. Then you don't have to search for it when the card is gone.

Calls and messages about your card
Someone calls or messages and says they are from your bank's fraud team. They ask for your PIN, a code sent to your phone, or your full card number. Don't give them any of those details. Hang up, and call the number on your card yourself.
