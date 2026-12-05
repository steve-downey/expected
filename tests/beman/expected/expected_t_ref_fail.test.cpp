// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// NEGATIVE: expected<int&, int> matches the reference specialization, which declares no default
// constructor
// EXPECT: "no matching function|no matching constructor|no overloaded function could convert"
#include <beman/expected/expected.hpp>

beman::expected::expected<int&, int> e; // must not compile
