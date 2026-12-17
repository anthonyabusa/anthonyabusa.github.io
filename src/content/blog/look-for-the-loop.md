---
title: "Look for the Loop"
description: "Donella Meadows' Thinking in Systems taught me that when something keeps going wrong, the cause is usually a structure and not a person. A structure can be redesigned."
pubDate: 2026-12-17
tags: ["Systems", "Books", "Strategy"]
draft: true
---

When something goes wrong once, it may be a mistake. When the same thing goes wrong a third time, it is a design. Donella Meadows never put it in those words, but that is what her book [Thinking in Systems](/library/thinking-in-systems/) left in me, and it has shaped how I look at nearly everything since: economics and policy, the companies I work in, the systems I build, my own habits.

The cleanest example I have comes from Metis, the autonomous AI system I built to run how I work. Its long-running sessions kept dying. A session would be revived, killed, revived, and killed again. No session was at fault. The daemon whose job is to retire stale sessions was measuring a resumed session's age by its old transcript timestamp, so a session that had just come back looked ancient; the daemon killed it, it respawned, and the daemon killed it again. Restarting was never going to help, because restarting was one half of the loop. The fix was to floor each session's age by its real process uptime, and the war ended. I tell that story, with eight other classes of failure, in [The Failures That Shaped It](/blog/the-failures-that-shaped-it/).

## What the book is for, and what this post leaves out

Meadows spent her career modeling how complex systems behave, and Thinking in Systems, published in 2008 after her death, is her primer for everyone else. Her definition is short: a system is a set of elements, the connections between them, and a purpose. Her central claim is that a system mostly produces its own behavior. Swap the people and keep the structure, and you tend to get the same results with new names attached.

This is not a summary of the book. It is the four ideas that stuck with me, the common mistake each one explains, and the two places I push back.

- **Feedback loops and delays.** Structure drives behavior, and delays hide the cause from the effect.
- **Seeking the wrong goal.** A system delivers what it measures.
- **Expand the boundary of caring.** The piece you optimize sits inside a whole you depend on.
- **Leverage points.** Goals and paradigms move a system far more than numbers do.

## Loops and delays, so the quick fix stops coming back

A feedback loop is any arrangement where a result circles back to change the thing that produced it. A thermostat is the tidy kind: the room cools, the heat comes on, the room warms, the heat shuts off. Most loops in organizations are less polite, and a delay sits between the cause and the effect, long enough that nobody connects them.

Picture a team that misses a deadline and responds by adding a status meeting. The meeting eats hours that were already short; the next deadline slips; a second meeting is added. Everyone in that room is working hard and acting reasonably, and the structure they are standing in is producing the very problem they keep meeting about. This is the quick fix, the first of three mistakes I see people and organizations make: it treats the symptom, the loop regenerates the symptom, and the fix gets applied again with more conviction.

## The wrong goal, so the metric stops eating the purpose

Meadows names a trap called seeking the wrong goal. A system is obedient; it will produce what you ask it to produce, and what you ask for is whatever you measure. Her example is national security defined as military spending: define it that way and the system will reliably produce spending, which may or may not have anything to do with security.

The second mistake follows directly: chasing the metric over the purpose. The number was meant to be evidence of the thing you cared about, and somewhere along the way it became the thing. I charted one version of this in [Growth for Whom](/plotted/pieces/who-gets-the-growth/): output per person in the United States has grown for more than seventy years, through every recession, and its distribution has not kept pace. A system aimed at growth delivered growth. Who received it was a different question, and a goal that never asked it was never going to answer it. Kate Raworth's Doughnut Economics picks up that thread, and it gets its own piece here soon.

## A wider boundary, so the silo stops winning alone

Every system has a boundary, and where you draw it decides what counts as your problem. Picture a sales team that hits its quota by promising what operations cannot deliver. The sales dashboard is green, the operations dashboard is red for reasons operations did not create, and the customer receives the gap between the two. Nobody did anything wrong by their own scorecard. That is the third mistake, the silo: each piece optimized, the whole degraded.

Among her closing advice, Meadows asks the reader to expand the boundary of caring. It would be easy to read that as a moral appeal, and her argument is more practical than that: in a connected system the moral rule and the practical rule turn out to be the same rule, because no part does well for long inside a whole that is failing.

## Leverage points, so effort lands where it counts

Meadows ranked the places to intervene in a system, and the ranking is humbling. Numbers sit near the bottom: budgets, quotas, rates, the dials we spend most of our meetings arguing about. Near the top sit the goal of the system and the paradigm it grew out of. We reach for the numbers because they are visible and adjustable by Friday; the goal is harder to see and harder to change, and it is where the behavior actually comes from.

The Metis fix was small, and it still followed the pattern. I could have adjusted how often the daemon swept, and the sessions would have died on a different schedule. What ended the loop was changing the rule for what counted as old.

## Where I push back

Two places. The first is that Meadows is hard to act on. The book is better at teaching you to see than at telling you what to do on a Tuesday afternoon when the same thing has broken again, and people need practical ways to find the loop, not only the conviction that one exists.

The second is agency. Structure explains behavior; it does not excuse it. "The system made me do it" is blame with a better vocabulary, pointed at something that cannot answer back. People inside a bad structure still make choices, and character still counts.

My answer to both is the same, and it is less a method than a habit. It starts with a continuous-improvement mindset: the assumption that anything that keeps happening can be understood and made a little better. From there it is noticing patterns and causes; what came before the failure each time, what the fix set in motion, what would make it happen again. Viewing the world that way is the first step to understanding systems, and it is a step a person takes. That is where agency lives in a world of structures. Somebody has to decide to stop blamestorming and go look.

## A gift and a burden

I will not pretend the lens is free. It does not switch off, it takes away the comfort of a simple villain, and finding a root cause takes longer than finding someone to be upset with.

It is still the best trade I know. A problem pinned on a person ends with that person feeling bad and the structure untouched, waiting for the next person. A problem traced to a loop comes with a handle: a rule to rewrite, a measure to replace, a boundary to redraw. If the third failure is a design, then it can be designed differently, and that is the most hopeful thing I believe about hard problems.

The next time something goes wrong again, skip the search for who. Look for the loop, and then change it.
