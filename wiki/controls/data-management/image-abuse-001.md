---
id: image-abuse-001
schema_version: 1.0.0
version: 1.1.0
title: Know your options if an intimate image is shared without consent
category: data_management
subcategory: data_deletion
tracks:
  - known_person_risk
platforms:
  - all
not_applicable_if: []
sensitive: true
difficulty:
  technical: 1
  disruption: 1
  reversibility: 1
time_estimate:
  setup: 30min
  ongoing: negligible
maturity_level: 2
adversaries:
  - targeted_individual
  - intimate_partner
  - ai_automated
attack_vectors:
  - deepfake
  - insider_access
  - social_engineering
assets_protected:
  - reputation
  - relationships
  - behavioral_data
  - identity
controls_implemented: []
score_weight: 8
threat_model_multipliers:
  targeted_individual: 1.8
  intimate_partner: 2
  ai_automated: 1.6
multiplier_reasons:
  targeted_individual: 'Sharing an intimate image without consent is aimed at one person, so this step matters most here.'
  intimate_partner: 'Intimate images are often shared without consent by a partner or ex, which is why this step exists.'
  ai_automated: 'AI can make a fake intimate image of anyone from ordinary photos, and this step covers what to do when one is shared.'
compensating_controls: []
depends_on: []
related_items:
  - id: stalkerware-check-001
    relationship: related_concept
    note: A partner who shares or threatens to share images may also have put an app on your phone.
  - id: harassment-plan-001
    relationship: related_concept
    note: Shared images can come with a wider harassment campaign.
  - id: ai-voice-clone-001
    relationship: related_concept
    note: How AI can fake a real person's voice or face.
status: active
superseded_by: null
last_verified: '2026-03-01'
verified_by:
  - org:eff.org
sources:
  - url: https://stopncii.org
    title: 'StopNCII: Non-Consensual Intimate Image Platform'
    type: primary
    accessed: '2026-03-01'
  - url: https://cybercivilrights.org/ccri-safety-center/
    title: Cyber Civil Rights Initiative
    type: supporting
    accessed: '2026-03-01'
  - url: https://stopncii.org/how-it-works/
    title: "How StopNCII.org Works | StopNCII.org"
    type: primary
    accessed: '2026-09-27'
  - url: https://takeitdown.ncmec.org/
    title: "Take It Down"
    type: primary
    accessed: '2026-09-27'
  - url: https://www.ic3.gov/PSA/2024/PSA241203
    title: "Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud"
    type: primary
    accessed: '2026-09-27'
  - url: https://www.techsafety.org/resources-survivors/images-consent-abuse
    title: "Images, Consent and Abuse | Safety Net Project"
    type: supporting
    accessed: '2026-12-04'
  - url: https://www.missingkids.org/blog/2025/can-you-remove-nudes-from-the-internet
    title: "Can You Remove Nudes from the Internet? | NCMEC"
    type: supporting
    accessed: '2026-12-04'
  - url: https://support.google.com/websearch/answer/13650142?hl=en
    title: "Get help removing explicit or intimate personal images | Google Search Help"
    type: supporting
    accessed: '2026-12-04'
  - url: https://www.iwf.org.uk/resources/ai-child-abuse-imagery-parent-guide/
    title: 'Protect your child from AI image abuse, parent and carer guide: Internet Watch Foundation and National Crime Agency'
    type: supporting
    accessed: '2026-12-06'
  - url: https://www.iwf.org.uk/faqs/
    title: 'FAQs: Internet Watch Foundation'
    type: supporting
    accessed: '2026-12-06'
  - url: https://www.childnet.com/parents-and-carers/get-help/
    title: 'Get help, parents and carers: Childnet'
    type: supporting
    accessed: '2026-12-06'
  - url: https://www.techsafety.org/documentationtips
    title: "Documentation tips for survivors: NNEDV Safety Net"
    type: supporting
    accessed: '2026-12-07'
emotional_register: null
tags:
  - free
  - high_impact
  - response_pathway
  - prevention_and_response
  - ai_threat_relevant
created_at: '2026-03-04'
created_by: github:@KashishOO7
changelog:
  - version: 1.0.0
    date: '2026-03-04'
    changes: Initial item creation.
    author: github:@KashishOO7
---

## Why
Intimate images shared without consent, or the threat to share them, are used to control, pressure and hurt people. AI tools can now make a fake intimate image of a real person from ordinary photos, so this can happen even if you never shared one. The routes for getting an image blocked or removed exist now, and some of them work before anything is posted.

## What
Learn how to get a private image taken down before you need to. Sharing a private image without consent, or threatening to, is abuse. It is never your fault, even if you chose to send the picture to someone. There are set routes for getting it removed, and you can use some of them before anything is posted.
## How
### all
Do this
Ask to have the image blocked on sites and apps, without sending the image to anyone. Which service you use depends on your age when the image was taken.

The two services
- 18 or over when it was taken: StopNCII.org.
- Under 18 when it was taken: takeitdown.ncmec.org.

How it works
- You choose the image on your own device. The service turns it into a hash, a digital fingerprint of the picture, and sends only the hash. The image itself never leaves your device.
- The sites and apps that work with the service use the hash to find copies, then check each one under their own rules on intimate images.
- You can do this before anything is shared, as well as afterwards, as long as you still have the image.
- StopNCII gives you a case number and a PIN. Write both down, because you need them to check your case later.

If it is already posted
- Before you report it, write down the web address, the account that posted it and the date. Reporting can get the post removed, and the proof of what was there goes with it.
- Then ask the site to remove it, with its report button or form.
- Search engines have their own removal request, so a picture can be taken out of search results while it is still on a site. Search the engine's name together with remove intimate images, and open the removal page only on that search engine's own site, not on a company that charges to remove images.
- If the image was taken when you were under 18, do not download, screenshot, send or share it, even to report it, because making, sharing or keeping one is a crime in many countries. Give the web address instead, and after you report it, do not go back to the page to check.

Where to get help
- If you are in danger or being threatened, contact your local police, and tell a friend, a family member or a support service.
- The Cyber Civil Rights Initiative has a help page for people whose images were shared: cybercivilrights.org/ccri-safety-center/
## Law
### global
Sharing intimate images without consent is a crime in many countries. What you can do, and against whom, depends on where you live, and a lawyer can explain your options. This is general information, not legal advice.
