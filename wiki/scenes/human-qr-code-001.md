
## bubble
Here's what can happen at a parking meter.

## story
### qr-sticker-meter
You want to pay for parking, and there is a code on the meter. A scammer has stuck their own code over the real one.
### qr-link-shown
Your phone's own camera shows the code's link on the screen before it opens anything. You read the link first, and open it only if it is the website you expected.

## next
- Then what? →
- Your turn →

## practice-1
### set
You scan the code on a parking meter with your phone's camera.
### screen scan
kind: prompt
time: 18:20
app: Camera
title: Open this link?
The code on the parking meter points to this link:
cityparking.example.fast-pay.example
clue: cityparking.example.fast-pay.example = The name ends in fast-pay.example, so the link belongs to fast-pay.example.
button: Open the link -> opened
primary: Don't open it -> typed
ask: What do you do?
choice: Open the link -> opened
choice: Don't open it. Type the company's web address myself -> typed
### screen opened
kind: result
mark: bad
title: Page opened
A page that looks like the parking company's opens and asks for your card number.
outcome: **The link did not belong to the parking company.** Don't type anything in. If you already have, change a password on the real site, or call your bank if it was card details.
### screen typed
kind: result
mark: good
title: Link not opened
You close the camera without opening the link, and type the parking company's web address yourself.
outcome: **You never opened the sticker's link.** To pay for parking, open the company's app or type its web address yourself.
### rule
Read the link your phone's camera shows, and open it only if it is the website you expected.
### next
…so here's what to do →
