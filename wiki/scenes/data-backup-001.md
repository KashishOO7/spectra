
## bubble
Here's what happens to a phone with no backup.

## story
### phone-smash
Your phone falls on a hard floor and stops working. Your photos and messages were only on it.
### backup-copy
With backup turned on, a copy is kept in your account online. A new phone can get your photos and messages back from that copy.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're looking through your phone's settings and find this.
### screen backup
kind: page
time: 12:30
title: Backup
Back up photos, messages and settings to your account.
Last backup: never
clue: Last backup: never = Nothing has been copied. If this phone is lost, what's only on it is lost too.
primary: Turn on backup -> on
ask: What do you do?
choice: Leave it. I'll do it another day -> off
choice: Turn it on now -> on
### screen off
kind: result
mark: bad
title: Photos gone
A month later, your phone is stolen. Its photos and messages go with it.
outcome: **Nothing had been copied.** Turn on backup on the new phone, so it doesn't happen twice.
### screen on
kind: result
mark: good
title: Backup on
Your phone now copies your photos and messages to your account.
outcome: **Lose this phone, and the copy is still there.** Check now and then that Last backup shows a recent date.
### rule
Turn on your phone's backup. If you can, make it end-to-end encrypted, so even the company that stores it can't open it.
### next
…so here's what to do →
