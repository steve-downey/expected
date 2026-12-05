// tests/beman/expected/expected_ref_inplace_value_fail.cpp           -*-C++-*-
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: expected<T&, E>(in_place, arg) takes one argument that T& binds to without a
// temporary. It is constrained, as optional<T&>(in_place_t, Arg&&) is, and has no deleted
// counterpart, so a temporary finds no constructor.
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
void test() {
    beman::expected::expected<const int&, int> e(std::in_place, 42); // must not compile
}
