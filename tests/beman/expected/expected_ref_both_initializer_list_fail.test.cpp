// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: expected<T&, E&> has no initializer-list error constructor: E& cannot bind to the list
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>
using namespace beman::expected;
expected<int&, const int&> value(unexpect, {1, 2, 3});
