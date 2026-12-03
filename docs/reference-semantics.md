# Reference semantics: the rules a rebindable reference wrapper follows

**Status:** first written 3 December 2026, as stage `rules` of
[`docs/plan/reference-parity.md`](plan/reference-parity.md). Two rules wait
on a decision and say so.
**What this is:** the text a type is checked against. The reasons are in
[`docs/own-lend-give.md`](own-lend-give.md), the model the rules are read
off. This document gives each rule's statement, its place in the model,
where `optional<T&>` has it, where `expected` has it, whether it holds
today, and the tests that pin it.
**Checked at:** the head of `reference-parity-noexcept`, GCC 13.3 at C++23. Each
"holds" and "missing" below is a check in
`tests/beman/expected/expected_reference_rules.test.cpp`, one test case per
rule, with what is missing in the cases tagged `[pending]`.
**Not checked:** the `optional` section names are those of P2988's wording,
`[optional.optional.ref]` and its subclauses. They were not read against the
working draft's source.

## Vocabulary

A wrapper is a sum of *alternatives*. An alternative is *owned*, an object
type `X` that the wrapper holds; or *lent*, a reference type `X&`, held as a
pointer to an `X` that something else owns; or *unit*. A wrapper is a
*handle* on a side whose alternative is lent and an *owner* on a side whose
alternative is owned. `expected<T&, E>` is both. Every rule is stated per
alternative.

The alternatives of `expected<T, E&>` are `T` and `E&`. `unexpected<G>` is
not an alternative. It is the argument of the injection on the error side
(R10). That reading is the plan's decision `alternatives`, proposed and not
yet confirmed.

Between a source alternative and a target alternative there are three
operations: *Own* copies, *Give* moves from an owner that is an rvalue,
*Lend* binds.

## Summary

| Rule | Holds in `expected` today |
| --- | --- |
| [R1](#r1-it-is-a-handle) It is a handle | yes |
| [R2](#r2-access-is-shallow-in-const-and-in-value-category) Access is shallow | yes |
| [R3](#r3-no-referent-is-a-temporary) No referent is a temporary | yes, for the overloads that exist |
| [R4](#r4-a-lent-alternative-may-borrow) A lent alternative may borrow | from a handle only |
| [R5](#r5-only-an-owner-gives) Only an owner gives | yes |
| [R6](#r6-what-only-stores-a-pointer-cannot-throw) What only stores a pointer cannot throw | yes, but for `unexpect` construction and assignment over a `const E&` |
| [R7](#r7-everything-not-about-reference-ness-is-the-owning-templates) The rest is the owning template's | yes |
| [R8](#r8-the-referent-is-a-non-array-object-type) The referent is a non-array object type | yes, a stated departure |
| [R9](#r9-what-leaves-by-exception-is-owned) What leaves by exception is owned | yes, unwritten until now |
| [R10](#r10-an-injection-forwards-its-payload) An injection forwards its payload | for a reference payload only |

## R1. It is a handle

**Statement.** The state of a lent alternative is a pointer, possibly
absent. Copy, move, assignment and `swap` act on the pointer. Assignment
rebinds and never assigns through.

**In the model.** A lent alternative is a pointer. This is a rule of sums.
A product of references, `tuple<T&...>`, assigns through, and is right to:
see the model's "Sums and products".

**`optional<T&>`.** `[optional.ref.assign]`, `[optional.ref.swap]`. P2988.

**`expected`.** `[expected.ref.assign]`, `[expected.ref.swap]`, and the
reference-`E` paths of `[expected.object.assign]` and
`[expected.void.assign]`. D4280 "Rebind on assignment".

**Today.** Holds on both sides and in all four specializations.
`expected<int&, int>` is trivially copyable.

**Tests.** `expected_ref.test.cpp`: "rebind does NOT assign through
reference", "copy assignment value-value rebinds", "swap value-value rebinds
pointers". `expected_ref_e.test.cpp`: "rebind does NOT assign through error
reference", "swap error-error rebinds pointers".
`expected_void_ref_e.test.cpp`: "rebind does NOT assign through error
reference".

## R2. Access is shallow in `const` and in value category

**Statement.** What a handle yields is `X&`, whatever the cv-qualification
and value category of the handle. `const` on the handle is `X* const`. An
rvalue handle does not make the referent an rvalue.

**In the model.** The accessor of a lent alternative yields `X&` in every
column of the accessor table.

**`optional<T&>`.** `[optional.ref.observe]`: `operator*() const`
returns `T&`, one overload.

**`expected`.** `[expected.ref.obs]` for `operator*`, `operator->` and
`value()`. The `error()` overloads of every specialization with a reference
`E`. D4280 "Shallow `const`".

**Today.** Holds. `*e` on a `const expected<int&, int>&` and on an rvalue
is `int&`. `error()` on a `const expected<int, int&>&` and on an rvalue,
and on an rvalue `expected<void, int&>`, is `int&`.

**Tests.** `expected_ref.test.cpp`: "const expected<T&, E> still returns
T* / T& (shallow const)", "rvalue value() returns T&".
`expected_ref_e.test.cpp`: "shallow const allows mutation of error
referent".

## R3. No referent is a temporary

**Statement.** An owner that is an rvalue can give and cannot lend. A
binding whose source would be a temporary is refused, decided on types with
`reference_constructs_from_temporary_v`. For a source wrapper the type
tested is the source alternative's template argument, qualified as the
wrapper is, with an rvalue written as a prvalue: `U&`, `const U&`, `U`,
`const U`. It is not the type the accessor yields, which for an owner that
is an rvalue is `U&&`, an xvalue the trait does not count as a temporary.
The refusal is a deleted overload, not a missing one, so that a worse
candidate cannot win.

**In the model.** The "refused" cell: source owned, wrapper an rvalue,
target lent.

**`optional<T&>`.** `[optional.ref.ctor]`: every binding constructor has a
deleted twin, and the `&&` and `const&&` forms test `<T&, U>` and
`<T&, const U>`.

**`expected`.** `[expected.ref.cons]`, and the `unexpect` constructors of
the reference-`E` specializations. D4280 "Dangling constructors are
deleted".

**Today.** Holds for the overloads that exist. `expected<const int&, int>`
is not constructible from an `int` rvalue and is from an lvalue.
`expected<int, const int&>` is not constructible from `(unexpect, int)`.
The test is on types, so a handle-like owned type passes:
`expected<int&, int>` from `reference_wrapper<int>`.

**It is a choice.** `string_view` and `function_ref` lend from a temporary
on purpose, because as a parameter type that loan is sound. R3 protects the
variable and the return value at the parameter's expense. See the model's
"Instances already in the library" and its open point "A loan to a
parameter".

**Tests.** `expected_ref_temporary_fail.test.cpp`,
`expected_ref_e_temporary_error_fail.test.cpp`,
`expected_ref_both_temporary_val_fail.test.cpp`,
`expected_ref_both_temporary_err_fail.test.cpp`,
`expected_void_ref_e_temporary_fail.test.cpp`.
`expected_review_corrections.test.cpp`: "dangling detection is type-based:
prvalue and xvalue are both rejected".

## R4. A lent alternative may borrow

**Statement.** A lent alternative binds to the matching alternative of a
source wrapper when that alternative is owned and the wrapper is an lvalue,
and when that alternative is itself lent, in any category. One rule states
both: bind to what the ref-qualified accessor yields from
`std::forward<Src>(rhs)`, unless R3 refuses it. One overload per value
category of the source, each with a deleted twin.

**In the model.** The Lend column. As a law, a reference to a sum gives a
sum of references: `(A + B)& -> A& + B&`.

**`optional<T&>`.** `[optional.ref.ctor]`: the constructors from
`optional<U>&`, `const optional<U>&`, `optional<U>&&` and
`const optional<U>&&`, for any `U`, a reference included.

**`expected`.** `[expected.ref.cons]` has the lent-source half only: the
conversions from `expected<U&, G>`.

**Today.** A handle lends on to a handle, on both sides and in every
category. An owner does not lend on either side.

| Target | Source | Today |
| --- | --- | --- |
| `expected<const int&, int>` | `expected<int&, int>`, all four categories | constructible |
| `expected<int, const int&>` | `expected<int, int&>&` and `&&` | constructible |
| `expected<void, const int&>` | `expected<void, int&>&&` | constructible |
| `expected<int&, int>` | `expected<int, int>&` | **missing** |
| `expected<const int&, int>` | `const expected<int, int>&` | **missing** |
| `expected<int, int&>` | `expected<int, int>&` | **missing** |
| `expected<void, int&>` | `expected<void, int>&` | **missing**; `optional<int&>` has it |
| `expected<int&, int&>` | `expected<int, int>&` | **missing** |
| `expected<const int&, const int&>` | `expected<int&, int>&` | **missing**: a handle and an owner |

**Waits on.** The plan's `borrow-error`: whether the error side lends from
an owner. The value side does not wait.

**Tests.** `expected_ref.test.cpp`: "construct from derived expected<U&,
G>", "move-construct from expected<U&, G>&&".
`expected_review_corrections.test.cpp`: "copying a reference expected from
a const rvalue of its own type rebinds". The missing rows have none.

## R5. Only an owner gives

**Statement.** Converting a handle to an owner copies the referent, even
from an rvalue handle. The idiom that guarantees it is move the wrapper,
then access: `*std::move(r)`, `std::move(r).error()`. Never access, then
move.

**In the model.** The row "lent, wrapper in any category": Own, never
Give.

**`optional<T&>`.** P2988 and its follow-up issues.

**`expected`.** Every conversion from a reference specialization to an
owning one, the rvalue observers, and the monadic operations. D4280 "An
rvalue `expected` must not let its referent be stolen". Review guide,
Decision 11.

**Today.** Holds.

**Tests.** `expected_review_corrections.test.cpp`: "converting from an
rvalue reference expected does not steal the referent", "rvalue error_or
does not steal a referenced error", "rvalue value() does not steal a
referenced error into the exception", "rvalue or_else and transform_error
pass a referenced error as an lvalue", and, for the other direction,
"converting from an rvalue value expected still moves".

## R6. What only stores a pointer cannot throw

**Statement.** Every operation whose effect on a lent alternative is
storing or copying a pointer is `noexcept`, conditioned only on the bind,
`is_nothrow_constructible_v<T&, U>`. Where the same operation also
constructs or assigns an owned alternative it is conditionally `noexcept`
on exactly those operations.

**In the model.** Lend stores a pointer. Own and Give cost what `X` costs.

**`optional<T&>`.** `noexcept` on construction, copy assignment,
`emplace` and `swap`. Assignment from a `U` is non-throwing because it is
conversion followed by copy assignment.

**`expected`.** `[expected.ref.cons]`, `[expected.ref.assign]`, and the
reference-`E` paths of the other three.

**Today.**

| Operation | Today |
| --- | --- |
| `expected<int&, int>` from `int&` | `noexcept` |
| `emplace` on `expected<int&, int>` | `noexcept` |
| copy assignment of `expected<int&, int>` | `noexcept` |
| `expected<int&, int> = int&` | `noexcept` |
| `expected<const int&, int>` from `expected<int&, int>`, copy and move | `noexcept` when the error's copy or move is |
| the same conversions on the error side, and in `expected<void, E&>` | `noexcept` when the owned side is |
| `expected<T, E&> = unexpected<E&>`, all three specializations | `noexcept` |
| `expected<int, int&>(unexpect, int&)` | **not** `noexcept` |
| copy and move assignment of `expected<T, const E&>` | **not** `noexcept` |
| `expected<const int&, const int&> = expected<int&, int&>&` | **not** `noexcept` |

Three rows are left, and none is in the plan's list.

The constructor from `unexpect` is the error side's counterpart of
construction from a value, which is `noexcept`. Its declaration is the one
the working draft has for an owned error, so the specification would show
in `[expected.object.cons]`.

Copy and move assignment ask whether `E` is nothrow assignable. A
reference to const is not assignable at all, so the answer is no, though
the assignment rebinds a pointer. `expected<T, E&>` with a non-const
referent passes the same test and is `noexcept`. The review of 2026-09-02
kept these specifications as they are and
`expected_review_corrections.test.cpp` holds them there. R6 says they
should be `noexcept`. That is a decision to reverse, not a slip to fix, and
it is not reversed here.

Assignment from a different handle is conversion followed by move
assignment, so it inherits the row above it.

**Tests.** `expected_reference_rules.test.cpp`, tags `[R6]` for what holds
and `[R6][pending]` for the three rows that do not.

## R7. Everything not about reference-ness is the owning template's

**Statement.** Equality, the monadic signatures, `swap`'s constraints and
the observers' *Mandates* are the primary template's, with the reference
rules applied and nothing added or dropped. The one observer this does not
cover is `value()`, whose *Mandates* fall on the referent type (R9).

**In the model.** Whatever is not in the table of operations is the sum's.

**`expected`.** `[expected.ref.eq]`, `[expected.ref.monadic]`,
`[expected.ref.swap]`.

**Today.** Holds. The equality operators are constrained as
`[expected.object.eq]` and `[expected.void.eq]` constrain them.

**Tests.** `expected_eq_constraints.test.cpp`.
`expected_ref_constraints.test.cpp`.

## R8. The referent is a non-array object type

**Statement.** `T` in `expected<T&, E>` and `E` in `expected<T, E&>` are
non-array object types. `expected` only.

**A stated departure.** `optional<T&>` admits arrays and functions
(LWG4304). `expected` does not. A comparison of the two types will find
this difference, and it is meant. D4280 "A referent is a non-array object
type".

**Today.** Holds.

**Tests.** `expected_ref_both_t_array_fail.test.cpp`,
`expected_ref_both_e_array_fail.test.cpp`,
`expected_ref_e_array_fail.test.cpp`,
`expected_ref_e_e_array_fail.test.cpp`,
`expected_ref_e_t_array_fail.test.cpp`.

## R9. What leaves by exception is owned

**Statement.** `value()` on a lent error throws a copy of the referent, in
a `bad_expected_access<remove_cvref_t<E>>`, never a handle. `expected`
only.

**In the model.** The exit by exception is an Own. An exception's handler
can run after the lender is gone.

**`optional<T&>`.** No precedent. `bad_optional_access` carries nothing.

**`expected`.** `value()` in every specialization with a reference `E`.
`[expected.bad]`.

**Today.** The code does this. What it costs:

- the referent has to be copy constructible for `value()` to be used;
- a referent that is a polymorphic base is sliced;
- `bad_expected_access<E&>` is never thrown.

**Waits on.** The plan's `thrown-error`: accept the slice and document it,
or change what a lent error throws.

**Tests.** `expected_ref_e.test.cpp`: "value() throws on error".
`expected_review_corrections.test.cpp`: "rvalue value() does not steal a
referenced error into the exception". The slice and the *Mandates* have
none.

## R10. An injection forwards its payload

**Statement.** `unexpected<G>` is the argument of the error side's
injection. A lent error binds to what `std::forward<Src>(u).error()`
yields, by R3 and R4 as for any other source. `expected` only.

**In the model.** "The bias and the injection".

**`optional<T&>`.** No precedent. Its only injection is implicit.

**`expected`.** The constructors and assignments from `unexpected<G>` in
the three specializations with a reference `E`.

**Today.** Holds for a reference `G`. For an owned `G` the rule in force is
stricter than R3: construction is refused whatever the category of the
`unexpected` and whatever `G` is.

| Source, for `expected<int, int&>` | Today | Under R3 and R4 |
| --- | --- | --- |
| `unexpected<int&>` | constructible | constructible |
| `unexpected<int>&` | refused | lends |
| `unexpected<int>&&` | refused | refused |
| `unexpected<reference_wrapper<int>>&&` | refused | accepted, as `(unexpect, std::ref(i))` is |

**Waits on.** The plan's `injection-payload`: keep the reference-only rule
as a stated departure, as R8 is, or use R3's test. Review guide Decision 4
describes the rule in force and is not changed until that is decided.

**Tests.** `expected_ref_e_construct_from_unexpected_fail.test.cpp`,
`expected_ref_both_construct_from_unexpected_fail.test.cpp`,
`expected_void_ref_e_construct_from_unexpected_fail.test.cpp`, and the
three `..._assign_unexpected_fail.test.cpp`.

## What is derived, and not a rule

- **Assignment from another wrapper is conversion, then copy or move
  assignment.** `optional<T&>` declares no converting assignment, and
  `expected` adds none for R4. A separate converting assignment is a second
  place to get R3 and R6 wrong.
- **The error side has a precedent.** `expected<void, E&>` is `1 + E&`,
  which is `optional<E&>` with the bias the other way round.
- **A handle's `==` compares referents and its assignment rebinds.** Two
  handles that compare equal need not refer to the same object.

## Checking another type against this

For a type with a lent alternative, in order:

1. Which alternatives are owned, lent and unit. Write the sum.
2. R1: does assignment rebind. If the type is a product, it should not,
   and this document does not apply to its assignment.
3. R2: what the accessor yields from each of the four categories.
4. R3 and R4 together: the table of source kind and category against
   target kind, one cell at a time, with the deleted twins.
5. R5: every conversion from a handle to an owner, from an rvalue.
6. R6: `noexcept` on every operation that only stores a pointer.
7. Whatever the type has that a sum does not: for `expected`, the bias, the
   injection and the exit by exception (R9, R10). For `variant`, injection
   by overload resolution and the valueless state.
8. Each difference from `optional<T&>` is a violation to fix, or a
   departure to state as R8 is stated.
