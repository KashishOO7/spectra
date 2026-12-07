
## bubble
Here's what a leak can do, and what a warning changes.

## story
### breach-lists
A website you joined years ago gets hacked. The email addresses and passwords stolen from it end up on lists, and other people use the lists to try the same logins on other sites.
### breach-warning
You get an email telling you your address is on a leak. You change that password before anyone tries it on your email.

## next
- Then what? →
- Your turn →

## practice-1
### set
You asked to be told when your email address shows up in a leak. You used one password on a site called Pinefield, on your email and on your phone bill account. An email arrives.
### screen alert
kind: message
time: 08:15
app: Your email
from: Leak warning
Your email address was found in a leak from Pinefield, a site you joined years ago.
The leak included email addresses and passwords.
clue: found in a leak from Pinefield = Your address is on a leak list, so the password you used on Pinefield may be on it too.
clue: email addresses and passwords = A leaked password gets tried on other sites, so every account that uses it needs a new one of its own.
ask: What do you do?
choice: Change the password on Pinefield only -> site-only
choice: Change it on Pinefield, then on your email and phone bill account -> all-changed
### screen site-only
kind: result
mark: bad
title: Two accounts still match
You change the password on Pinefield. Your email account and your phone bill account still use the old one.
outcome: **The leaked password still opens those two.** Give each of them a new password of its own, too.
### screen all-changed
kind: result
mark: good
title: Three new passwords
You change the password on Pinefield, then give your email account and your phone bill account a new password each.
outcome: **The leaked password no longer matches any of them.** Do the same each time a warning arrives.
### rule
Ask to be told when your email address shows up in a leak. When a warning arrives, change that password, then every other account that used it.
### next
…so here's what to do →
