// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: cannot bind const lvalue to non-const E&
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
void test() {
    const int                             err = 5;
    beman::expected::expected<void, int&> e(beman::expected::unexpect, err);
}
