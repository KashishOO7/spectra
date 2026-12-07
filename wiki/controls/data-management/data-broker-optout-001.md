---
id: data-broker-optout-001
schema_version: 1.0.0
version: 2.2.0
title: Remove yourself from data broker databases
category: data_management
subcategory: data_deletion
tracks:
  - general
  - known_person_risk
  - public_work
platforms:
  - web
not_applicable_if: []
sensitive: false
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 2hr
  ongoing: low
maturity_level: 2
adversaries:
  - targeted_individual
  - data_broker
  - intimate_partner
  - opportunistic
attack_vectors:
  - data_broker_aggregation
  - osint_passive
assets_protected:
  - location
  - identity
  - relationships
controls_implemented: []
score_weight: 8
threat_model_multipliers:
  targeted_individual: 2
  data_broker: 2
  intimate_partner: 2
  opportunistic: 1.2
multiplier_reasons:
  targeted_individual: 'Broker listings give a home address to anyone who wants to find you, which is why this step exists.'
  data_broker: 'This step exists to take your details out of broker databases.'
  intimate_partner: 'An ex looking for a new address often finds it on a broker site.'
  opportunistic: 'Scammers buy broker lists to aim their messages, so a rise.'
compensating_controls: []
depends_on: []
related_items:
  - id: osint-self-001
    relationship: required_companion
    note: That step's searches of your name, phone number and email address show which people-search sites list you.
status: active
superseded_by: null
last_verified: '2026-03-04'
verified_by:
  - org:eff.org
  - org:privacyguides.org
sources:
  - url: https://privacyguides.org/en/data-broker-removals/
    title: 'Data Removal Services: Privacy Guides'
    type: primary
    accessed: '2026-03-04'
  - url: https://www.eff.org/deeplinks/2025/09/opt-out-october-daily-tips-protect-your-privacy-and-security
    title: 'Opt Out October: Daily Tips to Protect Your Privacy: EFF'
    type: supporting
    accessed: '2026-03-05'
  - url: https://onlineharassmentfieldmanual.pen.org/protecting-information-from-doxing/
    title: 'Managing Your Online Footprint and Protecting from Doxing: PEN America'
    type: supporting
    accessed: '2026-09-25'
  - url: https://www.consumerreports.org/electronics/personal-information/services-that-delete-data-from-people-search-sites-review-a2705843415/
    title: "Services That Delete Your Data From People-Search Sites Don't Work Very Well, Study Finds: Consumer Reports"
    type: supporting
    accessed: '2026-09-25'
  - url: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/
    title: 'Right to erasure: ICO'
    type: supporting
    accessed: '2026-09-25'
  - url: https://oag.ca.gov/privacy/ccpa
    title: 'California Consumer Privacy Act (CCPA): State of California Department of Justice'
    type: supporting
    accessed: '2026-09-25'
  - url: https://www.government.nl/faq/how-do-i-prevent-a-copy-of-my-id-being-used-for-fraudulent-activities
    title: 'How do I prevent a copy of my ID being used for fraudulent activities?: Government.nl'
    type: supporting
    accessed: '2026-09-28'
  - url: https://en.wikipedia.org/wiki/Machine-readable_passport
    title: 'Machine-readable passport: Wikipedia'
    type: supporting
    accessed: '2026-09-28'
  - url: https://en.wikipedia.org/wiki/PDF417
    title: 'PDF417: Wikipedia'
    type: supporting
    accessed: '2026-09-28'
  - url: https://support.apple.com/guide/preview/annotate-a-pdf-prvw11580/mac
    title: 'Annotate a PDF in Preview on Mac: Apple Support'
    type: supporting
    accessed: '2026-09-28'
  - url: https://privacy.ca.gov/drop/
    title: "DROP: Delete Request and Opt-out Platform: California Privacy Protection Agency"
    type: supporting
    accessed: '2026-12-07'
  - url: https://www.privacyguides.org/en/data-broker-removals/
    title: "Data broker removals: Privacy Guides"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - privacy
  - anti_doxxing
created_at: '2026-02-25'
created_by: github:@KashishOO7
changelog:
  - version: 2.2.0
    date: '2026-10-21'
    changes: Rewritten so each block opens on the reader's situation, then what to do, then an example.
    author: github:@KashishOO7
  - version: 2.1.0
    date: '2026-04-01'
    changes: Added environment_notes for has_data_protection_rights flag.
    author: github:@KashishOO7
  - version: 2.0.0
    date: '2026-03-04'
    changes: Added tiering for Manual vs Automated services. Added Privacy Guides sourcing.
    author: github:@KashishOO7
---

## Why
A search for your name and town can bring up a people-search site (also called a data broker) showing your home address, your phone number and the names of your relatives, often for free. Stalkers, scammers and identity thieves can start from that one page.
## What
Ask those sites to remove the page about you. It's usually free. It often has to be done again, because the sites keep collecting new records.
## How
### all
Do this
Search your full name in quotes with your town. On each people-search site that shows your address or phone number, find the opt-out link on that site. In its form, paste your page's web address from the address bar.

Finding the form
- Some companies run several sites, and one opt-out may cover them all.
- If you cannot find a link, search the site's name with opt out, and open only a result on that site's own web address.

Before you send
- A site's own opt-out is usually free. Some may ask for an email address to confirm, so use a separate one if you have it.
- Ask only sites that already show a page about you.
- Some sites want a copy of your ID. You can skip them, but your page there stays up.

If you send a copy of your ID
- Before you take the photo, cover the ID number, photo and signature with paper. On a passport, also cover the lines of < signs along the bottom; on a card, any barcode.
- Use paper: a black box added in an app can often be removed.
- Write the site's name and the date across the copy.

Check it worked
Search again a few weeks later. If your page is still up, or a site now shows one, send an opt-out to that site. Then search about twice a year. A paid service sends requests for you, but only to sites it covers. In a Consumer Reports test, requests sent by hand removed more after four months than each of seven paid services.

## By situation
### known_person_risk
If someone is trying to find you now
Removing your page does not hide your address from anyone who has already seen it. If you are in danger, contact the police or a service that supports people being stalked or abused before you work through the sites yourself.
Sending every request by hand can be too much at a time like this. If a paid removal service covers the sites that list you, it can send the first round for you, and you can go on by hand later.
## Where you are
### has_data_protection_rights
You have a legal right to ask for deletion
Where you live, the law gives you the right to ask a company to delete what it holds about you. Say in your request that you are using that right, so it is clear what you are asking for. The law usually also sets a deadline for the answer.
In some places, one official website sends your deletion request to every registered data broker at once, and they must keep deleting new records about you.

If there is no answer
Keep a copy of each request and the date you sent it. If the company does not answer in the time your law allows, you can complain to the data protection regulator where you live.
## Law
### global
Whether a site has to remove you depends on the law where you live. Many data protection laws give a legal right to have your details deleted. Where no such law applies, many sites still remove you when you ask.
