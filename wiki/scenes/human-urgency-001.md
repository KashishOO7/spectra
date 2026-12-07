
## bubble
Here's how a fake parcel text works.

## story
### parcel-text
A text says your parcel can't be delivered. Pay a small fee within 12 hours, or it goes back.
### fee-page
The link opens a page that looks like the delivery company's. The page belongs to a scammer, who wants your card number.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're waiting for a parcel. Your phone buzzes.
### screen msg
kind: message
time: 14:07
from: Parcel Delivery
Your parcel is on hold: a delivery fee of 1.99 is unpaid. Pay within 12 hours or it will be sent back.
link: parcel-redelivery-fee.com/pay -> page
clue: Pay within 12 hours = A deadline, so you pay before you check.
clue: a delivery fee of 1.99 = A tiny fee is easy to pay without thinking, so you type your card number into the page.
ask: What do you do?
choice: Open the link and pay -> page
choice: Check in the delivery company's own app -> app
### screen page
kind: page
address: parcel-redelivery-fee.com/pay
title: Pay your delivery fee
Amount due: 1.99
field: Card number = •••• •••• •••• ••••
primary: Pay 1.99 -> paid
clue: parcel-redelivery-fee.com = This isn't the delivery company's own web address.
ask: It wants your card number. What now?
choice: Type it in and pay -> paid
choice: Close it and check the delivery app -> app
### screen paid
kind: result
mark: bad
title: Card taken
A few hours later your bank texts you about a payment you didn't make.
outcome: **They've got your card.** The page asked for a tiny fee so you typed your card number without thinking. Call your bank now to block the card.
### screen app
kind: result
mark: good
title: Nothing to pay
The delivery company's own app shows your parcel on its way, with no fee.
outcome: **Your parcel is still on its way.** You checked in the company's own app, not through the text.
### rule
If a text rushes you to pay, don't use its link. Check in the company's own app or website instead.
### next
…so here's what to do →
