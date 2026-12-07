
## bubble
Here's what hotel Wi-Fi can see.

## story
### hotel-wifi-sees
You read a health website on hotel Wi-Fi. The page is encrypted, but the people running the hotel Wi-Fi can still see which site you visited.
### vpn-sees-instead
With a VPN on, the hotel Wi-Fi can't see which sites you visit any more. The VPN company can see them instead.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're at an airport and want a VPN for the Wi-Fi. You find this one.
### screen app
kind: page
time: 07:55
title: Free VPN
Free forever.
We keep no records of what you do.
clue: Free forever = Running a VPN costs money. Some free ones pay for it by selling what they learn about your browsing.
clue: We keep no records = A company saying it keeps no records is not the same as anyone having checked.
primary: Install -> installed
ask: What do you do?
choice: Install it. It's free -> installed
choice: Look for a published audit first -> check
### screen installed
kind: result
mark: bad
title: Installed
The app is on your phone. You don't know if anyone outside the company has checked what it keeps.
outcome: **While the VPN is switched on, the VPN company can see which sites you visit.** Some free ones sell what they learn about your browsing. Pick one that someone independent has checked.
### screen check
kind: result
mark: good
title: Checking first
You look for a report from someone independent who has checked what the company keeps.
outcome: **Which company you pick is the most important part.** Choose one with a published audit, then turn it on whenever you use Wi-Fi you do not control.
### rule
Turn on a VPN on Wi-Fi you do not control, like a cafe, hotel or airport. Pick a company with a published audit, because it can see which sites you visit.
### next
…so here's what to do →
