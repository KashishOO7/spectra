
## bubble
Here's what a thief can do with a laptop that isn't encrypted.

## story
### car-laptop
Your laptop is stolen from your car. Its encryption was never turned on.
### drive-copy
The thief doesn't need your password. They take out the drive, where your files are kept, and copy it on another computer.

## next
- Then what? →
- Your turn →

## practice-1
### set
You've turned on encryption on your laptop. It shows a recovery key: a long code that opens the drive if you forget your password.
If you use a password manager, it's open on your phone.
### screen key
kind: page
time: 19:48
title: New item
field: Name = Laptop recovery key
field: Key = 482113-097245-310866-551940-206317-748502-119364-835027
primary: Save -> saved
ask: Where do you keep the key?
choice: Save it in a file on the laptop instead -> file
choice: In my password manager -> saved
choice: On paper, away from the laptop -> saved
### screen file
kind: result
mark: bad
title: Locked out
Months later you forget your password. The key is in a file on the locked laptop.
outcome: **The key is only on the laptop you can't open.** Keep it in your password manager, or on paper away from the computer.
### screen saved
kind: result
mark: good
title: Key saved
Forget your laptop's password one day, and this key opens the drive.
outcome: **The key can get you back in.** While the laptop is off, a thief still can't read the drive without your password.
### rule
Turn on encryption on your computer. Keep the recovery key it shows in your password manager, or on paper away from the computer.
### next
…so here's what to do →
