# Plan: reference-parity

**Branch:** `reference-parity`, from `specgen-0.58` at `0711692`
([#126](https://github.com/bemanproject/expected/pull/126)); rebase onto
`main` once #126 merges. The rvalue-access work in #126
(`std::move(unex).error()`, the "must not let its referent be stolen" section)
is half of what this plan writes down, so this plan builds on it rather than
racing it.
**Addresses:** [#128](https://github.com/bemanproject/expected/issues/128).
**Compared against:** beman.optional `a3cfc75`, the `optional<T&>` in
`include/beman/optional/optional.hpp`.
**Read first:** D4280 sections "Rebind on assignment", "Dangling constructors
are deleted", "An rvalue `expected` must not let its referent be stolen";
`docs/human-design-review-guide.md` Decisions 2–5;
`~/src/steve-downey/proposals/main/optional_ref_retro.org`, "Reification
Principles".

---

## Goal

Two things, the second the reason for the first.

1. Close the nine differences #128 found between `expected<T&, E>` and
   `optional<T&>`, and the conformance gap in `operator==` it turned up.
2. Write down the rules a rebindable reference wrapper follows, so that the
   next type (`variant<T&>`, `views::single`) is checked against a text, not
   against whichever of `optional` and `expected` was finished last.

`optional<T&>` is the first type in the standard with rebindable reference
value semantics and `expected<T&, E>` is the second. Two instances are
enough to see which properties are the pattern and which are accidents of
one type. Every difference #128 found is a place where one of the two
followed a rule the other did not know it had. Today those rules live in the
P2988 wording, in D4280's decision sections, in the review guide, and in the
retro talk outline. None of them says *why the overload set is the shape it
is*, so a missing overload set (group 1) or a missing `noexcept` (group 2) is
not visibly a violation of anything.

## Where things stand

The issue's repro, compiled with GCC 16 at C++26 against `0711692`: all
seven `expected` assertions marked `// fails` still fail. Every `optional`
assertion holds.

| Group | What | Kind |
| --- | --- | --- |
| 1 | `expected<T&, E>` does not borrow from an lvalue `expected<U, G>` | missing overload set |
| 2 | Rebinding assignment and converting construction are not `noexcept` | missing specification |
| 3 | `operator==` is unconstrained | conformance: the working draft already constrains it |

What the code has, relevant to each:

- **Group 1.** `expected<T&, E>` converts only from `expected<U&, G>`
  (`expected.hpp`, `[expected.ref.cons]`, four overloads: value-`E` and
  reference-`E`, copy and move). `optional<T&>` has eight converting
  constructors from `optional<U>`: one per value category of the source
  (`&`, `const&`, `&&`, `const&&`), each propagating that category to the
  contained `U` when it binds `T&`, each paired with a deleted twin when
  `reference_constructs_from_temporary_v` holds. It has **no** converting
  assignment. `o = src` converts and then copy-assigns, which is why its
  assignments come out `noexcept` for free.
- **Group 2.** `expected<T&, E>::operator=(U&&)` has no exception
  specification. The converting constructors from `expected<U&, G>` have
  none either, so assigning from a different reference `expected` (convert,
  then move-assign) is potentially-throwing. The reference-`E`
  `operator=(const unexpected<G>&)` / `(unexpected<G>&&)` in all three
  specializations that admit a reference `E` have none. Construction from a
  `U` and `emplace` already have the right `noexcept`.
- **Group 3.** The four specializations' `operator==` overloads carry only
  the `requires` clause on the declaration. The working draft
  (`papers/expected-base.tex`, `[expected.object.eq]`, `[expected.void.eq]`)
  makes "`*x == *y` / `*x == v` / `x.error() == e.error()` is well-formed and
  convertible to `bool`" a *Constraints* element. The docblocks already say
  so. `[expected.un.eq]` is *Mandates* and is right as it is.

Two things found on the way that this plan does not fix in place:

- beman.optional: `optional<T&>(optional<U>&&)` and `(const optional<U>&&)`
  are declared `noexcept(noexcept(std::is_nothrow_constructible_v<...>))`,
  which is always `noexcept(true)`. Harmless for a reference bind, but wrong
  as written. File upstream ([upstream](#upstream)).
- `unexpected<E&>` has no conversion from `unexpected<G&>`
  (`unexpected<const int&>` from `unexpected<int&>` hits the "no viable
  conversion" catch-all). The primary `unexpected<E>` has no converting
  constructor either, so this matches the draft's shape. Recorded, not
  changed.

---

## The rules

This is the draft of the written basis: stage [rules](#rules) turns it
into `docs/reference-semantics.md`, and D4280 cites it. A *reference
wrapper* is `W<T&>` for `W` in {`optional`, `expected`}, or the reference
error side of `expected<T, E&>`. An *owning wrapper* is the same template
with an object type. Each rule says what it is, where `optional<T&>` has it
(the precedent), and where `expected` has it.

**R1. It is a handle.** The state is a (possibly absent) pointer.
Copy, move, assignment and `swap` act on the pointer. Assignment rebinds and
never assigns through. *optional:* P2988. *expected:* D4280 "Rebind on
assignment". Holds.

**R2. Access is shallow in `const` and in value category.** What a handle
yields is `T&` whatever the cv-qualification and value category of the
handle: `const` on the handle is `T* const`, and an rvalue handle does not
make the referent an rvalue. *optional:* `operator*() const -> T&`, one
overload. *expected:* D4280 "Shallow `const`", "Monadic operations are
uniform". Holds.

**R3. No referent is a temporary.** Any binding whose source would be
a temporary is refused, decided on types with
`reference_constructs_from_temporary_v`. A prvalue and an xvalue source
deduce the same type, so both are refused. The refusal is a deleted
overload, not a missing one, so a worse candidate cannot win. *optional:*
every binding constructor has a deleted twin. *expected:* D4280 "Dangling
constructors are deleted". Holds for the overloads that exist.

**R4. A handle may borrow from an owning lvalue.** A reference wrapper
binds to the contents of an owning wrapper given as an lvalue. The value
category of the source wrapper is the value category of its contents for the
purpose of the binding, so an rvalue owning wrapper is refused by R3. One
overload per value category, each with a deleted twin. *optional:* the eight
`optional(optional<U>...)` constructors. *expected:* **missing**:
group 1. The error side is where `expected` has to decide something
`optional` never did ([borrow-error](#borrow-error)).

**R5. Copying out never moves out.** Converting a reference wrapper to an
owning one copies the referent, even from an rvalue handle. The rule that
guarantees it is move-the-wrapper-then-access, `*std::move(r)` /
`std::move(unex).error()`, and never access-then-move. *optional:* P2988 and
the follow-up issues. *expected:* D4280 "An rvalue `expected` must not let
its referent be stolen", #126. Holds after #126.

**R6. What only stores a pointer cannot throw.** Every operation whose
effect on the reference side is storing or copying a pointer is `noexcept`,
conditioned only on the bind (`is_nothrow_constructible_v<T&, U>`). Where
the same operation also constructs or assigns an owned `E` it is
conditionally `noexcept` on exactly those operations. *optional:* `noexcept`
on construction, copy assignment, `emplace`, `swap`; assignment from `U` is
noexcept because it is conversion plus copy assignment. *expected:* holds
for construction and `emplace`. **Missing** for the assignments and
converting constructors: group 2.

**R7. Everything not about reference-ness is the owning template's.**
Equality, the monadic signatures, `swap`'s constraints and the observers'
*Mandates* are the primary template's, with the reference rules applied, and
nothing added or dropped. *expected:* group 3 is a violation that is in the
primary template too. That is why it went unnoticed.

**R8. The referent is a non-array object type** (`expected` only). This is a
deliberate departure from `optional<T&>`, which admits arrays and functions
(LWG4304). D4280 "A referent is a non-array object type". This is the one place
the two are meant to differ, and the rules document has to say so, or the
next comparison will report it again.

Two more come out of R1–R7 and are worth stating, because a reader will ask:

- *Mirror symmetry.* The reference error side of `expected<T, E&>` follows
  the same rules as the reference value side of `expected<T&, E>`, with
  `unexpected<G>` in the place of `U`. That gives the error side something to
  be compared with even though `optional` has no error side.
- *Assignment is derived, not declared.* Where conversion plus copy/move
  assignment gives the right result (`optional`'s choice), a separate
  converting assignment is a second place to get R3 and R6 wrong. `expected`
  keeps `operator=(U&&)` and the `unexpected` assignments because the draft
  has them. It adds no assignment for R4 ([stage borrow](#borrow)).

---

## Decisions

### borrow-error

**Question.** When `expected<T&, E&>` or `expected<T, E&>` borrows from an
lvalue `expected<U, G>` whose `G` is an object type, or is constructed from
an lvalue `unexpected<G>`, does `E&` bind to the source's error?
**Status.** OPEN. Steve to decide.
**Options.**
- *(a) Borrow (R4 on both sides).* `E&` binds to `rhs.error()` /
  `e.error()` when the source is an lvalue. It is refused (deleted) when the
  source is an rvalue. This reverses review-guide Decision 4 for lvalues, and
  that decision's stated reason ("the (typically temporary) `unexpected`") is
  exactly the case R3 already refuses.
- *(b) Value side only.* R4 for `T&`. A reference `E` still requires a
  reference `G`, as today. `expected<int&, int&>` then borrows from an lvalue
  `expected<int, int&>` but not from an lvalue `expected<int, int>`, and the
  rules document has to say why the error side is stricter.
**Recommendation.** (a). The same principle should produce both sides, and
(b) needs an exception written into R4 whose only justification is the
temporary case R3 handles. The cost is a larger overload set in
`[expected.ref.cons]` and in the primary template's `E&` constructors, and a
review-guide edit.

### error-on-borrow

**Question.** When `expected<T&, E>` (object `E`) borrows from an lvalue
`expected<U, G>` that holds an error, what happens to the error?
**Status.** PROPOSED.
**Decision.** `E` is direct-non-list-initialized from
`std::forward<Src>(rhs).error()`: a copy from an lvalue source. This is what
#128 calls the obvious reading, and it is what the existing
`expected<U&, G>` conversion does.

### rvalue-owning-source

**Question.** `expected<const int&, E>` from `expected<int, G>&&` that holds
an *error*: the value side would dangle, but there is no value.
**Status.** PROPOSED.
**Decision.** Deleted, decided on types (R3). The state is a run-time
property and the overload set is not. This is the same as
`optional<const int&>` from `optional<int>&&`, which is deleted whether or
not it is engaged.

### noexcept-scope

**Question.** Which declarations get the `noexcept` R6 asks for?
**Status.** PROPOSED.
**Decision.** In the code: every reference-binding operation in the
reference specializations and the reference-`E` paths of the primary and
void templates. In the paper's wording: the same declarations, all of which
D4280 introduces. The value-`E` overloads that are the working draft's own
(`operator=(const unexpected<G>&)` with an object `E`, and so on) keep the
draft's declaration. Strengthening those is a separate question about
`std::expected`, not about references.

### eq-constraints

**Question.** Group 3: wording or code?
**Status.** PROPOSED.
**Decision.** Code only for the primary and void templates. The draft
already says it. `[expected.ref.eq]` has to say it too, since D4280 writes
that section. Copy the primary template's *Constraints* elements there.
Separate pull request, ahead of the rest: it is conformance, it does not
depend on any decision above, and it should not wait on one.

---

## Stages

Each stage is one commit or a short series, and leaves the tests passing.

### Stage 1: <a id="eq"></a>eq

Constrain every `operator==` in `expected<T, E>`, `expected<void, E>` and
`expected<T&, E>` as the draft does. Spell the constraint as a
`requires`-expression on the declaration. The docblocks keep their
*Constraints* text, which specgen already renders.

- Watch for recursive constraint satisfaction. `expected<expected<int,int>,
  int> == expected<expected<int,int>, int>`, and comparison with a type
  convertible to `expected`, both have to stay well-formed. libstdc++ 16's
  `<expected>` is the comparison point. Add those as tests before
  constraining.
- Tests: the #128 group 3 assertions, each specialization, both directions
  (`x == v` and `v == x`, the rewritten candidate), `!=`.
- Own pull request.

### Stage 2: <a id="rules"></a>rules

Write `docs/reference-semantics.md` from [The rules](#the-rules):
each rule with its statement, its reason, the `optional<T&>` precedent (by
draft section), the `expected` realization (by section and overload), and the
tests that pin it. Update review-guide Decision 4 to whatever
[borrow-error](#borrow-error) decides. This document is what the rest of
the stages are checked against, and it is where the [probe](#probe)
results are recorded.

### Stage 3: <a id="probe"></a>probe

Check in the property comparison #128 was produced with, as a compile-only
test (`expected_optional_parity.test.cpp`, static assertions, linked to
beman.optional only if it is already a test dependency; otherwise as a
standalone check under `tests/`). It grows with each stage: a property goes
in when the stage that makes it hold lands. Extend it to what #128 did not
compare:

- `and_then`, `or_else`, `transform_error` on `expected<T&, E>` against
  `optional<T&>::and_then` / `or_else` where there is a counterpart;
- `swap`: constraints and effects, not only `noexcept`;
- the error side of `expected<T, E&>` against the value side of
  `expected<T&, E>`, the mirror-symmetry check.

Each difference it finds either becomes a rule violation fixed here, or an
R8-style stated departure, or a new issue.

### Stage 4: <a id="noexcept"></a>noexcept

R6. `expected<T&, E>::operator=(U&&)`:
`noexcept(is_nothrow_constructible_v<T&, U>)`. Destroying a held `E` is
`noexcept` already. The converting constructors from `expected<U&, G>`:
the bind, conjoined with `is_nothrow_constructible_v<E, const G&>` (copy)
or `<E, G>` (move) on the object-`E` path, and the bind alone on the
reference-`E` path. Reference-`E` `operator=(unexpected<G>...)`: `noexcept`
in all three specializations. Tests: the #128 group 2 assertions, plus the
`unexpected<int&>` assignment it mentions, plus `false` where `E`'s copy
can throw.

### Stage 5: <a id="borrow"></a>borrow

R4, value side. Four converting constructors on `expected<T&, E>` from
`expected<U, G>&`, `const&`, `&&` and `const&&`, with `U` an object type.
Each binds `T&` to `*std::forward<Src>(rhs)` and initializes the error per
[error-on-borrow](#error-on-borrow). Each has a deleted twin under
`reference_constructs_from_temporary_v<T&, Uq>`, with `Uq` carrying the
source's category, and is `explicit` exactly when the bind or the error
conversion is not implicit. Constrain them away from `U` a reference (the
existing `expected<U&, G>` overloads) and from `expected<T&, E>` itself.

No converting assignment. `W<int&> = W<int>&` then works by conversion and
move assignment, and is `noexcept` by stage 4.

Then the error side, if [borrow-error](#borrow-error) is (a): the
reference-`E` paths of the same four constructors bind `E&` to
`std::forward<Src>(rhs).error()`. The primary template's `expected<T, E&>`
gets the matching constructors from `expected<U, G>` with an object `G`.
`const unexpected<G>&` and `unexpected<G>&` become borrowing constructors for
a reference `E`, with the rvalue forms staying deleted. That last one changes
two deleted-function tests per specialization from "always rejected" to
"rejected when an rvalue". Rename them so the name says which.

Tests, each for every specialization that admits the case: address identity
(the handle refers to the source's contents); the error copied or bound per
the decision; the source unchanged; a later assignment rebinds and does not
write through to the source; the rvalue-source deletions as xfail-compile
tests with the MSVC alternative in their `EXPECT` (#126's lesson); the 400-case
conversion matrix #126 ran, rerun with the new sources.

### Stage 6: <a id="wording"></a>wording

Docblocks for the new and changed declarations, then `make wording`,
`make wording-check`. Mark the same in `papers/expected-new.tex`.
`[expected.ref.cons]` gains the borrowing constructors, written as `optional`
writes its four. `[expected.ref.eq]` gains the *Constraints*. D4280 gets a
section, "A reference `expected` may borrow from an lvalue owning one", that
states R4 and cites the rules document. "Dangling constructors are deleted"
gets one sentence on why an rvalue owning source is refused whatever its
state. Log the decisions above in `docs/plan/specgen-catchup.md` only where
they touch generation. Otherwise they live here.

### Stage 7: <a id="upstream"></a>upstream

- File the beman.optional `noexcept(noexcept(...))` bug.
- If the probe found `optional` on the wrong side of a rule, file that too.
  The rules bind both types.
- Close #128 with a summary that points to the rules document.

## Order and pull requests

| PR | Stages | Waits on |
| --- | --- | --- |
| A | [eq](#eq) | nothing; can go now, on `main` |
| B | [rules](#rules), [probe](#probe), [noexcept](#noexcept) | #126 merged |
| C | [borrow](#borrow), [wording](#wording) | B; [borrow-error](#borrow-error) decided |

[upstream](#upstream) runs whenever the finding is in hand.

## Out of scope

- Admitting array and function referents (R8, D4280).
- A converting constructor for `unexpected<E&>` from `unexpected<G&>`.
- `noexcept` strengthening of the working draft's own value-`E` overloads.
- A standalone paper on the rules. The rules document is written so it can
  become one (with the retro talk's "Reification Principles" as the seed)
  when `variant<T&>` or `views::single` is next. Not before there is a third
  instance to check it against.
