
## bubble
Here's how a stolen card gets tested.

## story
### tiny
Your card details leak from a website you once paid. Someone tries a tiny payment first, to see if the card works.

## next
- Your turn →

## practice-1
### set
You're making dinner. Your phone buzzes.
### screen lock
kind: lock
time: 7:12
from: Your bank
notify: Card payment: 1.00 on a website
clue: 1.00 on a website = A tiny payment you didn't make is often a test, to see if the card works before bigger ones.
ask: You didn't buy anything. It's only 1.00. What do you do?
choice: Ignore it. It's tiny -> ignore
choice: Tell my bank right now -> tell
### screen ignore
kind: result
mark: bad
title: Payment: 450.00
The next day, a big one goes through.
outcome: **That was the test.** The tiny payment showed the card works. The big ones came next.
### screen tell
kind: result
mark: good
title: Card cancelled
A new card is on its way.
outcome: **The bank cancelled the card before the big payments in this case.**
### rule
If you see a payment you didn't make, even a tiny one, tell your bank right away, in its app or on the number on your card.
### next
…so here's what to do →
