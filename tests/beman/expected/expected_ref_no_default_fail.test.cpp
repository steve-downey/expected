// tests/beman/expected/expected_ref_no_default_fail.cpp              -*-C++-*-
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: expected<T&, E> has no default constructor. None is declared, deleted or
// otherwise: the primary template constrains its own on is_default_constructible_v<T>.
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
void test() {
    beman::expected::expected<int&, int> e; // must not compile
}
