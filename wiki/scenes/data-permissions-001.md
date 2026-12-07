
## bubble
Here's what happens when an app asks for more than it needs.

## story
### flashlight-ask
You install a flashlight app. It asks to see your location.
### app-uses
Tap While using the app, and the app can see where you are while you use it. A flashlight does not need your location.

## next
- Then what? →
- Your turn →

## practice-1
### set
You open the new flashlight app for the first time. Your phone shows this.
### screen ask
kind: prompt
time: 22:14
app: Permissions
title: Allow Flashlight to use your location?
clue: Allow Flashlight to use your location? = A flashlight only needs to make light; it does not need your location.
button: While using the app -> allow
button: Only this time -> allow
button: Don't allow -> deny
ask: What do you tap?
choice: Allow. It's only a flashlight -> allow
choice: Don't allow -> deny
### screen allow
kind: result
mark: bad
title: Location: on
The flashlight app can now see where you are while you use it.
outcome: **A flashlight never needed that.** You can turn the permission off in your phone's settings.
### screen deny
kind: result
mark: good
title: Light on
The flashlight works just the same.
outcome: **You said no, and nothing broke.** If a feature you use ever stops working, you can allow it then.
### rule
If you can't say why an app needs your location, camera, microphone, contacts or photos, don't allow it.
### next
…so here's what to do →
