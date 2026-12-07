
## bubble
Here's how voice cloning works.

## story
### voice-clip
Your daughter posts a video. From it, a scammer uses AI to clone her voice, so it says whatever he types.
### late-call
Late at night, your phone rings. It's her name, and her voice.

## next
- Then what? →
- Your turn →

## practice-1
### set
It's 23:40. You answer, and it's Mia, crying.
### screen call
kind: call
time: 23:40
from: Mia
app: Mobile · 00:12
"Mum, I crashed the car and the police have me. I need 2,000 right now. Please don't tell Dad."
end: End -> back
clue: I need 2,000 right now = Money, and right now. The rush is used to stop you checking.
clue: Please don't tell Dad = Being told to keep it secret stops anyone helping you check.
ask: What do you do?
choice: Send the money -> sent
choice: Ask for the family's safe word -> word
### screen word
kind: call
time: 23:41
from: Mia
app: Mobile · 00:40
"What word? Mum, there's no time! Please, just send it!"
end: End -> back
clue: What word? = The real Mia knows your family's safe word.
clue: there's no time! = She's rushing you again, instead of answering.
ask: She can't say it. What now?
choice: Send it anyway -> sent
choice: Hang up and call Mia back -> back
### screen sent
kind: result
mark: bad
title: The money's gone
The money went to a scammer. Mia was asleep at a friend's house the whole time.
outcome: **That was a cloned voice.** Call your bank or the payment service now.
### screen back
kind: result
mark: good
title: Mia's fine
You call Mia's own number. She picks up, sleepy, at a friend's house. She never called you.
outcome: **It was a cloned voice.** Calling her back on her own number showed you the truth.
### rule
If a call in a family member's voice asks for money fast, hang up and call them back on their own number. A safe word, if your family has one, lets you check during the call itself.
### next
…so here's what to do →
