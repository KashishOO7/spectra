
## bubble
Here's how a call can look like it comes from your bank.

## story
### verify-bank-rings
Your phone rings and the screen shows your bank's real name, because a caller can make your phone show it. The caller says someone is spending on your card, and asks you to read out the code that was just texted to you. The caller is a scammer.
### verify-card-back
You hang up. Then you call your bank yourself, on the number on the back of your card, which is a number you already had.

## next
- Then what? →
- Your turn →

## practice-1
### set
Your phone rings, and the screen shows your bank's name. You answer.
### screen call
kind: call
time: 14:20
from: Your Bank
app: Mobile · 00:21
"Hello, we're calling about your account. Someone is spending on your card. To stop it, read me the code we just texted you."
end: End -> back
clue: Your Bank = A caller can make your phone show your bank's real name, so the name on the screen can't tell you who is calling.
clue: read me the code we just texted you = A real bank won't ring you and ask you to read out a code it just sent.
ask: What do you do?
choice: Read out the code -> read
choice: Hang up and call the number on your card -> back
### screen read
kind: result
mark: bad
title: Code read out
You read the code out to the caller.
outcome: **A real bank won't ask you to read out a code it just sent.** A code lets the caller sign in as you. If a caller asks for a code, hang up and call the number on the back of your card.
### screen back
kind: result
mark: good
title: Call ended
You hang up. To check it, call the number on the back of your card. That call goes to your bank, not to the caller.
outcome: **Call the number from your card, not the number on your screen.** Do the same for any call or message that asks for money, a code or your details.
### rule
If someone asks for money, a code or your details, hang up or close the message, and contact them yourself on a number or website you already had.
### next
…so here's what to do →
