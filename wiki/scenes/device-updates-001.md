
## bubble
Here's what happens when you keep tapping Later.

## story
### update-later
Your phone offers a security update. You tap Later. A week on, you tap Later again. Months go by.
### old-flaw
Some updates fix a flaw in the phone's software that hackers may already be using. Until you install the update, your phone keeps the flaw.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're busy. Your phone's own update screen shows this.
### screen prompt
kind: prompt
time: 21:05
app: Software Update
title: Security update ready
The update can install tonight. Your phone will restart.
button: Later -> later
primary: Install tonight -> install
ask: What do you tap?
choice: Later. I'm busy -> later
choice: Install tonight -> install
### screen later
kind: result
mark: bad
title: Still waiting
Three months on, the update still hasn't gone in.
outcome: **Your phone still has the flaw.** The fix has been waiting all that time.
### screen install
kind: result
mark: good
title: Up to date
The update went in overnight, and the phone restarted.
outcome: **The flaw is fixed.** Turn on automatic updates, and the next one goes in without you having to remember, usually after a restart.
### rule
Turn on automatic updates on your phone and computer, and restart when an update asks.
### next
…so here's what to do →
