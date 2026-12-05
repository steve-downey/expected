// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: binding a temporary to E& in expected<T&, E&> must fail.
// The tagged constructor is constrained, so a temporary finds no constructor.
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
using namespace beman::expected;
void test() {
    expected<int&, const int&> e(unexpect, 42); // binds temporary int to E& — must not compile
}
