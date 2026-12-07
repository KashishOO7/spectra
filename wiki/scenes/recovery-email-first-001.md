
## bubble
Here's what happens when someone gets into your email.

## story
### mailfirst-resets-arrive
When you tap "forgot password" on most accounts, the reset link goes to your email. A hacker who gets into that email can tap "forgot password" on your shopping and social media accounts. The reset links arrive in the inbox the hacker is already reading.
### mailfirst-two-locks
So protect that email first. Give it a password you use nowhere else, and turn on two-factor authentication, so it asks for a second proof, such as a code or a security key, after the password.

## next
- Then what? →
- Your turn →

## practice-1
### set
You forgot the password of your shopping account and tapped "forgot password". The page shows this.
### screen reset
kind: page
time: 18:20
title: Reset password
address: orders.example/forgot
We sent a reset link to jo.park@mailbox.example.
We also send your sign-in codes to this address.
clue: We sent a reset link to jo.park@mailbox.example. = Your reset link arrives in this inbox. Whoever gets into it can reset this account.
clue: We also send your sign-in codes to this address. = Many accounts send their sign-in codes to the email address too, so that inbox holds your codes as well.
primary: Back to sign in -> left
button: Open my email settings -> protected
ask: What do you do?
choice: Reset this password and leave the email as it is -> left
choice: Protect that email address first -> protected
### screen left
kind: result
mark: bad
title: Email left as it is
You reset the shopping password and leave the email address as it was.
outcome: **The reset links for your accounts still arrive in that inbox.** Anyone who gets into it can use them, so protect it first.
### screen protected
kind: result
mark: good
title: Email protected
You give that email address a password you use nowhere else, and turn on two-factor authentication.
outcome: **It now asks for a second proof, such as a code or a security key.** Save its backup codes somewhere that isn't your phone.
### rule
Protect the email your password resets go to first: give it a password you use nowhere else, and turn on two-factor authentication.
### next
…so here's what to do →
