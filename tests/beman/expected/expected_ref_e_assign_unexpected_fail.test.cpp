// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: a reference E is not rebound to the error an rvalue unexpected<G> owns.
// The deleted overload keeps the rvalue from reaching the const& overload and binding there.
// EXPECT: "use of deleted function|call to deleted|selected deleted operator|attempting to reference"
#include <beman/expected/expected.hpp>
using namespace beman::expected;
void test() {
    expected<int, const int&> e(42);
    e = unexpected(7); // must not compile
}
