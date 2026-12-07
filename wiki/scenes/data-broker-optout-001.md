
## bubble
Here's how to get a people-search page about you taken down.

## story
### broker-page
You search your name and your town. A people-search site shows your home address, your phone number and your relatives' names. Anyone can see that page, often for free.
### opt-out-link
On the site, you find its opt-out link. You paste the web address of the page about you into its form, and send it. It's usually free.

## next
- How do you get it removed? →
- Your turn →

## practice-1
### set
The page about you is on a people-search site called Nearfolk, at nearfolk.com.
You can't find its opt-out link, so you search "Nearfolk opt out" and tap the first result.
### screen lookalike
kind: page
time: 20:14
address: nearfolk-optout.help/remove
title: Remove your Nearfolk page
Paste the web address of the page about you.
field: Your page's web address = Tap to paste
clue: nearfolk-optout.help = This is not nearfolk.com. It's a different site with Nearfolk's name in its address.
primary: Send request -> sent
close: Close the page -> closed
ask: What do you do?
choice: I paste my page's address and send it -> sent
choice: I close it and look for the opt-out on nearfolk.com -> closed
### screen sent
kind: result
mark: bad
title: Request sent
The form you used was on nearfolk-optout.help, a different site. Nearfolk never got your request.
outcome: **Your page on nearfolk.com is still up.** Send your opt-out from nearfolk.com itself.
### screen closed
kind: result
mark: good
title: Sent to Nearfolk
On nearfolk.com, you find the opt-out link and send your request there.
outcome: **This time it went to Nearfolk itself.** Search your name again in a few weeks to check that your page is gone. A removed page can reappear, so check again now and then.
### rule
Send each opt-out on the people-search site itself, not on a look-alike.
### next
…so here's what to do →
