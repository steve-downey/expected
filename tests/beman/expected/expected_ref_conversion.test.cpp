// tests/beman/expected/expected_ref_conversion.test.cpp              -*-C++-*-
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
// Reference support follows the policy optional<T&> set: see
// docs/reference-semantics.md. These tests cover the places where expected
// once departed from it.
//
//  - Conversion from another expected, or from an unexpected, goes by the
//    value category of the source. A reference binds to what an lvalue source
//    owns and to what a reference-holding source refers to, and never to what
//    an rvalue source owns.
//  - A conversion that would dangle is deleted and stays in overload
//    resolution. Nothing else is deleted: an argument that cannot bind at all
//    finds no candidate.
//  - The value has a tagged constructor, as the error does.
//  - Assignment accepts what implicit conversion followed by assignment would
//    accept, binds before it destroys, and never assigns through.

#include <beman/expected/expected.hpp>

#include <catch2/catch_test_macros.hpp>

#include <concepts>
#include <string>
#include <type_traits>
#include <utility>

using namespace beman::expected;

namespace {

// Convertible from anything, by a user-defined conversion.
struct Any {
    template <class A>
    Any(A&&);
};

// f(W) and f(Any) both need a user-defined conversion, so the call is
// ambiguous whenever W offers a candidate for the argument, enabled or
// deleted, and resolves to f(Any) when W offers none.
template <class W>
struct pick {
    static int  f(W);
    static char f(Any);
};

template <class W, class Arg>
concept offers_no_candidate = requires(Arg&& a) {
    { pick<W>::f(static_cast<Arg&&>(a)) } -> std::same_as<char>;
};

// A deleted candidate: W takes part in overload resolution for Arg, and Arg
// does not convert to W.
template <class W, class Arg>
concept offers_deleted_candidate = !offers_no_candidate<W, Arg> && !std::is_constructible_v<W, Arg>;

struct ExplicitRef {
    int      i = 0;
    explicit operator int&() { return i; }
};

struct ThrowingRef {
    operator int&() const { throw 1; }
};

struct NotAssignable {
    int v;
    explicit NotAssignable(int x) : v(x) {}
    NotAssignable(const NotAssignable&)            = default;
    NotAssignable& operator=(const NotAssignable&) = delete;
};

template <class T>
expected<T, int> make_in_place(int& x) {
    return expected<T, int>(std::in_place, x);
}

} // namespace

TEST_CASE("the value has a tagged constructor taking one argument that binds", "[ref][in_place]") {
    int                 x = 5;
    expected<int&, int> e(std::in_place, x);
    REQUIRE(e.has_value());
    CHECK(&*e == &x);

    expected<const int&, int&> ce(std::in_place, x);
    CHECK(&*ce == &x);

    CHECK(std::is_constructible_v<expected<int&, int>, std::in_place_t, int&>);
    CHECK(std::is_constructible_v<expected<const int&, int>, std::in_place_t, int&>);
    // Not from a temporary, and constrained, not deleted.
    CHECK_FALSE(std::is_constructible_v<expected<int&, int>, std::in_place_t, int>);
    CHECK_FALSE(std::is_constructible_v<expected<const int&, int>, std::in_place_t, int>);
    CHECK_FALSE(std::is_constructible_v<expected<const int&, int>, std::in_place_t, long&>);
    // There is no storage to construct into.
    CHECK_FALSE(std::is_constructible_v<expected<int&, int>, std::in_place_t>);
    CHECK_FALSE(std::is_constructible_v<expected<int&, int>, std::in_place_t, int&, int&>);

    // The same expression works whether or not T is a reference.
    CHECK(*make_in_place<int>(x) == 5);
    CHECK(&*make_in_place<int&>(x) == &x);
}

TEST_CASE("expected<T&, E> binds to the value an lvalue expected owns", "[ref][conversion]") {
    expected<int, int>  owner(5);
    expected<int&, int> r(owner);
    REQUIRE(r.has_value());
    CHECK(&*r == &*owner);

    const expected<int, int>  cowner(6);
    expected<const int&, int> cr(cowner);
    CHECK(&*cr == &*cowner);

    expected<int, int>  failed(unexpect, 9);
    expected<int&, int> rf(failed);
    REQUIRE_FALSE(rf.has_value());
    CHECK(rf.error() == 9);

    CHECK(std::is_constructible_v<expected<int&, int>, expected<int, int>&>);
    CHECK(std::is_constructible_v<expected<const int&, int>, expected<int, int>&>);
    CHECK(std::is_constructible_v<expected<const int&, int>, const expected<int, int>&>);
    CHECK(std::is_convertible_v<expected<int, int>&, expected<int&, int>>);
    // const is not dropped.
    CHECK_FALSE(std::is_constructible_v<expected<int&, int>, const expected<int, int>&>);
}

TEST_CASE("expected<T&, E> does not bind to the value an rvalue expected owns", "[ref][conversion][dangling]") {
    CHECK_FALSE(std::is_constructible_v<expected<int&, int>, expected<int, int>>);
    CHECK_FALSE(std::is_constructible_v<expected<const int&, int>, expected<int, int>>);
    CHECK_FALSE(std::is_constructible_v<expected<const int&, int>, const expected<int, int>>);
    // For const T& the binding would be valid, so it is deleted, not absent.
    CHECK(offers_deleted_candidate<expected<const int&, int>, expected<int, int>>);
    CHECK(offers_deleted_candidate<expected<const int&, int>, const expected<int, int>>);
    // int& cannot bind to an rvalue at all, so there is nothing to delete.
    CHECK(offers_no_candidate<expected<int&, int>, expected<int, int>>);
}

TEST_CASE("a source that holds a reference converts at every value category", "[ref][conversion]") {
    int                 x = 1;
    expected<int&, int> src(x);

    expected<const int&, int> a(src);
    expected<const int&, int> b(std::as_const(src));
    expected<const int&, int> c(expected<int&, int>{x});
    expected<const int&, int> d(std::move(std::as_const(src)));
    CHECK(&*a == &x);
    CHECK(&*b == &x);
    CHECK(&*c == &x);
    CHECK(&*d == &x);

    // Shallow const: a const expected<int&, E> still yields int&.
    CHECK(std::is_constructible_v<expected<int&, int>, const expected<int&, long>&>);
    CHECK(std::is_constructible_v<expected<int&, int>, const expected<int&, long>>);
}

TEST_CASE("a conversion from an expected that would dangle is deleted, not absent", "[ref][conversion][dangling]") {
    // const long& from int binds a temporary, whatever the source.
    CHECK(offers_deleted_candidate<expected<const long&, int>, expected<int&, int>&>);
    CHECK(offers_deleted_candidate<expected<const long&, int>, const expected<int&, int>&>);
    CHECK(offers_deleted_candidate<expected<const long&, int>, expected<int&, int>>);
    CHECK(offers_deleted_candidate<expected<const long&, int>, expected<int, int>&>);
    // The same for a reference error.
    CHECK(offers_deleted_candidate<expected<int, const long&>, expected<int, int&>&>);
    CHECK(offers_deleted_candidate<expected<int, const long&>, expected<int, int>&>);
    CHECK(offers_deleted_candidate<expected<void, const long&>, expected<void, int>&>);
    CHECK(offers_deleted_candidate<expected<int&, const long&>, expected<int&, int>&>);
}

TEST_CASE("a reference error binds to the error an lvalue expected owns", "[ref][conversion][error]") {
    expected<int, int> failed(unexpect, 9);

    expected<int, int&> v(failed);
    REQUIRE_FALSE(v.has_value());
    CHECK(&v.error() == &failed.error());

    expected<int&, int&> r(failed);
    REQUIRE_FALSE(r.has_value());
    CHECK(&r.error() == &failed.error());

    expected<void, int>  vfailed(unexpect, 3);
    expected<void, int&> vv(vfailed);
    REQUIRE_FALSE(vv.has_value());
    CHECK(&vv.error() == &vfailed.error());

    const expected<int, int>  cfailed(unexpect, 4);
    expected<int, const int&> cv(cfailed);
    CHECK(&cv.error() == &cfailed.error());

    // The value of the primary template is still copied.
    expected<int, int>  ok(5);
    expected<int, int&> copy(ok);
    REQUIRE(copy.has_value());
    CHECK(&*copy != &*ok);
    CHECK(*copy == 5);

    CHECK_FALSE(std::is_constructible_v<expected<int, int&>, const expected<int, int>&>);
    CHECK_FALSE(std::is_constructible_v<expected<int, int&>, expected<int, int>>);
    CHECK(offers_deleted_candidate<expected<int, const int&>, expected<int, int>>);
    CHECK(offers_deleted_candidate<expected<void, const int&>, expected<void, int>>);
    CHECK(offers_deleted_candidate<expected<int&, const int&>, expected<int&, int>>);
}

TEST_CASE("an object error is still converted as the working draft specifies", "[conversion][error]") {
    // The & and const&& overloads are for a reference E only.
    CHECK(std::is_constructible_v<expected<long, long>, expected<int, int>&>);
    CHECK(std::is_constructible_v<expected<long, long>, const expected<int, int>>);
    CHECK(std::is_constructible_v<expected<void, long>, expected<void, int>&>);
    CHECK(offers_no_candidate<expected<int, std::string>, expected<int, int>&>);
}

TEST_CASE("copying an expected with a reference error uses the copy constructor", "[ref][conversion]") {
    int                  x   = 1;
    int                  err = 2;
    expected<int, int&>  a(unexpect, err);
    expected<int, int&>  a2(a);
    expected<void, int&> b(unexpect, err);
    expected<void, int&> b2(b);
    expected<int&, int&> c(x);
    expected<int&, int&> c2(c);
    CHECK(&a2.error() == &err);
    CHECK(&b2.error() == &err);
    CHECK(&*c2 == &x);
    CHECK(std::is_trivially_copy_constructible_v<expected<int, int&>>);
    CHECK(std::is_trivially_copy_constructible_v<expected<void, int&>>);
    CHECK(std::is_trivially_copy_constructible_v<expected<int&, int&>>);
}

TEST_CASE("a reference error binds to the error an lvalue unexpected owns", "[ref][unexpected]") {
    unexpected<int> u(7);

    expected<int, int&>  a(u);
    expected<void, int&> b(u);
    expected<int&, int&> c(u);
    CHECK(&a.error() == &u.error());
    CHECK(&b.error() == &u.error());
    CHECK(&c.error() == &u.error());

    const unexpected<int>      cu(8);
    expected<int, const int&>  ca(cu);
    expected<void, const int&> cb(cu);
    expected<int&, const int&> cc(cu);
    CHECK(&ca.error() == &cu.error());
    CHECK(&cb.error() == &cu.error());
    CHECK(&cc.error() == &cu.error());

    // const is not dropped, and an rvalue's error is not bound.
    CHECK_FALSE(std::is_constructible_v<expected<int, int&>, const unexpected<int>&>);
    CHECK_FALSE(std::is_constructible_v<expected<int, int&>, unexpected<int>>);
    CHECK_FALSE(std::is_constructible_v<expected<int, const int&>, unexpected<int>>);
    CHECK_FALSE(std::is_constructible_v<expected<void, const int&>, const unexpected<int>>);
    CHECK_FALSE(std::is_constructible_v<expected<int&, const int&>, unexpected<int>>);
    CHECK(offers_deleted_candidate<expected<int, const int&>, unexpected<int>>);
    CHECK(offers_deleted_candidate<expected<void, const int&>, unexpected<int>>);
    CHECK(offers_deleted_candidate<expected<int&, const int&>, unexpected<int>>);

    // An unexpected that holds a reference is a source at every value category.
    int err = 3;
    CHECK(std::is_constructible_v<expected<int, int&>, unexpected<int&>>);
    CHECK(std::is_constructible_v<expected<int, const int&>, const unexpected<int&>>);
    expected<int, int&> fromref(unexpected<int&>{err});
    CHECK(&fromref.error() == &err);

    // An object error is unaffected.
    CHECK(std::is_constructible_v<expected<int, long>, unexpected<int>&>);
    CHECK(std::is_constructible_v<expected<int, long>, const unexpected<int>>);
}

TEST_CASE("rebinding assignment from unexpected goes by value category", "[ref][unexpected][assign]") {
    int             original = 1;
    unexpected<int> u(7);

    expected<int, int&> a(unexpect, original);
    a = u;
    CHECK(&a.error() == &u.error());
    CHECK(original == 1); // rebound, not assigned through

    expected<void, int&> b;
    b = u;
    REQUIRE_FALSE(b.has_value());
    CHECK(&b.error() == &u.error());

    int                  x = 0;
    expected<int&, int&> c(x);
    c = u;
    REQUIRE_FALSE(c.has_value());
    CHECK(&c.error() == &u.error());

    CHECK(std::is_assignable_v<expected<int, int&>&, unexpected<int>&>);
    CHECK(std::is_assignable_v<expected<int, const int&>&, const unexpected<int>&>);
    CHECK(std::is_assignable_v<expected<int, int&>&, unexpected<int&>>);
    CHECK_FALSE(std::is_assignable_v<expected<int, int&>&, const unexpected<int>&>);
    CHECK_FALSE(std::is_assignable_v<expected<int, int&>&, unexpected<int>>);
    // The rvalue must not reach the const& overload.
    CHECK_FALSE(std::is_assignable_v<expected<int, const int&>&, unexpected<int>>);
    CHECK_FALSE(std::is_assignable_v<expected<void, const int&>&, unexpected<int>>);
    CHECK_FALSE(std::is_assignable_v<expected<int&, const int&>&, unexpected<int>>);
    CHECK_FALSE(std::is_assignable_v<expected<int, const int&>&, const unexpected<int>>);
}

TEST_CASE("rebinding the error does not require T to be assignable", "[ref][unexpected][assign]") {
    int                           err = 4;
    expected<NotAssignable, int&> e(std::in_place, 1);
    CHECK_FALSE(std::is_copy_assignable_v<expected<NotAssignable, int&>>);
    e = unexpected<int&>(err);
    REQUIRE_FALSE(e.has_value());
    CHECK(&e.error() == &err);
}

TEST_CASE("assignment binds before it destroys", "[ref][assign][exception]") {
    ThrowingRef thrower;

    expected<int&, std::string> e(unexpect, "error");
    CHECK_THROWS(e = thrower);
    REQUIRE_FALSE(e.has_value());
    CHECK(e.error() == "error");
    CHECK_THROWS(e.emplace(thrower));
    REQUIRE_FALSE(e.has_value());
    CHECK(e.error() == "error");

    unexpected<ThrowingRef>     u{ThrowingRef{}};
    expected<std::string, int&> v("value");
    CHECK_FALSE(noexcept(v = u));
    CHECK_THROWS(v = u);
    REQUIRE(v.has_value());
    CHECK(*v == "value");
}

TEST_CASE("an explicit conversion to T& constructs and does not assign", "[ref][explicit]") {
    ExplicitRef source;

    CHECK(std::is_constructible_v<expected<int&, int>, ExplicitRef&>);
    CHECK_FALSE(std::is_convertible_v<ExplicitRef&, expected<int&, int>>);
    expected<int&, int> e(source);
    CHECK(&*e == &source.i);

    expected<int&, int> tagged(std::in_place, source);
    CHECK(&*tagged == &source.i);

    int                 x = 0;
    expected<int&, int> rebound(x);
    rebound.emplace(source);
    CHECK(&*rebound == &source.i);

    // optional<T&> assigns by converting to optional first, which an explicit
    // conversion does not do; the primary template asks is_assignable_v<T&, U>.
    CHECK_FALSE(std::is_assignable_v<expected<int&, int>&, ExplicitRef&>);
    CHECK(std::is_assignable_v<expected<int&, int>&, int&>);
    CHECK_FALSE(std::is_assignable_v<expected<const int&, int>&, int>);
}

TEST_CASE("rebinding the value does not require E to be assignable", "[ref][assign]") {
    int                           x = 3;
    expected<int&, NotAssignable> e(unexpect, 1);
    CHECK_FALSE(std::is_copy_assignable_v<expected<int&, NotAssignable>>);
    e = x;
    REQUIRE(e.has_value());
    CHECK(&*e == &x);
}

TEST_CASE("nothing is deleted except a binding that would dangle", "[ref][overload]") {
    // unexpected<E&>: an argument that cannot bind offers no candidate, and
    // the deleted dangling constructor is explicit, as the constructor it
    // stands for is.
    CHECK(offers_no_candidate<unexpected<int&>, const char*>);
    CHECK(offers_no_candidate<unexpected<int&>, int&>);
    CHECK(offers_no_candidate<unexpected<const int&>, int>);
    CHECK_FALSE(std::is_constructible_v<unexpected<const int&>, int>);
    CHECK_FALSE(std::is_constructible_v<unexpected<const int&>, std::in_place_t, int>);
    CHECK(std::is_constructible_v<unexpected<const int&>, int&>);

    CHECK(offers_no_candidate<expected<int&, int>, const char*>);
    CHECK(offers_no_candidate<expected<int, int&>, const char*>);

    // The value constructor's dangling case is still deleted, and implicit
    // where the constructor it stands for is.
    CHECK(offers_deleted_candidate<expected<const int&, int>, int>);
}

namespace {
struct braces {
    static int  f(expected<int&, int>);
    static char f(std::string);
};
} // namespace

TEST_CASE("expected<T&, E> declares no default constructor", "[ref][default]") {
    CHECK_FALSE(std::is_default_constructible_v<expected<int&, int>>);
    CHECK_FALSE(std::is_default_constructible_v<expected<int&, int&>>);
    // A deleted default constructor would make this call ambiguous.
    CHECK(sizeof(braces::f({})) == sizeof(char));
}
