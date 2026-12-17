---
kind: notebook
question: q-007
section: lab
emphasis: discrete-continuous-seam
pin: false
title_drafts: Chopping a problem into pieces moves the cost to the seams | The cost of discreteness sits at the seams between parts | Splitting computation into parts costs most at the seams
---

**Discrete designs pay their cost at the boundaries**

Cut a computer into parts and each part can work quickly, but every message between parts has to cross a seam, and the seam has a price. A [2025 dialogue on this site](https://github.com/msmsim/kinocomputing-lab/blob/main/sources/archive-2025/essays/the-discrete-option.md) argues that this price marks where computing with separate, countable pieces (discrete) meets computing with smooth, unbroken quantities (continuous). It is a claim from a conversation, not a measurement, and nobody has yet run the test that would settle it.

## Why the seam costs

Most computers today are discrete in this sense. A processor sits apart from its memory, and the two exchange data over a narrow channel that engineers call the von Neumann bottleneck. Work inside one unit is cheap. Work between units means packaging a message, sending it and unpacking it at the other end. The dialogue puts it this way: "that computation/communication cost differential is stark bc entities have clear boundaries."

## The soap film

The dialogue's most useful example is a soap bubble, which settles into the shape with the least surface area. No processor does the work. The molecules of the film pull on their neighbours until the shape relaxes. The dialogue argues that in such a material computing and communicating become one process, which "collapse into the same physical process." The cost does not vanish, though. In the dialogue's words, "local perturbations are cheap, global reconfigurations are expensive." Nudging one spot settles quickly, but reshaping the whole film means the change must spread across it, at a speed the dialogue ties to the speed of sound in the film.

Our inference: the film has a seam too, but it is not a wall. The cost lies in how fast one part can influence another.

## Simulating smoothness on chips

Most smooth physical processes we compute are chopped up first. The standard approach, the finite element method, divides a continuous object into a mesh of small pieces, solves each piece and stitches neighbours together. The dialogue draws the consequence: "we're often simulating continuity on discrete architectures, which reintroduces that cost differential in weird ways."

Our inference: the stitching is where the seam returns. The cost follows from cutting a smooth problem into pieces. Finer meshes have more edges per unit of volume, so the share of work spent at edges should grow as pieces shrink. The dialogue does not measure this for any real simulation.

## Where the dialogue goes further

The conversation suggests the cost compounds with each added layer, from field to particle to atom to cell to organism, so that "intracellular communication is cheaper than intercellular, which is cheaper than inter-organ, etc." That picture of biology is plausible and testable in principle, but the exchange offers no measurements of how cost scales across those layers.

The dialogue also leans on a physics floor, the claim that "landauer's principle means computation always costs energy", to argue the differential never reaches zero. This note does not rely on that step. The AI side of the dialogue rates the cost argument as "probably sound". That is an opinion to weigh, not a result.

## What would test it

The dialogue says its framework "makes predictions", but it does not state them precisely. Here is a modest test in computing terms; it is our suggestion, not the dialogue's. Simulate one smooth process, such as heat spreading through a metal plate, across a set of linked computers, splitting the plate into more and more pieces. Record the share of run time spent computing inside pieces and the share spent passing values across their edges.

If the seam argument holds, the edge share should rise as pieces shrink, and it should follow the speed of the links between machines more than the speed of the processors. That would show the seam cost in one simulation. It would not test the claim that cost compounds across living layers, which needs data from living systems rather than chips.

## What it does not establish

The argument does not show that discreteness is optional. Its narrow claim is this: splitting a problem into pieces buys simplicity inside each piece and adds a cost at every seam, and a smooth physical system pays in a different currency, the speed at which its parts influence one another. Whether that is more than an analogy is a question for measurements.
