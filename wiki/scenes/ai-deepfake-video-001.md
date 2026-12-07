
## bubble
Here's how a deepfake video call works.

## story
### copy-face
From someone's photos and videos, a scammer uses AI to make a deepfake: that person's face, moving and talking when the scammer does.
### video-call
On a video call, a "police officer" with a badge says you must pay a fine today.

## next
- Then what? →
- Your turn →

## practice-1
### set
A video call comes in from an officer you've never met.
### screen ring
kind: call
time: 14:05
from: Officer Grant
app: Incoming video call
decline: Decline -> check
answer: Answer -> call
### screen call
kind: call
time: 14:05
from: Officer Grant
app: Video call · 00:31
"Your bank account was used in a crime. Pay the 900 fine today in gift cards, or we'll arrest you. Don't hang up: it's a live case."
ask: He has a badge and an ID card. What do you do?
end: End -> check
clue: in gift cards = Being asked to pay a fine in gift cards is a sign of a scam.
clue: or we'll arrest you = A threat is used to make you pay before you stop to check.
clue: Don't hang up = Being told not to hang up stops you checking with anyone else.
choice: Pay the fine -> paid
choice: Hang up and call the police yourself -> check
### screen paid
kind: result
mark: bad
title: It was a scam
There was no fine. The gift card numbers went to a scammer.
outcome: **Deepfake or not, it was a scam.** Being told to pay a fine in gift cards is a sign of a scam by itself.
### screen check
kind: result
mark: good
title: No such case
Then you call the police yourself, on the number from their own website. There's no case.
outcome: **You checked another way.** A number you found yourself showed the truth.
### rule
If someone on a video call asks you for money, hang up and check another way, with a number you found yourself.
### next
…so here's what to do →
