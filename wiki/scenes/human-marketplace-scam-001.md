
## bubble
Here's a trick scammers play on people selling things online.

## story
### overpay
You're selling a bike. The buyer says they paid you too much by mistake and asks for the difference back.
### fake-payment
You send it. Then their payment turns out to be fake, and the money you sent was your own.

## next
- And then? →
- Try another trick →

## practice-1
### set
You've put a lamp up for sale. A buyer messages you.
### screen msg
kind: message
time: 16:25
from: Chris (buyer)
Hi, is the lamp still for sale? Before we meet I need to check you're a real person. I've sent a code to your phone, can you tell me what it says?
clue: check you're a real person = A buyer has no reason to check that. It's an excuse to get the code.
clue: sent a code to your phone = That code is for you alone. With it, they can sign in to an account that uses your number and read your messages.
ask: What do you do?
choice: Send them the code -> sent
choice: Say no, and keep talking in the marketplace -> kept
### screen sent
kind: result
mark: bad
title: Your account was taken over
They've used the code to sign in to an account that uses your number.
outcome: **They've signed in as you.** With the code, they can read your messages and lock you out.
### screen kept
kind: result
mark: good
title: You kept the code
The "buyer" stops replying.
outcome: **Your account is still yours.** A real buyer has no reason to ask for a code from your phone.
### rule
Never give a buyer or a seller a code sent to your phone, whatever reason they give.
### next
…so here's what to do →
