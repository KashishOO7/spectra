
## bubble
Here's what a fake virus warning looks like.

## story
### popup
A warning fills the screen, with a siren: "Virus found! Call us now!"
### remote
On the call, a scammer asks you to install an app. It lets them see and control your screen.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're reading the news on your phone. Suddenly the screen changes and an alarm sounds.
### screen alert
kind: page
time: 08:51
address: device-security-alert.help
title: WARNING: Virus found
Your phone is infected and your bank details are at risk. Do not close this page. Call our free support line now.
primary: Call support now -> call
close: Close the page -> closed
clue: device-security-alert.help = A website, not a warning from your phone itself.
clue: Do not close this page = Scam pages try to keep you there. You can always close one.
clue: Call our free support line = A real security warning never asks you to call a number.
ask: What do you do?
choice: Call the support line -> call
choice: Close the page -> closed
### screen call
kind: result
mark: bad
title: They ask for control
The "support" worker asks you to install an app so they can fix it. If you install the app they send, they can see your screen.
outcome: **Do not install it.** If you do, they can see everything, and next they'll "find" a virus and charge you, or watch you sign in to your bank.
### screen closed
kind: result
mark: good
title: Page closed
The warning is gone, and your phone works as before.
outcome: **Gone, and nothing taken.** A real security warning never asks you to call a number.
### rule
If a security warning asks you to call a number, it's a scam. Close it, and never call the number.
### next
…so here's what to do →
