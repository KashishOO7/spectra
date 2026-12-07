
## bubble
Here's what happens when you pay a website that isn't real.

## story
### fakesite-half-price
An advert shows trainers at half price. The website it leads to looks just like a real one, with photos and a checkout.
### fakesite-nothing-comes
You pay, and nothing ever comes. The scammer now has your card details.

## next
- Then what? →
- Your turn →

## practice-1
### set
You tap an advert for trainers, and a checkout page opens.
### screen checkout
kind: page
time: 18:20
address: sole-deals.example
title: Checkout
Trainers, half the price of every other website
Pay by bank transfer only
clue: half the price of every other website = A price far below other sellers is one sign of a fake website.
clue: bank transfer only = Money sent by bank transfer is very hard to get back.
primary: Pay now -> paid
close: Close -> found
ask: What do you do?
choice: Pay on this website -> paid
choice: Find the website myself first -> found
### screen paid
kind: result
mark: bad
title: Money sent
You pay by bank transfer, the only way the website lets you pay. Nothing arrives.
outcome: **Money sent by bank transfer is very hard to get back.** Before you pay a website you haven't used, find it yourself and search its name with the word scam.
### screen found
kind: result
mark: good
title: Checked first
You close the page, then search for the website's name with the word scam and read what people say.
outcome: **Finding nothing doesn't prove a website is real.** Read what people say on websites you trust, and pay by credit card if you have one.
### rule
Before you pay a website you haven't used, find it yourself instead of using the link, and search its name with the word scam. Pay by credit card if you have one.
### next
…so here's what to do →
