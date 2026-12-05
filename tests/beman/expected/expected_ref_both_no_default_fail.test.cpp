// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: expected<T&, E&> has no default constructor
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
using namespace beman::expected;
void test() {
    expected<int&, int&> e; // no default constructor — must not compile
}
