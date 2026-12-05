// tests/beman/expected/expected_ref_e_temporary_error_fail.cpp        -*-C++-*-
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: cannot bind a temporary (rvalue) to E& — dangling prevention.
// The tagged constructor is constrained, so a temporary finds no constructor.
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
void test() {
    // 42 is a temporary — expected<int, const int&> must refuse to bind E& to it
    beman::expected::expected<int, const int&> e(beman::expected::unexpect, 42);
}
