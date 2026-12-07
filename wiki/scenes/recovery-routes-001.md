
## bubble
Here's how a new phone number can lock you out.

## story
### routes-number-changed
You change your phone number and forget to tell your bank. The next code it sends goes to your old number, so you're locked out of your own bank.
### routes-check-three
To check, open your email's security settings. Look at the recovery email address, the recovery phone number and the backup codes.

## next
- Then what? →
- Your turn →

## practice-1
### set
You changed jobs and got a new phone number. You open the security settings of your email.
### screen settings
kind: page
time: 18:20
address: mail.example/security
title: Security settings
Recovery email: pat@oldoffice.example
Recovery phone: ends in 0142
clue: Recovery email: pat@oldoffice.example = An old work address. A reset message sent there arrives where you no longer read it.
clue: Recovery phone: ends in 0142 = If you've changed number, the account still has the old one.
primary: Change both -> changed
button: Leave them -> left
ask: What do you do?
choice: Leave them as they are -> left
choice: Change both to ones that reach me -> changed
### screen left
kind: result
mark: bad
title: Reset message lost
Months later you forget your password and ask for a reset. The message goes to the old address and the old number.
outcome: **Nothing reaches you, so you're locked out.** Change both in the security settings now, before you need them.
### screen changed
kind: result
mark: good
title: Both reach you
The recovery email address is one you read every week, and the recovery phone number is your current one.
outcome: **A reset message now arrives where you can read it.** Do the same for the other accounts that matter most to you.
### rule
Check that each important account has a recovery email address and phone number that still reach you. Keep the backup codes somewhere you can reach without your phone.
### next
…so here's what to do →
