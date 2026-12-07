
## bubble
Here's what happens to what you type into an AI chat app.

## story
### chat-paste
You paste your bank statement into an AI chat app, to ask about a charge. Your account number is on it.
### chat-kept
The company behind the app keeps a copy of what you send. Many also train their AI model on your chats, unless you switch training off.

## next
- Then what? →
- Your turn →

## practice-1
### set
You've pasted your bank statement into an AI chat app.
### screen chat
kind: page
time: 20:41
title: New chat
Why was I charged 89.00 here?
Statement. Account 4417 2290 8813. 12 Nov, card payment, 89.00.
clue: Account 4417 2290 8813 = Your account number. Send it, and the company behind the app keeps a copy.
primary: Send -> sent
ask: The question doesn't need your account number. What do you do?
choice: Send it as it is -> sent
choice: Delete the account number, then send -> safe
### screen sent
kind: result
mark: bad
title: Sent
Your account number is now in the company's copy of the chat.
outcome: **The company keeps that copy.** Deleting the chat later may not remove every copy.
### screen safe
kind: result
mark: good
title: Answered
The AI explains the charge. It never saw your account number.
outcome: **You still got your answer.** The company has your question, not your account number.
### rule
Before you paste anything into an AI chat app, take out passwords, card and bank numbers. Then find the switch about training in its settings, and turn it off.
### next
…so here's what to do →
