
## bubble
A small tag can show someone where you go. Your phone can warn you.

## story
### tracker-tag
A Bluetooth tracker is a small tag, such as an AirTag. Hidden in your bag or car, it shows its owner where you go.
### tracker-alert
Many phones can alert you when someone else's tracker keeps moving with you. The alert can take a while, and doesn't cover every tracker.

## next
- Then what? →
- Your turn →

## practice-1
### set
You're out shopping. Your phone shows this.
### screen lock
kind: lock
time: 18:40
app: Tracker alerts
from: Unknown tracker found
notify: It has been moving with you.
ask: What do you do?
choice: Turn off Bluetooth on my phone -> off
choice: Tap the alert to see where it's been -> map
### screen off
kind: result
mark: bad
title: Alerts off
Turning off Bluetooth doesn't stop the tracker. It does stop your phone from warning you.
outcome: **The tag works on its own.** Tap the alert instead, to see where it has been with you.
### screen map
kind: result
mark: good
title: Where it's been
A map shows where the tracker has moved with you. You can play a sound to find it.
outcome: **If you think someone you know put the tracker there, get help before you look for it or turn it off.** If you feel unsafe right now, go to a safe public place and contact the police.
### rule
If your phone alerts you about a tracker, tap the alert to see the map. Keep Bluetooth on, and get help before you turn the tracker off.
### next
…so here's what to do →
