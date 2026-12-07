
## bubble
Here's what happens before a website opens.

## story
### dns-lookup-open
You open a clinic's website at a cafe. First, your phone looks up the site's address, which is the address the network uses to find it. That's called a DNS lookup. It often goes out unencrypted, so whoever runs the Wi-Fi, or your internet provider, can read it and keep a list of the sites you visit.
### dns-lookup-scrambled
Private DNS, also called encrypted DNS, encrypts the lookup. Whoever runs the Wi-Fi and your internet provider can't read it, but they can still see the addresses your phone then connects to, and often the site's name. The DNS provider you pick can read your lookups, so choose one you trust.

## next
- Then what? →
- Your turn →

## practice-1
### set
On an Android phone, you search Settings for Private DNS and find this.
### screen network
kind: page
time: 14:05
title: Network
Private DNS: Off
Choose a provider hostname to encrypt your DNS lookups.
field: Private DNS provider hostname = the DNS provider's hostname
clue: Private DNS: Off = Your DNS lookups go out unencrypted, so your internet provider can read the site names you look up.
button: Cancel -> off
primary: Save -> on
ask: What do you do?
choice: Leave it off, because pages open fine already -> off
choice: Type in a DNS provider you trust, and save -> on
### screen off
kind: result
mark: bad
title: Still off
Your phone keeps sending its DNS lookups unencrypted.
outcome: **Your internet provider, or whoever runs the network you are on, can still read which sites you look up.** Switch on private DNS with a provider you trust.
### screen on
kind: result
mark: good
title: Private DNS on
Your phone now sends its DNS lookups encrypted, to the DNS provider you entered.
outcome: **Your internet provider can no longer read your DNS lookups.** They can still see the addresses your phone connects to. Go back to the setting, check it shows the provider you typed in, then open a few sites to check they still load.
### rule
Switch on private DNS with a DNS provider you trust. It stops your internet provider reading your DNS lookups. It doesn't hide the addresses your phone then connects to.
### next
…so here's what to do →
