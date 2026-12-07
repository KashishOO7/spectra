
## bubble
Here's what happens to your email address when a website leaks it.

## story
### alias-list-taken
You enter a prize draw with your main email address. The website is hacked, your address ends up on a list, and scam emails start arriving.
### alias-each-site
You give each website its own alias, and mail sent to an alias arrives in your main inbox. If scam emails start arriving at one alias, you can often tell which website leaked it.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're signing up for a prize draw on a website. It asks for your email address.
### screen signup
kind: page
time: 20:15
address: win-a-trip.example
title: Win a trip
Enter your email address to join the free prize draw.
field: Email address = Type your email address
clue: Enter your email address = The website receives whichever address you type. If it leaks that address, you may get scam emails at that address.
button: Enter the draw -> main
ask: What do you do?
choice: Type my main email address -> main
choice: Make an alias and type that -> alias
### screen main
kind: result
mark: bad
title: Main address given
You type your main email address and enter the draw.
outcome: **The website now has your main address.** If it leaks the address, you may get scam emails at that address. Use an alias on the next website you sign up to.
### screen alias
kind: result
mark: good
title: Alias given
You make an alias for this website and type it. Mail sent to it arrives in your main inbox, and the website is never given your main address.
outcome: **If scam emails start arriving at this alias, you can often tell which website leaked it.** You can turn off just that alias.
### rule
Give each new website its own alias. Keep your main address for your bank, government accounts and the people you write to.
### next
…so here's what to do →
