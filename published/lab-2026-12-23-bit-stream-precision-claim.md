---
kind: claim
question: q-021
section: lab
emphasis: discrete-continuous-seam
pin: false
title_drafts: A random bit stream carries a number at four times the length per bit | Stream computing pays 4x per bit of precision | Shared random numbers turn a stream multiplier into a minimum | A number in random bits: slow to sharpen, easy to break
---

**A number in random bits gains one bit per fourfold length**

In a simulation, a number between 0 and 1 carried as a random bit stream (each bit is 1 with that probability) and multiplied by a single AND gate had an error that fell as the stream length to the power −0.50 (fitted −0.498; 400 random pairs, 16 to 262,144 bits). Reaching the rounding error of an 8-bit number took about 102,000 stream bits, roughly 13,000 times the 8 bits needed to store it; that compares bit counts only, for uniform random inputs. If both streams reuse the same random numbers, the gate returns the smaller input and the error stays at 0.10 however long the stream. In simulation only; the first run's design flaw (too short a range) is on record. [Evidence](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e031-bit-streams-as-numbers/RESULTS.md).
