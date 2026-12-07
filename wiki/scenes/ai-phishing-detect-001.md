
## bubble
Here's how a scammer uses what you post to write a scam message.

## story
### trip-post
You post photos from your trip. A scammer reads them and asks an AI to write you a message.
### ai-email
The message names you, your trip and your airline, and it has no spelling mistakes. It's still a scam.

## next
- Then what? →
- Your turn →

## practice-1
### set
A message arrives about your trip next week.
### screen msg
kind: message
time: 18:12
from: Your Airline
Hi Sam, there's a problem with the card for your booking to the coast on the 12th. Please sign in and confirm your card within 24 hours, or your seats will be cancelled.
link: Confirm your card -> page
clue: to the coast on the 12th = Your real trip, maybe from a post you shared. Knowing it doesn't make the message real.
clue: within 24 hours = A deadline, so you act before you check.
ask: What do you do?
choice: Tap Confirm your card -> page
choice: Open the airline's own app -> app
### screen page
kind: page
time: 18:13
address: your-airline-bookings.help/sign-in
title: Sign in to manage your booking
field: Password = Tap to type
primary: Sign in -> typed
clue: your-airline-bookings.help = This isn't your airline's own web address. A fake page can look just like the real one.
ask: The page looks just like your airline's. What now?
choice: Type my password -> typed
choice: Close it and open the airline's app -> app
### screen typed
kind: result
mark: bad
title: They have your password
The page was a fake. What you typed went straight to the scammer.
outcome: **Now they can sign in as you.** Change that password on the real site now, and anywhere else you used it.
### screen app
kind: result
mark: good
title: Your booking's fine
In the airline's own app, your booking shows no problem at all.
outcome: **The message was a fake.** You checked in the real app, so the scammer got nothing.
### rule
If a message says there's a problem, check in the company's own app, never through the message.
### next
…so here's what to do →
