
## bubble
Here's how it usually goes.

## story
### leak
A website you joined years ago gets hacked. Your password leaks.
### tries
A hacker tries that password on lots of other sites, like your email, your bank and your shopping.
### blocked
With two-factor on, the password isn't enough. The site also asks for a second proof.

## next
- Then what? →
- And then? →
- Your turn →

## practice-1
### set
The hacker tries your email. Your phone lights up.
You're on the sofa. You haven't signed in to anything.
### screen ask
kind: prompt
time: 10:08
app: Your email
title: Are you trying to sign in?
Someone is signing in to your email on a new device.
clue: on a new device = You haven't signed in anywhere, so someone else is using your password.
button: No, it's not me -> no
primary: Yes -> yes
### screen yes
kind: result
mark: bad
title: Signed in
A new device is now signed in to your email.
outcome: **They're in.** Anyone who has your password can make that sign-in question appear. Tapping Yes lets them through.
### screen no
kind: result
mark: good
title: Sign-in blocked
Nobody got in.
outcome: **They're out.** Your password alone wasn't enough.
### rule
Only tap Yes if you're signing in right now. If you get the sign-in question when you are not signing in, tap No and change that account's password.
### next
One more trick →

## practice-2
### set
A message arrives on your phone.
### screen msg
kind: message
time: 10:14
from: Email Support
Your email will be closed today. Sign in now to keep it:
link: Keep my email -> fake
clue: Email Support = Anyone can call themselves Email Support. Check in your email app itself.
clue: will be closed today = A deadline, so you act before you check.
### screen fake
kind: page
address: account-mail-check.help/sign-in
title: Sign in
field: Password = ••••••••
field: Code = ______
from: Messages
notify: Your sign-in code: 482 913
ask: The code just arrived. What do you do?
primary: Sign in -> typed
close: Close the page -> closed
clue: account-mail-check.help = This isn't your email's own web address.
clue: Your sign-in code = Your real email service sent this code, because someone just used your password there.
choice: Type the code in -> typed
choice: Close the page -> closed
### screen typed
kind: result
mark: bad
title: Code sent
Someone else just used it.
outcome: **They're in.** Whoever runs that page types your password and code into the real site, right then.
### screen closed
kind: result
mark: good
title: Page closed
Nothing was typed.
outcome: **You sent no code.** They have your password, but not the code that arrived on your phone.
### rule
Never sign in from a link in a message. Open the app yourself, or type the address.
### next
…so here's what to do →
