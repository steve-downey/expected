# Reference semantics in value-semantic wrappers

Principles for supporting `T&` in `optional`, `expected`, and, eventually,
`variant`.

A `T&` template argument asks for reference semantics. It does not ask the
type to contain a `T&`. The wrapper stores a `T*`, and its member functions
present that pointer as a reference: construction binds, `operator*`
dereferences, assignment rebinds. The constraints and mandates exist so that
the pointer is never left dangling by anything the wrapper itself did.

The models are `optional<T&>` in
[beman.optional](https://github.com/bemanproject/optional)
(`include/beman/optional/optional.hpp`, standardized by P2988) and, in this
repository, `expected<T&, E>` in
[`expected.hpp`](../include/beman/expected/expected.hpp) and `unexpected<E&>`
in [`unexpected.hpp`](../include/beman/expected/unexpected.hpp).

The principles, each expanded in its own section:

- [Storage](#storage): a pointer. The wrapper has no place to put a `T` and
  never constructs one.
- [Binding](#binding): the pointer is initialized as if by binding a `T&`, with
  the constraints and explicitness that binding has.
- [Dangling](#dangling): the wrapper never takes the address of a temporary.
  Overloads that would are deleted, and stay in the overload set.
- [Assignment](#assignment): rebinds, in every state.
- [Const and value category](#const-and-value-category): both are shallow.
- [Conversion to an owning wrapper](#conversion-to-an-owning-wrapper): copies
  the referent and never moves from it.
- [Value-returning observers](#value-returning-observers): return values.
- [Comparison](#comparison): compares referents, as the primary template does.

`optional<T&>` sets the policy and `expected` follows it; the one place
`expected` has reason to differ is in
[where the models differ](#where-the-models-differ). What carries over to
`variant`, and what has no model yet, is in [variant](#variant).

## Storage

The reference is stored as a `T*`. A union can not have a member of reference
type, and a pointer is a regular, trivially copyable type, so the copy, move,
and destruction of the reference state can be defaulted and are `noexcept`.

`optional<T&>` is a single `T*` with `nullptr` as the disengaged state.
`expected<T&, E>` holds a `T*` in its union beside `unexpected<E>`.
`unexpected<E&>` holds an `E*`, and because every `expected` template stores
its error as an `unexpected<E>`, a reference error type is admitted in all
three by relaxing "`E` is not a reference" to "`E` is not an rvalue
reference". Rvalue references are not supported in either library.

With no storage for a `T`, nothing constructs one: there is no multi-argument
or `initializer_list` in-place construction, and `make_optional` rejects
reference types. A default constructor exists only
where there is an empty state to construct: `optional<T&>` has one,
`expected<T&, E>` does not.

## Binding

Every operation that sets the pointer does so as if by

```cpp
T& r(std::forward<U>(u));
ptr = std::addressof(r);
```

The constraint is therefore `is_constructible_v<T&, U>` and the constructor is
`explicit(!is_convertible_v<U, T&>)`. The wrapper accepts what the language
accepts when binding a reference (derived to base, added cv-qualification, a
conversion operator returning an lvalue) and nothing else. A `U` may be
converted to a `T&`, so long as the conversion does not create a `T`.

## Dangling

The wrapper must never construct a temporary, or take the address of one. Given
that, copying the pointer out of another wrapper is always safe, since by
induction it is not dangling.

An overload for which `reference_constructs_from_temporary_v<T&, U>` is `true`
is defined as deleted. It is not constrained away. This is the `tuple` and
`pair` precedent: the dangling call is ill-formed, instead of the candidate
dropping out and a worse overload being selected. Failing to compile, by
deletion, by ambiguity, or by having no viable candidate, is preferable to the
wrapper being responsible for a use after free.

The detection is by type. A prvalue and an xvalue deduce the same `U`, so both
are rejected for `const T&`, including some uses that would have been safe for
a function parameter.

When the source is another wrapper, the trait is applied to what that wrapper
yields at its own value category. An owning wrapper propagates its value
category to its contents: `optional<T&>` may bind to the value inside an
lvalue `optional<U>`, and the overload taking an rvalue `optional<U>` is
deleted. A wrapper that holds a reference yields an lvalue at every value
category, so it is always a safe source. Both libraries declare all four
value-category overloads for a wrapper source, each with a deleted twin, in
order to make this distinction. In `expected` the rule applies to the error
as well: a reference `E` binds to the error of an lvalue `unexpected<G>` or
`expected<U, G>`, and to what an `unexpected<G&>` refers to at any value
category.

The deleted twins of the rvalue overloads are required for correctness as
well as for the diagnostic. With the rvalue overload constrained away, an
rvalue source would be taken by the `const&` overload, where a `const T&`
binds to the contents of the temporary.

A deleted overload has the constraints and the `explicit`-specifier of the
overload it stands for, with the dangling condition added. Nothing else is
deleted. An argument that can not bind at all finds no candidate, and a
tagged constructor (`in_place`, `unexpect`) is constrained and has no deleted
twin, since it is never a candidate for an implicit conversion.

## Assignment

Assignment rebinds the pointer. It never assigns through to the referent.
Assign-through would make the meaning of `=` depend on the current state of
the left-hand side: rebind when disengaged, modify a third object when
engaged. Rebinding is the same operation in every state.

Assigning is equivalent to constructing a wrapper from the right-hand side and
copying its pointer, so an assignment has the constraints of the corresponding
constructor, including the deleted dangling cases. `optional<T&>` uses this
directly: it declares only copy assignment and assignment from `nullopt`, and
every other source goes through an implicit conversion first.

Two rules for the implementation:

- Repoint the stored pointer. Never write through it: `*ptr = ...` and
  `unex_.error() = ...` both modify the old referent.
- When assignment changes which member is active, bind first and then destroy
  the old member. Binding can run a conversion operator that throws, and the
  wrapper must be unchanged if it does.

`emplace` rebinds, and `swap` exchanges pointers and leaves the referents
alone.

## Const and value category

Neither the constness nor the value category of the wrapper propagates to the
referent. `operator*`, `operator->`, and `value()` are `const` members
returning `T&` and `T*`. The model is `T* const`. Deep `const` is spelled
`optional<const T&>`.

An rvalue wrapper does not make the object it refers to an rvalue. The monadic
operations pass `T&` to the callable whatever the value category of the
wrapper, and no accessor returns an rvalue reference to the referent.

Where a signature of the primary template is written in terms of the template
parameter, reference collapsing already gives the shallow answer.
`E&& error() &&` with `E` as `X&` returns `X&`.

## Conversion to an owning wrapper

Converting a reference-holding wrapper to an owning one copies the referent,
even from an rvalue source. `std::move` on an `optional<T&>` moves a pointer.

```cpp
std::string s = "bar";
expected<std::string&, int> r{s};
expected<std::string, int>  v{std::move(r)}; // copies; s is still "bar"
```

The implementation rule is to move the wrapper and then access it:
`*std::move(rhs)`, `std::move(rhs).error()`. Never access and then move.
`std::move(*rhs)` forces an rvalue onto an object the wrapper does not own.
Both forms compile, and the difference shows only at run time as a moved-from
referent. The rule depends on the accessors being
[shallow](#const-and-value-category) for references and deep for owned values.

## Value-returning observers

`value_or` returns `remove_cv_t<T>` by value, and `error_or` does the same for
the error. A reference return would restrict the alternative to something
that binds to `T&`. `value_or` is constrained to non-array object `T`
(LWG4304), since the return type has to be something a function can return.

`transform` wraps what the callable returns, and an lvalue reference result is
allowed, so a callable returning `U&` produces an `optional<U&>` or an
`expected<U&, E>`.

## Comparison

The relational and equality operators are those of the primary template. They
compare `*x` with `*y`, and never addresses. `std::hash` is not enabled for
`optional<T&>`.

## Where the models differ

`optional<T&>` had the review, and the arguments were held on the
understanding that it set the policy for the other sum types. It is the
default. `optional` is logically a `variant<T, unit>` and `expected` is a
`variant<T, unexpected<E>>`, so a departure in `expected` is justified where
it follows from the second alternative holding state, or from that
alternative being tagged.

One departure passes that test, and it is the only one `expected` keeps.

- **Assignment overloads.** `optional<T&>` can route every assignment
  through copy assignment because its other alternative is `unit`. Copy
  assignment of `expected<T&, E>` requires `E` to be copy assignable, and
  rebinding the value must not: the primary template accepts `e = v` for an
  `E` that is not assignable. So `expected<T&, E>` declares
  `operator=(U&&)`, and every `expected` with a reference `E` declares
  rebinding assignment from `unexpected<G>`, which in turn does not require
  `T` to be assignable. Each accepts what the `optional` route would: a
  source that converts implicitly, at the value category the corresponding
  constructor accepts. Assignment from `unexpected<G>` for an object `E` is
  the primary template's error assignment and is not a reference question.

The messages `expected` puts on its deleted functions are not observable and
are not a departure.

`expected` once departed in four more places, none of which passed the test,
and none of which let a pointer dangle. They are recorded here because a
`variant` implementation can make the same mistakes.

- **Tagged construction of the value.** `expected<T&, E>(in_place, ...)` was
  deleted for every argument list, as not useful, while
  `expected<T, E&>(unexpect, lvalue)` was provided. It now takes one
  argument, as `optional<T&>(in_place, arg)` does.
- **Binding to the contents of an owning wrapper.** `expected<T&, E>`
  converted only from `expected<U&, G>`, and a reference `E` bound only to
  `unexpected<G&>`. That was a safe subset of the `optional` rule with no
  reason for the subset. Both now go by the
  [value category of the source](#dangling).
- **Dangling conversions from a wrapper** were constrained away. They are now
  deleted.
- **Deleted overloads beyond the dangling case.** `unexpected<E&>` had a
  deleted, non-explicit constructor for every argument that could not bind
  at all, which made it a candidate for an implicit conversion from
  anything. Its deleted dangling constructor was implicit where the
  constructor it stood for was `explicit`. `expected<T&, E>` deleted its
  default constructor where the primary template constrains its own, which
  made it a candidate for `{}`. All three are gone.

Two defects turned up beside them. `expected<T&, E>::operator=(U&&)` was
constrained on `is_constructible_v<T&, U>` and so accepted a source with only
an explicit conversion to `T&`, which neither `optional<T&>` nor the primary
template accepts. And the bodies bound with `T& r = u;`, which does not
compile for the explicit conversions the constructors are specified to
accept; they now use `T& r(u);`, as `optional<T&>` does.

## Variant

`optional` and `expected` should behave as `variant<T, monostate>` and
`variant<T, E>` do, so the principles above are the specification of a
reference alternative. Most of it carries over directly.

- A reference alternative `T&` is a `T*` member of the union.
- The observer signatures already collapse to the shallow result.
  `get<I>(const variant&)` returns `const variant_alternative_t<I, V>&`, which
  for an alternative `X&` is `X&`. The rvalue overloads return `X&` as well,
  and `get_if` returns `add_pointer_t` of the alternative, an `X*`. `visit`
  passes `X&` to the visitor at every value category.
- Copy assignment and converting assignment assign to the contained value when
  the same alternative is already active. For a reference alternative that
  assignment is a rebind, so it is the same operation as the case where a
  different alternative was active.
- With bind-then-destroy, rebinding to a reference alternative can not leave
  the variant `valueless_by_exception`.
- Converting from a `variant<Ts...>` to a `variant` of references to its
  alternatives goes by the value category of the source, with all four
  overloads and their deleted twins. Each alternative is checked, and the
  overload is deleted if any of them would dangle, as `expected` does for
  its value and its error.
- `variant` is default constructible when its first alternative is. A
  reference is not, which matches `expected<T&, E>`.
- `in_place_type<T&>`, `in_place_index<I>`, and `emplace` for a reference
  alternative take one argument that binds without a temporary. Here `variant`
  needs the `optional` form of tagged construction, because a tag is the only
  way to name one of several alternatives the argument could bind to.
- Converting a `variant` with reference alternatives to one that owns the
  corresponding values copies.

One question has no model in either library: which alternative a converting
constructor or converting assignment selects. `optional` and `expected` never
choose among alternatives. `variant` chooses by overload resolution over an
imaginary `FUN(T_j)` for each alternative where `T_j x[] =
{std::forward<T>(t)};` is well-formed, and an array of references is
ill-formed, so the rule as written excludes every reference alternative. A
replacement has to say what `variant<T&, T>` and `variant<T&, const T&>` do
when given an lvalue, and whether an alternative that would dangle is selected
and then deleted, as the [tuple precedent](#dangling) suggests, or is skipped.
