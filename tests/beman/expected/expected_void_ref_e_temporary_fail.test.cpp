// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: cannot bind temporary to E& — dangling prevention
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
void test() { beman::expected::expected<void, const int&> e(beman::expected::unexpect, 42); }
