
## bubble
Here's how a phone number gets stolen.

## story
### call
A scammer calls your phone company, pretending to be you. "I lost my phone. Can you put my number on my new phone?"
### swap
The trick doesn't always work. This time the worker believes them. Now your calls and texts go to the scammer's phone.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're on the bus. Your phone suddenly says No service.
Everyone else's phone still works.
### screen lock
kind: lock
time: 5:32
status: No service
title: No service
Calls, texts and data have all stopped.
clue: No service = No signal where other phones work. It could be a fault, but it is also what a SIM swap looks like, when someone takes over your number.
clue: Calls, texts and data = If someone has taken over your number, your texts, sign-in codes included, go to their phone.
ask: What do you do?
choice: Wait. It'll come back -> wait
choice: Call my phone company from another phone -> call
### screen wait
kind: result
mark: bad
title: Code sent
A scammer just asked your bank for a sign-in code. It went to the scammer's phone, not yours.
outcome: **They've got your number.** Every text, sign-in codes included, goes to them until you get it back.
### screen call
kind: result
mark: good
title: Number back
Your phone company gave your number back to you. Your calls and texts come to your phone again.
outcome: **You caught it early.** You got your number back. Now change your email password and your other account passwords, then check your bank for payments you didn't make.
### rule
If your phone suddenly has no signal where it normally works, call your phone company from another phone, or go to one of its stores, right away.
### next
…so here's what to do →
