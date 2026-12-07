
## bubble
Here's when backup codes help.

## story
### lake
Your phone falls in a lake. The codes it made for your email go with it.
### paper
Your backup codes are on paper at home. You type one in, and you're back in your email.

## next
- And then? →
- Your turn →

## practice-1
### set
A message arrives on your new phone.
### screen msg
kind: message
time: 11:20
from: Email Security
We noticed a problem with your account. Reply with one of your backup codes to keep it open.
clue: a problem with your account = It doesn't say what the problem is. It's there to worry you into replying.
clue: one of your backup codes = Nobody who messages you ever needs a backup code.
clue: to keep it open = A threat to close your account, so you reply before you think.
ask: What do you do?
choice: Send one code back -> sent
choice: Ignore it and delete the message -> deleted
### screen sent
kind: result
mark: bad
title: Code sent
Someone just signed in to your email.
outcome: **They're in.** A backup code signs in without your phone. That's why they wanted one.
### screen deleted
kind: result
mark: good
title: Message deleted
Your codes are on paper at home, so you can still use one.
outcome: **You gave them nothing.** Nobody who messages you ever needs a backup code.
### rule
Type a backup code only into the account's own sign-in page. Never send one to anyone.
### next
…so here's what to do →
