---
kind: notebook
question: q-021
section: lab
pin: false
emphasis: discrete-continuous-seam
title_drafts: Ashby's law, run through the post-digital paradigms | Digital computing shrank the world; the next paradigms widen the controller | Two ways to meet variety: simplify the world or enlarge the response | Computing over the world's variety needs a wider response
---

**Digital shrank the world to fit; other paradigms widen the response**

A recent essay argues that industrialization made the world computable by cutting its variety, and that AI and robotics could instead let us "compute over the world's existing variety". Put in terms of an old law from cybernetics, the choice is between shrinking what a controller must face and enlarging what it can do, and the different computing paradigms we track make that choice in different places. This note is our reading, an argument and not a measurement, and it rests on the essay's quoted passages: its host is not reachable from our sandbox, so we have not read the full text.

## The law, and the essay's use of it

W. Ross Ashby's law of requisite variety (1956) says a controller needs at least as many distinct responses as the disturbances it must counter. The essay, [Industrializing Variety](https://blyg.bricolage.io/t/1bapb1t91hbdq4e94zj6qkme4e), draws two routes from it: "Industrialization simplifies the environment. AI and robotics can expand the range of responses." Its examples of the first are interchangeable parts, shipping containers and standardised crop varieties.

The essay's four capabilities (observability, operability, verifiability and playability) are a useful test, and we use them below.

## How the paradigms sit

- **Digital logic** is the first route in its purest form. A bit is a deliberately thrown-away continuum: a voltage is read as 0 or 1 and everything between is discarded, which buys exactly the verifiability and composability the essay lists. The cost shows up at the edge, where the world has to be converted; we found [that the converter is where cost lives](https://www.kinocomputing.com/lab-2026-12-12-the-converter-is-the-monster-at-the-threshold).
- **Deep learning on digital hardware** takes the second route in software: one model with billions of parameters has a wide response range, on a machine that still computes on a grid. It buys breadth of response without changing the substrate, and is bounded by what can be written down as data.
- **Analog and physical computing** widen the response in the substrate: a device's continuous dynamics supply many states for free. Whether that helps depends on controlling it; [on noisy analog chips, revising beat committing](https://www.kinocomputing.com/lab-2026-12-07-diffusion-models-and-analog-noise), which fits the essay's point that playability (cheap trying and correcting) is what makes variety manageable.
- **Living systems** are the existing proof of the second route: cells and tissues act on the variety of their surroundings without first standardising it. What they pay is verifiability: a tissue's response is harder to certify than a gate's.

## What the essay's test suggests, and what we haven't tested

The essay's framing says the gain from widening the response depends on cheaply observing and trying; paradigms that make trial cheap (simulation, noisy-but-fast analog chips) should benefit most. That is a prediction we have not tested. What would count against it: a case where a physical device with more states made control harder per joule than a digital controller with fewer, with observation held equal. We know of no such measurement yet.
