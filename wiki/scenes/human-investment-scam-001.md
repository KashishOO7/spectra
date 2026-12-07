
## bubble
Here's how a wrong-number text turns into an investment scam.

## story
### wrong-number
A text to the wrong number: "Hi Sam, still on for dinner?" You tell them they have the wrong number, they're friendly about it, and you keep chatting.
### fake-profits
Weeks later they show you an app where their money keeps growing. The numbers are made up.

## next
- Then what? →
- Your turn →

## practice-1
### set
You've been chatting with Lena for weeks. Tonight she sends a link.
### screen msg
kind: message
time: 21:14
from: Lena
My uncle showed me this trading app and I made 4,000 this month! Put in 200 and I'll show you how.
link: lumen-trade-pro.com -> app
clue: I made 4,000 this month! = Investment scams promise big, quick profits.
clue: Put in 200 = Someone you've only met online wants you to invest.
ask: What do you do?
choice: Put in 200 to try it -> app
choice: Show the chat to a friend first -> friend
### screen app
kind: page
address: lumen-trade-pro.com
title: Your balance: 1,840
Your 200 has grown. To take money out, pay a 15% tax first.
primary: Pay the tax and withdraw -> lost
clue: Your balance: 1,840 = A number on a website isn't money in your bank.
clue: pay a 15% tax first = Paying a fee to take your own money out is a sign of a scam.
ask: You try to take your money out. What now?
choice: Pay the tax to unlock it -> lost
choice: Stop and call your bank -> bank
### screen lost
kind: result
mark: bad
title: Still locked
Now there's a "release fee" to pay as well. The money never comes.
outcome: **It's gone.** The balance was never real, and every fee goes straight to the scammer.
### screen bank
kind: result
mark: good
title: Stopped
You tell your bank you paid a scammer, and you send nothing more.
outcome: **You stopped there.** The 200 is probably gone, but you haven't lost anything more. Paying the tax would only have lost more.
### screen friend
kind: result
mark: good
title: Nothing sent
Your friend searches the app's name with the word scam. People say it took their money.
outcome: **You sent nothing.** Someone you'd only met online asked you to invest. That was the scam.
### rule
If someone you've only met online talks about investing, don't send them anything, and show the chat to someone you trust.
### next
…so here's what to do →
