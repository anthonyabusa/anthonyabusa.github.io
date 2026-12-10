---
title: "Write Down the Why"
description: "A decision recorded without its reason turns into either superstition or a fence someone tears down. The reason is the part that lets the next person decide well."
pubDate: 2026-12-10
tags: ["Strategy", "Operations", "Building"]
draft: true
---

Every organization runs on decisions made by people who are no longer in the room. Some of them left the company; some just moved on to other problems and forgot. What remains is the decision itself: a checklist step, a policy, a setting nobody touches, a rule of thumb new hires absorb in their first week. The decision survives. The reason almost never does, and a decision without its reason is a slow liability that looks, for years, like an asset.

### Two ways to inherit a rule

Picture your first month in a new role. There is a step in the monthly close that everyone performs and nobody can explain: a report pulled, reconciled by hand, filed, and never read. You ask about it. The answers range from "we've always done it" to a shrug.

You now have two options, and both are bad. You can keep doing it, which costs a few hours a month forever and teaches you that the process is something you obey rather than understand. Or you can stop doing it, which is efficient and satisfying right up until the quarter the auditors ask for the report that, it turns out, existed for a reason nobody wrote down.

G. K. Chesterton described this dilemma in 1929 with a fence across a road. One kind of reformer sees the fence, cannot see its use, and wants it cleared away. The wiser reformer answers that if you cannot see the use of it, you certainly may not clear it away: go and find out why it was put there, and then you may be allowed to remove it (Chesterton, 1929). The point is not that fences are sacred. The point is that the burden is on understanding before action.

Michael Nygard, writing about software architecture, landed on the same dilemma from the opposite side. A newcomer facing a past decision they do not understand, he wrote, has only two choices: blindly accept it or blindly change it. Accept too many decisions blindly and the team "becomes afraid to change anything and the project collapses under its own weight"; change them blindly and you may damage something valuable without realizing it (Nygard, 2011).

Chesterton put the burden on the reformer. Nygard put it where it belongs: on the person who built the fence. The cheapest moment to explain a fence is the moment you build it.

### Why the reason disappears

Reasons go missing for a mundane reason: at the moment of the decision, the why is so obvious that writing it down feels like a waste of time. You just watched the failure happen. Everyone in the meeting knows what the rule is for. Documenting it feels like explaining a joke.

Economists have a name for that feeling. In experiments by Camerer, Loewenstein and Weber, people who held better information could not stop using it when predicting what less-informed people would think, even when getting the prediction right paid them money (Camerer, Loewenstein and Weber, 1989). They called it the curse of knowledge. Applied to decisions, it means the person best positioned to explain a rule is the one least able to see that it needs explaining.

So the reason lives in heads, then in a few heads, then in folklore, then nowhere. What is left looks like superstition to the next person, and superstition is easy to delete.

### What a durable decision carries

A decision that can survive its author needs three things written next to it:

- **The decision.** What we do, stated plainly enough to act on.
- **The reason.** The problem it solves and the forces that shaped it, including the options rejected and why.
- **The exit condition.** What would have to be true for this to stop being the right call.

The first two are standard; Nygard's architecture decision records capture context, decision and consequences in a page or two. The third is the one people skip, and I think it is the most valuable. A reason tells the next person why the fence is there. An exit condition tells them when they are allowed to take it down, which turns an inherited rule from a thing to obey into a thing to evaluate. "We reconcile this report by hand because the two systems disagree on rounding; once they share a ledger, drop this step" is a rule that expires gracefully instead of haunting the close for a decade.

### Put it where the next person will trip over it

The other half of the habit is placement. A reason filed in a separate document nobody opens is barely better than no reason at all. The why belongs beside the thing it explains: in the checklist step itself, in the comment above the setting, in the commit message that introduced the change, in the first line of the policy.

I learned this most concretely building an AI system that runs much of its own work. Every safeguard in it began as a failure, and the habit that turned those failures into infrastructure was the same each time: find the root cause, fix it, and write down why, next to the fix, so the reasoning survives the context that produced it. A system that runs unattended forgets faster than any team, because the "people in the room" are processes that restart. The lesson transferred straight back to human organizations, which forget for the same reason, just more slowly.

[assumption - confirm: add one concrete example from the process-improvement or corporate-strategy years of a rule whose reason had been lost, if one exists and is shareable.]

### The honest limit

Writing down every reason for every decision would bury the useful ones, and nobody would read any of them. The habit has to be selective to survive. A reasonable filter: write the why when a decision is surprising (a newcomer would question it), expensive to reverse, or likely to outlive your attention on it. Routine choices that anyone would make the same way can go unexplained; the strange fence across the road cannot.

It also takes discipline at exactly the moment discipline is scarcest. The decision usually gets made in the aftermath of a problem, when everyone wants to move on. That is precisely when the reason is sharpest and cheapest to capture, and the one sentence written then is worth more than an afternoon of archaeology later.

### What to do with this

Next time you make a decision someone else will inherit, write three sentences next to it: what we decided, why, and what would change our minds. Next time you inherit a rule nobody can explain, go find out why before you keep it or kill it, and then write down what you learned so the next person does not have to.

An organization is only as smart as the reasons it can still read. The decisions are the fences; the why is the map that tells the next person which ones are still holding something back.

### References

Camerer, C., Loewenstein, G. and Weber, M. (1989). "The curse of knowledge in economic settings: An experimental analysis." *Journal of Political Economy*, 97(5), 1232-1254. doi: 10.1086/261651

Chesterton, G. K. (1929). *The Thing*. London: Sheed and Ward. (The fence passage appears in the essay "The Drift from Domesticity.")

Nygard, M. (2011). "Documenting Architecture Decisions." Cognitect blog. https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
