# Own, lend, give: a model for reference wrappers

**Status:** draft, 2 December 2026, corrected 3 December. Partly worked
out. What is not settled is listed under [Open points](#open-points).
**Used by:** [`docs/plan/reference-parity.md`](plan/reference-parity.md).
Its rules R1 to R10 are read off this model.
**Checked at:** beman.expected `860e981`, beman.optional `a3cfc75`, GCC 13.3
at C++23. The observations are under [Evidence](#evidence).

## Why a model

`optional<T&>` and `expected<T&, E>` were each specified as overload sets.
Comparing the overload sets
([#128](https://github.com/bemanproject/expected/issues/128)) finds where
they differ. It does not say which of the two is right. It has nothing to
say about the error side of `expected`, which `optional` does not have. A
model says what each overload is for, so a missing one is visibly missing,
and it gives the error side something to be checked against.

## The sum reading

A wrapper is a sum of alternatives. Each alternative is one of three kinds.

- *Owned*: an object type `X`. The wrapper holds an `X`.
- *Lent*: a reference type `X&`. The wrapper holds a pointer to an `X` that
  something else owns. The wrapper is a *handle* on that side.
- *Unit*: nothing to hold. `nullopt`, or the value side of
  `expected<void, E>`.

| Type | Reading |
| --- | --- |
| `optional<T>` | `T + 1` |
| `optional<T&>` | `T& + 1` |
| `expected<T, E>` | `T + E` |
| `expected<T&, E>` | `T& + E` |
| `expected<T, E&>` | `T + E&` |
| `expected<T&, E&>` | `T& + E&` |
| `expected<void, E>` | `1 + E` |
| `expected<void, E&>` | `1 + E&` |

`+` is notation. The standard has no sum type whose alternatives can be
rebindable references. `variant<T&>` would be it, and when it exists these
rules should be its rules, with `optional` and `expected` as instances.

Three things to take from the table.

- A wrapper is not an owner or a handle as a whole. `expected<T&, E>` is a
  handle on the value side and an owner on the error side. Every rule below
  is stated per alternative.
- `expected<void, E&>` is `1 + E&`, which is `optional<E&>` with the bias
  the other way round. So the error side has an `optional` precedent after
  all, and it can be compared directly.
- The alternatives of `expected<T&, E&>` are `T&` and `E&`. They are not
  `T&` and `unexpected<E&>`. `unexpected` is an injection. See
  [The bias and the injection](#the-bias-and-the-injection).

A lent alternative is stored as a pointer, `T* val` in `[expected.ref]`,
because it rebinds. `X&` is the type of the alternative in the model and
what the observers yield. It is not the type of a member.

`expected` is not an either. Three things about it are not a sum's: the
bias, the injection, and the exit by exception. They are in
[Where `expected` is not a sum](#where-expected-is-not-a-sum).

## Three operations

Between a source alternative and a target alternative of the same position
there are three operations.

- **Own.** The target ends with an `X` of its own, made from the source's
  `X` by copying. The source is not disturbed.
- **Give.** The target ends with the source's `X`, by moving. Only an owner
  can give, and only when it is on its way out, which is what being an
  rvalue says.
- **Lend.** The target refers to the source's `X`. Nothing is copied or
  moved. The `X` stays where it is and stays the owner's.

Which one happens is decided by the kind of the source alternative, the
value category of the source wrapper, and the kind of the target
alternative.

| Source alternative | Target owned, `X` | Target lent, `X&` |
| --- | --- | --- |
| owned, wrapper an lvalue | Own (copy) | Lend |
| owned, wrapper an rvalue | Give (move) | refused |
| lent, wrapper in any category | Own (copy, never move) | Lend (the loan is passed on) |

What the table says, a row or a column at a time.

- **Only an owner gives.** An rvalue handle gives nothing, because the `X`
  is not its to give. Converting a handle to an owner copies. This is the
  `boost::optional<T&>` pitfall stated as a rule, and D4280's "An rvalue
  `expected` must not let its referent be stolen".
- **An owner on its way out cannot lend.** It can only give. A loan from an
  rvalue owner would outlive the owner, so it is refused, and refused as a
  deleted overload so that a worse candidate cannot win.
- **The right to lend passes on.** In common English a borrower cannot
  lend. Here it can, because a loan is not exclusive and what is lent on
  is the owner's `X`, not anything of the handle's. The term of the loan
  is still the owner's. So the value category of a handle decides nothing,
  and `const` on a handle is shallow. A handle can pass on fewer rights
  (`const X&` from `X&`) and never more.
- **A handle never owns by accident.** The only way from a lent
  alternative to an owned one is a copy that the target type asks for.

The table is per alternative. A conversion between two `expected` types
applies it once on the value side and once on the error side, and the two
cells need not be the same operation.

## One mechanism: ask the accessor

Each alternative has a ref-qualified accessor, `*w` on the value side and
`w.error()` on the error side. Forward the source wrapper and ask.

| Alternative | `w` is `W&` | `const W&` | `W&&` | `const W&&` |
| --- | --- | --- | --- | --- |
| owned `X` | `X&` | `const X&` | `X&&` | `const X&&` |
| lent `X&` | `X&` | `X&` | `X&` | `X&` |

The whole table of operations is then two sentences and a caution.

- A target owned alternative is direct-non-list-initialized from what the
  accessor yields. An lvalue copies, an rvalue moves, and a lent source
  always yields an lvalue, so it always copies. A `const` rvalue owner
  yields `const X&&`, which copies: it is on its way out and still cannot
  give.
- A target lent alternative binds to what the accessor yields, and is
  refused when its source would be a temporary.

The caution is how the refusal is tested. It is not
`reference_constructs_from_temporary_v` on the type the accessor yields.
For an owner that is an rvalue the accessor yields `X&&`, an xvalue.
Binding `const X&` to an xvalue materializes nothing, so the trait is
`false` there and nothing would be refused. The type to test is the source
alternative's template argument `A`, qualified as the source wrapper is,
with an rvalue written as a prvalue.

| | `W&` | `const W&` | `W&&` | `const W&&` |
| --- | --- | --- | --- | --- |
| type tested | `A&` | `const A&` | `A` | `const A` |
| `A` owned, `X` | `X&` | `const X&` | `X` | `const X` |
| `A` lent, `X&` | `X&` | `X&` | `X&` | `X&` |

The target is refused when
`reference_constructs_from_temporary_v<Target, tested>` holds. An owned
source on its way out is tested as a prvalue, and a prvalue is a temporary.
A lent source collapses to `X&` in every column and never is one.

That is why the internal idiom is move the wrapper, then access:
`*std::move(rhs)`, `std::move(rhs).error()`. Access then move,
`std::move(*rhs)`, skips the accessor, which is the one place that knows
whether the alternative is owned.

This is how `optional<T&>` writes it. Its converting constructors take
`optional<U>` for any `U` and test `U&`, `const U&`, `U` and `const U`.
With `U = V&` all four are `V&`, so one overload set serves owners and
handles, and the handle's category and `const` drop out.

The test is on types, so it sees through an owned alternative that is
itself a handle. `optional<int&>` binds from an rvalue
`optional<reference_wrapper<int>>`. The blind spot is a type whose
conversion returns a reference into itself. The trait cannot see that.

## The lend, as a law

A reference to a sum gives a sum of references:

```txt
(A + B)&  ->  A& + B&
```

At any moment the sum holds one alternative, so a reference to the sum can
be turned into a reference to whichever it holds. For `optional` this is
`(T + 1)& -> T& + 1`, the construction of `optional<T&>` from an lvalue
`optional<T>`. It is the Lend column applied to every alternative at once.
Several things follow.

- **The full lend of an `expected<T, E>` is an `expected<T&, E&>`**, or
  `expected<const T&, const E&>` from a `const` one. This is the canonical
  map. Lending the error is not an extra symmetry.
- **`expected<T&, E>` from an lvalue `expected<U, G>` is half a lend.** It
  is the lend followed by an Own on the error side. It copies the error
  when the source holds one, so passing an owning `expected` to a
  parameter of type `expected<T&, E>` is not always a pointer copy, as it
  is for `optional<T&>`. For a move-only `E` it does not exist.
- **Passing a loan on is collapsing.** `(X&)&` is `X&`.
- **The term of the loan is on the alternative, not on the sum.** It ends
  when the lender changes alternative as well as when the lender dies. The
  types do not check either. `optional` has the same hazard with `reset`.
- **There is no way back.** `A& + B&` does not give an `(A + B)&`.

## Where `expected` is not a sum

### The bias and the injection

Left injection is implicit. An `expected<T, E>` is constructed from a `U`
with no tag, and `U` may be the same type as `E`, or convert to both. So
the right injection needs a tag. There are two: `unexpect`, for
construction in place, and `unexpected<G>`, a value that carries the tag
until it meets an `expected`.

`unexpected<G>` is the injection reified. It is not an alternative. In the
working draft it appears only as an argument, of constructors, of
assignment, and of `operator==`, and the stored member of `expected<T, E>`
is `E unex`. Nothing in the interface yields an `unexpected`.

Some history, since it explains the shape.

- The early papers did read `expected<T, E>` as a variant of
  `unexpected_type<E>` and `T` (P0323R0, appendices). The standard's
  exposition did not keep that.
- `make_unexpected` was removed in favour of deduction guides after Toronto
  2017 (P0323R3). The idiomatic injection became `unexpected(x)`, and the
  guide takes `E` by value, so it decays.
- `unexpected<E&>` came into D4280 to simplify the template expansion: an
  `expected` stores an `unexpected<E>`, and `unexpected<E&>` holds the
  pointer. It was not introduced to solve a problem in the domain.

For references this has three consequences.

- **The idiomatic spelling cannot lend.** `unexpected(x)` owns a copy of
  `x` before any `expected` sees it. It is then an rvalue owner, which can
  give and cannot lend. The example in D4280's "An error you do not own"
  is written that way and does not compile.
- **`unexpected<E&>` has a real job, and it is injection.** It is the only
  spelling that injects a lent error in a return statement without naming
  the whole `expected` type. `return {unexpect, x};` is refused because
  that constructor is explicit.
- **An injection forwards its payload.** It is subject to the same rule
  as a wrapper: bind `E&` to what `std::forward<Src>(u).error()` yields,
  refused by the same test on `G` qualified as the `unexpected` is. Today
  the rule for
  `unexpected<G>` is stricter than that. It requires `G` to be a
  reference, while the value side and the `unexpect` constructor both use
  the trait. `expected<int, int&>` accepts `(unexpect, std::ref(i))` and
  refuses `unexpected(std::ref(i))`.

The two jobs `unexpected<E&>` does can be separated. Storage is the
template-expansion convenience, and can be a private holder that is an `E`
for an object type and a pointer for a reference. Injection is the public
job, and the one D4280 has to justify.

### The exit by exception

`value()` on an `expected` that holds an error throws. An exception
carries owned objects only, and its handler can run after the lender's
frame is gone. So this exit is an Own: the error is copied into a
`bad_expected_access<remove_cvref_t<E>>`. That is what the code does.

`optional` gives no precedent. `bad_optional_access` carries nothing.

What follows for a lent error.

- The referent has to be copy constructible for `value()` to be usable.
  With an abstract or a move-only referent `value()` fails its *Mandates*.
  `has_value()` and `*e` still work.
- A referent that is a concrete polymorphic base is sliced.
  `expected<int, Base&>::value()` throws `bad_expected_access<Base>`.
- `bad_expected_access<E&>` is never thrown and cannot be constructed. The
  class template instantiates all the same. A handler written as
  `catch (bad_expected_access<E&>&)` matches nothing.
- Everything `bad_expected_access<E>` quietly asks of `E` falls on the
  referent type: a copy constructor (LWG 3843), construction from an
  rvalue, since its constructor takes `E` by value and moves, a destructor
  that is non-throwing by specification, and, if `[exception]`/2 is read
  literally, non-throwing copy operations (LWG 3688, open). A reference
  `E` otherwise asks nothing of the referent.

This exit is the residue of an older design. The first `expected` papers
let the error type decide how it became an exception: `exception_ptr` was
rethrown, and a traits class was an open point for the rest (N4015,
N4109). The standard kept one wrapper that carries a copy. A lent error is
where the cost of that is most visible.

`value_or` and `error_or` are Owns too. They return by value.

### Direction

A lend goes down the stack. Its use is passing an owner's contents to a
callee without copying. An error goes up: it is returned, carried through
the monadic operations, or thrown. An `expected<T, E&>` in a return type
is safe only when the error already lives somewhere longer-lived than the
function, which is the diagnostics-engine case in D4280. The monadic
operations carry the untouched alternative across by the same table: a
lent error stays lent, an rvalue owner gives, an lvalue owner is copied.

## The rules, from the model

| Rule in the plan | In the model |
| --- | --- |
| R1 It is a handle | a lent alternative is a pointer; copy, move, assignment and `swap` act on the pointer |
| R2 Access is shallow | the accessor of a lent alternative yields `X&` whatever the wrapper is |
| R3 No referent is a temporary | an owner on its way out can give and cannot lend |
| R4 A lent alternative may borrow | the Lend column, per alternative, from an owner lvalue or from a handle |
| R5 Copying out never moves out | only an owner gives |
| R6 What only stores a pointer cannot throw | Lend stores a pointer; Own and Give cost what `X` costs |
| R7 The rest is the owning template's | whatever is not in the table is the sum's |
| R8 The referent is a non-array object type | a stated departure from `optional<T&>` |
| R9 What leaves by exception is owned | the exit by exception is an Own |
| R10 An injection forwards its payload | `unexpected<G>` is an argument, read through its accessor |

## Open points

- **The three words.** Own, lend and give are used here as: Own makes a
  copy, Give moves from an owner that is an rvalue, Lend binds. Whether
  "Own" is the right word for the copy, and whether Give should also name
  the exit by exception, is not settled.
- **Lending from an lvalue `unexpected<G>`.** R10 allows it. Nobody keeps
  an `unexpected` as an lvalue, so it follows from the uniform rule and
  has little use. Plan: `injection-payload`.
- **Slicing on the exit by exception.** Accept and document, or change
  what a lent error throws. Plan: `thrown-error`.
- **The stored error.** `unexpected<E> unex`, or a private holder. Plan:
  `error-storage`.
- **Assignment.** The table is stated for construction. Assignment is
  conversion followed by copy or move assignment of the wrapper, which
  rebinds a lent alternative. Whether every assignment `expected` declares
  agrees with that reading has not been checked.
- **`variant`.** A sum with more than two alternatives adds injection by
  index and the valueless state. Neither is looked at here.
- **The term of a loan.** Stated, and checked by nothing. The Lean object
  model is where it could be said precisely. See the plan's
  [Lean check](plan/reference-parity.md#lean-check).

## Evidence

Each line was compiled or run at the commits in the header.

Precedent, `optional<T&>`:

- `optional<int&>` from `optional<int>&` and `optional<const int&>` from
  `const optional<int>&` are constructible. From `optional<int>&&` it is
  not.
- `optional<const int&>` from `optional<int&>&&` is constructible: a handle
  passes the loan on in any category.
- `optional<int&>` from `const optional<int&>&` is constructible: `const`
  on a handle is shallow.
- `optional<int&>` from `optional<reference_wrapper<int>>&&` is
  constructible: the test is the trait, on types.
- The `&&` and `const&&` constructors test
  `reference_constructs_from_temporary_v<T&, U>` and `<T&, const U>`
  (`optional.hpp` lines 1642, 1659, 1708, 1724).

The trait itself:

- `reference_constructs_from_temporary_v<const int&, int>` and
  `<const int&, const int>` are `true`.
- `<const int&, int&&>`, `<const int&, const int&&>` and
  `<const int&, int&>` are `false`.

The mechanism in miniature, an owner `W<T>` and a handle `W<T&>` with the
four lend constructors and their deleted twins:

- Written with the test on the template argument, every cell of the table
  comes out, and `W<const int&>` is not constructible from `W<int>&&` or
  from `const W<int>&&`.
- Written with the trait on the type the accessor yields, the other cells
  are unchanged and `W<const int&>` is constructible from both.

`expected` at `860e981`:

- Handle from handle works on both sides: `expected<const int&, int>` from
  `expected<int&, int>&&`, and `expected<int, const int&>` from
  `expected<int, int&>&&`.
- No lend from an owner lvalue on either side: `expected<int&, int>` from
  `expected<int, int>&`, `expected<int, const int&>` from
  `expected<int, int>&`, and `expected<void, int&>` from
  `expected<void, int>&` are all not constructible. The last is the case
  `optional<E&>` accepts.
- A mixed source is not accepted: `expected<const int&, const int&>` from
  `expected<int&, int>&`.
- `unexpected(x)` deduces `unexpected<int>` from an `int&`.
- For a function returning `expected<int, int&>`:
  `return unexpected<int&>(i);` compiles, `return {unexpect, i};` is
  refused as using an explicit constructor, and
  `return unexpected(std::ref(i));` selects a deleted constructor.
  `reference_constructs_from_temporary_v<int&, reference_wrapper<int>>` is
  `false`, and `expected<int, int&>(unexpect, std::ref(i))` and
  `expected<int&, int>(std::ref(i))` are accepted.
- The parser example of D4280's "An error you do not own",
  `return std::unexpected(d.report(s));` for an
  `expected<Node&, Diagnostic&>`, selects a deleted constructor.
- `expected<int, Base&>` holding a `Derived`: `error().name()` is
  `Derived`; `value()` throws `bad_expected_access<Base>` whose
  `error().name()` is `Base`.
- `value()` on `expected<int, Abs&>` with `Abs` abstract, and on
  `expected<int, unique_ptr<int>&>`, fails the static assertion on
  `is_copy_constructible_v`.
- `sizeof(bad_expected_access<int&>)` compiles.
  `bad_expected_access<int&> b{i};` does not.
- `transform` on `expected<int, int&>`, lvalue or rvalue, returns an
  `expected<long, int&>` whose error is the same object. Converting an
  rvalue `expected<int, string&>` to `expected<int, string>` leaves the
  referent intact. `transform` on an rvalue `expected<int, string>` moves
  the error out.

Working draft, `papers/expected-base.tex`: the exposition-only member of
`expected<T, E>` is `E unex`. D4280's wording has `unexpected<E> unex`.

## Revisions

- 2026-12-02. First draft.
- 2026-12-03. Corrected the refusal test in "One mechanism". The first
  draft applied `reference_constructs_from_temporary_v` to the type the
  accessor yields, which is `false` for an owner that is an rvalue and
  would have let the refused cell of the table compile and dangle. Found
  in review; see the plan's
  [Review findings](plan/reference-parity.md#review-findings).
