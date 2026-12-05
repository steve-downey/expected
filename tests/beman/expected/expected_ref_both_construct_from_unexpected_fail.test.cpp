// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: a reference E does not bind to the error an rvalue unexpected<G> owns.
// The unexpected object is about to be destroyed, and E would dangle. The overload is deleted
// and stays in overload resolution, so the rvalue does not fall through to the const& overload.
// A reference E does bind to the error of an lvalue unexpected<G>, and to the object an
// unexpected<G&> refers to at any value category.
// EXPECT: "use of deleted function|call to deleted|invokes a deleted function|attempting to reference"
#include <beman/expected/expected.hpp>
using namespace beman::expected;
void test() {
    expected<int&, const int&> e = unexpected(7); // must not compile
}
