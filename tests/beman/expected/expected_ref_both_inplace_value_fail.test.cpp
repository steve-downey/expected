// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: expected<T&, E&>(in_place, arg) does not bind T& to a temporary
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
void test() {
    int                                   err = 0;
    beman::expected::expected<int&, int&> e(std::in_place, 42);
}
