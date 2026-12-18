---
title: "The Why Is Upstream"
description: "What I took from Donella Meadows' Thinking in Systems is the perspective and awareness to ask why. The answer is usually a structure upstream, and a structure can be rebuilt."
pubDate: 2026-12-17
tags: ["Systems", "Books", "Strategy"]
draft: true
---

There is an old public-health parable about a river. You are standing on the bank when someone comes down the current, struggling, and you wade in and pull them out. Before you have caught your breath there is another, and then another, until everyone on the bank is in the water, pulling. It is honorable, exhausting work, and it never ends. Then one rescuer climbs out, turns around, and starts walking upstream to find out why people keep falling in.

Donella Meadows' [Thinking in Systems](/library/thinking-in-systems/) is a book about that walk. It comes with stocks, flows, feedback loops and a ranked list of leverage points, and the main thing I took from it sits underneath all of them: the perspective and awareness to ask why. Awareness is noticing that the same trouble keeps floating past. Perspective is being willing to leave the spot you are standing in to see where it comes from. That is the root of it; the rest of the book is what you find once you start walking.

## What the book is for, and what this post leaves out

Thinking in Systems, published in 2008 after Meadows' death, is her primer on how complex systems behave. A system, in her definition, is a set of elements, the connections between them, and a purpose, and her central claim is that a system mostly produces its own behavior. The river keeps delivering people for as long as whatever is upstream stays the way it is, no matter who is on the bank or how hard they work.

This is not a summary. It is the four ideas that stuck with me, the three mistakes they explain, and the two places I push back.

- **Feedback loops and delays.** Structure drives behavior, and the cause sits upstream of the effect in time as well as distance.
- **Seeking the wrong goal.** A system delivers what it measures.
- **Expand the boundary of caring.** Your stretch of the bank is part of one river.
- **Leverage points.** Goals and paradigms move a system far more than numbers do.

## Ask why it keeps happening, and the quick fix stops passing for a cure

A feedback loop is any arrangement where a result circles back to change the thing that produced it, and a delay usually sits between the two, long enough that nobody on the bank connects them. That gap is what makes the quick fix, the first of three mistakes I see people and organizations make, so convincing. Pulling someone out of the water works, visibly, every time, and it changes nothing about the next person.

I have a small river of my own. In Metis, the self-governing AI system I built to run my work, long-running sessions kept dying: a session would be revived, killed, revived, and killed again. Every revival was a rescue, and no session was at fault. Upstream sat the daemon whose job is to retire stale sessions. It was measuring a resumed session's age by its old transcript timestamp, so a session that had just come back looked ancient; the daemon killed it, it respawned, and the daemon killed it again. Reviving sessions was never going to end that, because the revival was one half of the loop. The fix was a single rule: floor each session's age by its real process uptime. The full account, with eight other classes of failure, is in [The Failures That Shaped It](/blog/the-failures-that-shaped-it/).

## Ask why the numbers look good, and the metric stops eating the purpose

Suppose the rescuers start keeping score: people pulled out per hour. The count climbs all season, the crew has never looked better, and the river has never been fuller. Meadows calls this trap seeking the wrong goal. A system is obedient; it produces what you ask it to produce, and what you ask for is whatever you measure. Her example is national security defined as military spending: define it that way and the system will reliably produce spending.

That is the second mistake, chasing the metric over the purpose. I charted one version of it in [Growth for Whom](/plotted/pieces/who-gets-the-growth/): output per person in the United States has grown for more than seventy years, through every recession, and its distribution has not kept pace. A system aimed at growth delivered growth. Who received it was a question the goal never asked.

## Ask why it is nobody's problem, and the silo stops winning alone

Now give each crew its own stretch of bank. A crew that keeps its water clear by letting people drift past has a clean stretch and a perfect record, and the crew below inherits everyone. Nobody failed by their own scorecard. That is the third mistake, the silo: each piece optimized, the whole degraded.

Meadows' advice is to expand the boundary of caring. It reads like a moral appeal, and her argument is more practical than that: in a connected system the moral rule and the practical rule turn out to be the same rule. No stretch of a river does well for long while the river is failing.

## Ask why the fix did not hold, and effort lands where it counts

Meadows ranked the places to intervene in a system. Numbers sit near the bottom: budgets, quotas, rates; on the river, more rescuers, faster boats and longer shifts. Near the top sit the goal of the system and the paradigm it grew out of. We reach for the numbers because they are visible from the bank; the goal is upstream, harder to see and harder to change, and it is where the behavior comes from.

The Metis fix followed that ranking at a small scale. Changing how often the daemon swept would have been a number, and the sessions would have died on a different schedule. What ended the loop was changing the rule for what counted as old.

## Where I push back, and what answers it

Two places. The first is that Meadows is hard to act on. The book persuades you that every river has an upstream and hands you no map of yours; people need practical ways to find the loop.

The second is agency. Structure explains behavior and excuses none of it. The people in the water are doing something that matters, and "the river did it" is blame with a better vocabulary. Character and choices still count.

Asking why answers both. It is the practical way in, because nobody needs the whole map to take one step; each why moves you a little upstream, and the next one comes into view from there. It will not tell you how far the walk is, and someone still has to stay in the water while you take it. And it is where agency lives, because a river never turns anyone around. It starts with a continuous-improvement mindset and with noticing patterns and causes; viewing the world that way is the first step to understanding systems, and it is a step a person chooses to take.

## A gift and a burden

The lens comes with me everywhere now: economics and policy, my work at Navore, Metis, my own life. It has a cost. Once you have walked upstream, the bank never looks the same; you lose the comfort of a simple villain, and the walk is slower than the rescue.

The gift is larger. A river has a source. Trouble with a why behind it comes from somewhere, and somewhere can be reached, which is a hopeful thing to know about a hard problem.

The next time the same trouble comes down the current, pull it out. Then, before you wade back in, turn around and ask why it keeps arriving. Look for the structure upstream, and leave the search for someone to blame on the bank. A person can only be sorry. A structure can be rebuilt.
