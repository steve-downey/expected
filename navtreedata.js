/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "beman::expected", "index.html", [
    [ "Blog transclusion pins", "md_docs_blog_pins.html", [
      [ "The mapping", "md_docs_blog_pins.html#autotoc_md1", null ],
      [ "Notes", "md_docs_blog_pins.html#autotoc_md2", null ]
    ] ],
    [ "scrap-your-static_assert", "md_docs_blog_scrap_your_static_assert.html", [
      [ "Type identity as a value", "md_docs_blog_scrap_your_static_assert.html#autotoc_md3", null ],
      [ "Reporting a compile-time value at runtime", "md_docs_blog_scrap_your_static_assert.html#autotoc_md4", null ],
      [ "What it buys", "md_docs_blog_scrap_your_static_assert.html#autotoc_md5", null ]
    ] ],
    [ "Conformance Audit: beman::expected vs std::expected (C++26)", "md_docs_conformance_audit.html", [
      [ "1. unexpected<E> [expected.unexpected]", "md_docs_conformance_audit.html#autotoc_md8", [
        [ "1.1 Static assertions [expected.un.general] para 2", "md_docs_conformance_audit.html#autotoc_md9", null ],
        [ "1.2 Constructors [expected.un.cons]", "md_docs_conformance_audit.html#autotoc_md10", null ],
        [ "1.3 Observers [expected.un.obs]", "md_docs_conformance_audit.html#autotoc_md11", null ],
        [ "1.4 Swap [expected.un.swap]", "md_docs_conformance_audit.html#autotoc_md12", null ],
        [ "1.5 Equality operator [expected.un.eq]", "md_docs_conformance_audit.html#autotoc_md13", null ],
        [ "1.6 CTAD", "md_docs_conformance_audit.html#autotoc_md14", null ]
      ] ],
      [ "2. bad_expected_access<void> [expected.bad.void]", "md_docs_conformance_audit.html#autotoc_md16", null ],
      [ "3. bad_expected_access<E> [expected.bad]", "md_docs_conformance_audit.html#autotoc_md18", null ],
      [ "4. expected<T, E> Primary Template [expected.expected]", "md_docs_conformance_audit.html#autotoc_md20", [
        [ "4.1 Type aliases and rebind", "md_docs_conformance_audit.html#autotoc_md21", null ],
        [ "4.2 Static assertions [expected.object.general] para 2-3", "md_docs_conformance_audit.html#autotoc_md22", null ],
        [ "4.3 Constructors [expected.object.cons]", "md_docs_conformance_audit.html#autotoc_md23", [
          [ "Default constructor", "md_docs_conformance_audit.html#autotoc_md24", null ],
          [ "Copy constructor", "md_docs_conformance_audit.html#autotoc_md25", null ],
          [ "Move constructor", "md_docs_conformance_audit.html#autotoc_md26", null ],
          [ "Converting constructors from expected<U, G>", "md_docs_conformance_audit.html#autotoc_md27", null ],
          [ "Value constructor <tt>expected(U&& v)</tt>", "md_docs_conformance_audit.html#autotoc_md28", null ],
          [ "unexpected<G> constructors", "md_docs_conformance_audit.html#autotoc_md29", null ],
          [ "in_place_t constructors", "md_docs_conformance_audit.html#autotoc_md30", null ],
          [ "unexpect_t constructors", "md_docs_conformance_audit.html#autotoc_md31", null ]
        ] ],
        [ "4.4 Destructor [expected.object.dtor]", "md_docs_conformance_audit.html#autotoc_md32", null ],
        [ "4.5 Assignment [expected.object.assign]", "md_docs_conformance_audit.html#autotoc_md33", [
          [ "Copy assignment", "md_docs_conformance_audit.html#autotoc_md34", null ],
          [ "Move assignment", "md_docs_conformance_audit.html#autotoc_md35", null ],
          [ "Value assignment <tt>operator=(U&&)</tt>", "md_docs_conformance_audit.html#autotoc_md36", null ],
          [ "unexpected<G> assignment", "md_docs_conformance_audit.html#autotoc_md37", null ],
          [ "emplace", "md_docs_conformance_audit.html#autotoc_md38", null ]
        ] ],
        [ "4.6 Swap [expected.object.swap]", "md_docs_conformance_audit.html#autotoc_md39", null ],
        [ "4.7 Observers [expected.object.obs]", "md_docs_conformance_audit.html#autotoc_md40", [
          [ "operator->", "md_docs_conformance_audit.html#autotoc_md41", null ],
          [ "operator*", "md_docs_conformance_audit.html#autotoc_md42", null ],
          [ "operator bool / has_value()", "md_docs_conformance_audit.html#autotoc_md43", null ],
          [ "value()", "md_docs_conformance_audit.html#autotoc_md44", null ],
          [ "error()", "md_docs_conformance_audit.html#autotoc_md45", null ],
          [ "value_or()", "md_docs_conformance_audit.html#autotoc_md46", null ],
          [ "error_or()", "md_docs_conformance_audit.html#autotoc_md47", null ]
        ] ],
        [ "4.8 Monadic operations [expected.object.monadic]", "md_docs_conformance_audit.html#autotoc_md48", [
          [ "and_then (all 4 overloads)", "md_docs_conformance_audit.html#autotoc_md49", null ],
          [ "or_else (all 4 overloads)", "md_docs_conformance_audit.html#autotoc_md50", null ],
          [ "transform (all 4 overloads)", "md_docs_conformance_audit.html#autotoc_md51", null ],
          [ "transform_error (all 4 overloads)", "md_docs_conformance_audit.html#autotoc_md52", null ]
        ] ],
        [ "4.9 Equality operators [expected.object.eq]", "md_docs_conformance_audit.html#autotoc_md53", [
          [ "operator==(expected, expected<T2, E2>)", "md_docs_conformance_audit.html#autotoc_md54", null ],
          [ "operator==(expected, T2)", "md_docs_conformance_audit.html#autotoc_md55", null ],
          [ "operator==(expected, unexpected<E2>)", "md_docs_conformance_audit.html#autotoc_md56", null ]
        ] ]
      ] ],
      [ "5. expected<void, E> Specialization [expected.void]", "md_docs_conformance_audit.html#autotoc_md58", [
        [ "5.1 Static assertions", "md_docs_conformance_audit.html#autotoc_md59", null ],
        [ "5.2 Constructors [expected.void.cons]", "md_docs_conformance_audit.html#autotoc_md60", null ],
        [ "5.3 Destructor [expected.void.dtor]", "md_docs_conformance_audit.html#autotoc_md61", null ],
        [ "5.4 Assignment [expected.void.assign]", "md_docs_conformance_audit.html#autotoc_md62", null ],
        [ "5.5 Swap [expected.void.swap]", "md_docs_conformance_audit.html#autotoc_md63", null ],
        [ "5.6 Observers [expected.void.obs]", "md_docs_conformance_audit.html#autotoc_md64", null ],
        [ "5.7 Monadic operations [expected.void.monadic]", "md_docs_conformance_audit.html#autotoc_md65", [
          [ "and_then", "md_docs_conformance_audit.html#autotoc_md66", null ],
          [ "or_else", "md_docs_conformance_audit.html#autotoc_md67", null ],
          [ "transform", "md_docs_conformance_audit.html#autotoc_md68", null ],
          [ "transform_error", "md_docs_conformance_audit.html#autotoc_md69", null ]
        ] ],
        [ "5.8 Equality operators [expected.void.eq]", "md_docs_conformance_audit.html#autotoc_md70", null ]
      ] ],
      [ "Summary", "md_docs_conformance_audit.html#autotoc_md72", [
        [ "Extensions (not in standard, kept as conforming)", "md_docs_conformance_audit.html#autotoc_md73", null ]
      ] ]
    ] ],
    [ "Fix 1: Constructor, Assignment, and Equality Constraints", "md_docs_conformance_fixes_fix1_constraints.html", [
      [ "Goal", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md76", null ],
      [ "Changes", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md77", [
        [ "1. Add <tt>converts_from_any_cvref</tt> helper", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md78", null ],
        [ "2. Fix converting constructors from expected<U, G>", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md79", null ],
        [ "3. Fix value constructor <tt>expected(U&&)</tt> constraints", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md80", null ],
        [ "4. Fix value assignment <tt>operator=(U&&)</tt>", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md81", null ],
        [ "5. Fix move assignment constraint", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md82", null ],
        [ "6. Fix <tt>operator==(const expected&, const T2&)</tt>", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md83", null ]
      ] ],
      [ "Tests", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md84", [
        [ "New tests (beman-only target — these test constraint behavior)", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md85", null ],
        [ "Negative compile tests", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md86", null ],
        [ "Existing tests", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md87", null ]
      ] ],
      [ "Verification", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md88", null ],
      [ "Handoff", "md_docs_conformance_fixes_fix1_constraints.html#autotoc_md89", null ]
    ] ],
    [ "Fix 2: Trivial Special Member Functions", "md_docs_conformance_fixes_fix2_trivial_smfs.html", [
      [ "Goal", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md92", null ],
      [ "Background", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md93", null ],
      [ "Changes", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md94", [
        [ "Primary template: trivial copy constructor", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md95", null ],
        [ "Primary template: trivial move constructor", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md96", null ],
        [ "Primary template: trivial copy assignment", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md97", null ],
        [ "Primary template: trivial move assignment", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md98", null ],
        [ "Void specialization: trivial copy assignment", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md99", null ],
        [ "Void specialization: trivial move assignment", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md100", null ]
      ] ],
      [ "Tests", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md101", null ],
      [ "Verification", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md102", null ],
      [ "Handoff", "md_docs_conformance_fixes_fix2_trivial_smfs.html#autotoc_md103", null ]
    ] ],
    [ "Fix 3: Monadic Operation Constraints", "md_docs_conformance_fixes_fix3_monadic_constraints.html", [
      [ "Goal", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md106", null ],
      [ "Which operations need constraints", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md107", [
        [ "Primary template <tt>expected<T, E></tt>", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md108", null ],
        [ "Void specialization <tt>expected<void, E></tt>", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md109", null ]
      ] ],
      [ "Implementation", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md110", null ],
      [ "Tests", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md111", null ],
      [ "Verification", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md112", null ],
      [ "Handoff", "md_docs_conformance_fixes_fix3_monadic_constraints.html#autotoc_md113", null ]
    ] ],
    [ "Fix 4: Mandates static_asserts", "md_docs_conformance_fixes_fix4_mandates.html", [
      [ "Goal", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md116", null ],
      [ "Changes", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md117", [
        [ "1. Primary template static_assert: T not a specialization of unexpected", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md118", null ],
        [ "2. value() Mandates — primary template", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md119", null ],
        [ "3. value() Mandates — void specialization", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md120", null ],
        [ "4. value_or() Mandates — primary template", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md121", null ],
        [ "5. error_or() Mandates — both primary and void", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md122", null ],
        [ "6. transform() Mandates — both primary and void", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md123", null ],
        [ "7. transform_error() Mandates — both primary and void", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md124", null ]
      ] ],
      [ "Tests", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md125", null ],
      [ "Verification", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md126", null ],
      [ "Handoff", "md_docs_conformance_fixes_fix4_mandates.html#autotoc_md127", null ]
    ] ],
    [ "Fix 5: Hardened Preconditions and Minor Fixes", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html", [
      [ "Goal", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md130", null ],
      [ "Changes", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md131", [
        [ "1. Hardened preconditions (<tt>include/beman/expected/expected.hpp</tt>)", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md132", null ],
        [ "2. unexpected friend swap constraint (<tt>include/beman/expected/unexpected.hpp</tt>)", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md133", null ],
        [ "3. Void specialization <tt>or_else</tt>: use <tt>is_same_v</tt> not <tt>is_void_v</tt>", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md134", null ],
        [ "4. Void specialization <tt>transform_error</tt>: use <tt>expected<T, G></tt> not <tt>expected<void, G></tt>", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md135", null ]
      ] ],
      [ "Tests", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md136", [
        [ "Hardened precondition tests", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md137", null ],
        [ "unexpected swap constraint test", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md138", null ],
        [ "or_else / transform_error minor fix tests", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md139", null ]
      ] ],
      [ "Verification", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md140", null ],
      [ "Handoff", "md_docs_conformance_fixes_fix5_preconditions_and_minor.html#autotoc_md141", null ]
    ] ],
    [ "Plan: Conformance Fixes for expected<T, E> and expected<void, E>", "md_docs_conformance_fixes_index.html", [
      [ "Motivation", "md_docs_conformance_fixes_index.html#autotoc_md143", null ],
      [ "Reference Materials", "md_docs_conformance_fixes_index.html#autotoc_md144", null ],
      [ "Phase Overview", "md_docs_conformance_fixes_index.html#autotoc_md145", null ],
      [ "Standing Conventions", "md_docs_conformance_fixes_index.html#autotoc_md146", [
        [ "std cross-check rule", "md_docs_conformance_fixes_index.html#autotoc_md147", null ]
      ] ],
      [ "Step Details", "md_docs_conformance_fixes_index.html#autotoc_md148", null ],
      [ "Checklist", "md_docs_conformance_fixes_index.html#autotoc_md149", null ],
      [ "After All Fixes", "md_docs_conformance_fixes_index.html#autotoc_md150", null ]
    ] ],
    [ "Instructions for Fix Steps", "md_docs_conformance_fixes_instructions.html", [
      [ "Prompt", "md_docs_conformance_fixes_instructions.html#autotoc_md153", null ]
    ] ],
    [ "Human Design Review Guide: <tt>beman::expected</tt>", "md_docs_human_design_review_guide.html", [
      [ "What This Is", "md_docs_human_design_review_guide.html#autotoc_md155", null ],
      [ "Decision 1: Three Class Templates, Reference Errors Folded In, Zero Abstraction", "md_docs_human_design_review_guide.html#autotoc_md157", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md158", null ],
        [ "Why this matters", "md_docs_human_design_review_guide.html#autotoc_md159", null ],
        [ "The argument for the current approach", "md_docs_human_design_review_guide.html#autotoc_md160", null ],
        [ "The argument against", "md_docs_human_design_review_guide.html#autotoc_md161", null ],
        [ "What to decide", "md_docs_human_design_review_guide.html#autotoc_md162", null ]
      ] ],
      [ "Decision 2: Rebind Semantics (Not Assign-Through)", "md_docs_human_design_review_guide.html#autotoc_md164", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md165", null ],
        [ "Why this is the only defensible choice", "md_docs_human_design_review_guide.html#autotoc_md166", null ],
        [ "What to discuss anyway", "md_docs_human_design_review_guide.html#autotoc_md167", null ]
      ] ],
      [ "Decision 3: Shallow Const", "md_docs_human_design_review_guide.html#autotoc_md169", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md170", null ],
        [ "Why", "md_docs_human_design_review_guide.html#autotoc_md171", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md172", null ]
      ] ],
      [ "Decision 4: <tt>unexpected<G></tt> Construction for <tt>E&</tt> Specializations — Bind to What the <tt>unexpected</tt> Yields, Unless It Would Dangle", "md_docs_human_design_review_guide.html#autotoc_md174", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md175", null ],
        [ "Why", "md_docs_human_design_review_guide.html#autotoc_md176", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md177", null ]
      ] ],
      [ "Decision 5: Dangling Prevention via <tt>reference_constructs_from_temporary_v</tt>", "md_docs_human_design_review_guide.html#autotoc_md179", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md180", null ],
        [ "The subtlety", "md_docs_human_design_review_guide.html#autotoc_md181", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md182", null ]
      ] ],
      [ "Decision 6: <tt>= delete(\"message\")</tt> as a Diagnostic Strategy", "md_docs_human_design_review_guide.html#autotoc_md184", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md185", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md186", null ]
      ] ],
      [ "Decision 7: <tt>value_or</tt> Deleted for <tt>expected<void, E&></tt>", "md_docs_human_design_review_guide.html#autotoc_md188", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md189", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md190", null ]
      ] ],
      [ "Decision 8: Monadic Operations on Reference Specializations", "md_docs_human_design_review_guide.html#autotoc_md192", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md193", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md194", null ]
      ] ],
      [ "Decision 9: Test Architecture", "md_docs_human_design_review_guide.html#autotoc_md196", [
        [ "What exists", "md_docs_human_design_review_guide.html#autotoc_md197", null ],
        [ "Gaps to discuss", "md_docs_human_design_review_guide.html#autotoc_md198", null ],
        [ "What to decide", "md_docs_human_design_review_guide.html#autotoc_md199", null ]
      ] ],
      [ "Decision 10: Single Header vs Multi-Header", "md_docs_human_design_review_guide.html#autotoc_md201", [
        [ "What exists", "md_docs_human_design_review_guide.html#autotoc_md202", null ],
        [ "What to discuss", "md_docs_human_design_review_guide.html#autotoc_md203", null ]
      ] ],
      [ "Decision 11: Shallow Conversions Must Not Steal — the Move-Then-Deref Idiom", "md_docs_human_design_review_guide.html#autotoc_md205", [
        [ "What was done", "md_docs_human_design_review_guide.html#autotoc_md206", null ],
        [ "Why this matters", "md_docs_human_design_review_guide.html#autotoc_md207", null ],
        [ "What to discuss / watch in review", "md_docs_human_design_review_guide.html#autotoc_md208", null ]
      ] ],
      [ "How to Approach Your Review", "md_docs_human_design_review_guide.html#autotoc_md210", null ],
      [ "References & Citations", "md_docs_human_design_review_guide.html#autotoc_md212", null ]
    ] ],
    [ "LLM Code Review Guide: <tt>beman::expected</tt>", "md_docs_llm_code_review_guide.html", [
      [ "Mission", "md_docs_llm_code_review_guide.html#autotoc_md214", null ],
      [ "Specification Sources (Authoritative, In-Repo)", "md_docs_llm_code_review_guide.html#autotoc_md216", [
        [ "What You Have No Normative Source For", "md_docs_llm_code_review_guide.html#autotoc_md217", null ]
      ] ],
      [ "Review Protocol", "md_docs_llm_code_review_guide.html#autotoc_md219", [
        [ "Phase 1: Structural Inventory", "md_docs_llm_code_review_guide.html#autotoc_md220", null ],
        [ "Phase 2: Clause-by-Clause for Primary and Void", "md_docs_llm_code_review_guide.html#autotoc_md221", [
          [ "Constraints vs Mandates", "md_docs_llm_code_review_guide.html#autotoc_md222", null ],
          [ "Explicit Conditions", "md_docs_llm_code_review_guide.html#autotoc_md223", null ],
          [ "noexcept Specifications", "md_docs_llm_code_review_guide.html#autotoc_md224", null ]
        ] ],
        [ "Phase 3: Reference Specialization Consistency", "md_docs_llm_code_review_guide.html#autotoc_md225", [
          [ "1. API Surface Parity", "md_docs_llm_code_review_guide.html#autotoc_md226", null ],
          [ "2. Dangling Prevention", "md_docs_llm_code_review_guide.html#autotoc_md227", null ],
          [ "3. Storage Layout", "md_docs_llm_code_review_guide.html#autotoc_md228", null ],
          [ "4. Monadic Value Categories", "md_docs_llm_code_review_guide.html#autotoc_md229", null ]
        ] ],
        [ "Phase 4: Cross-Cutting Checks", "md_docs_llm_code_review_guide.html#autotoc_md230", [
          [ "constexpr Correctness", "md_docs_llm_code_review_guide.html#autotoc_md231", null ],
          [ "Trivial Special Member Functions", "md_docs_llm_code_review_guide.html#autotoc_md232", null ],
          [ "Hardened Preconditions", "md_docs_llm_code_review_guide.html#autotoc_md233", null ],
          [ "Value Category in Converting Operations (deref-then-move anti-pattern)", "md_docs_llm_code_review_guide.html#autotoc_md234", null ]
        ] ]
      ] ],
      [ "Known Issues to Confirm or Refute", "md_docs_llm_code_review_guide.html#autotoc_md236", null ],
      [ "Output Format", "md_docs_llm_code_review_guide.html#autotoc_md238", null ]
    ] ],
    [ "Own, lend, give: a model for reference wrappers", "md_docs_own_lend_give.html", [
      [ "Why a model", "md_docs_own_lend_give.html#autotoc_md240", null ],
      [ "The sum reading", "md_docs_own_lend_give.html#autotoc_md241", null ],
      [ "Three operations", "md_docs_own_lend_give.html#autotoc_md242", null ],
      [ "One mechanism: ask the accessor", "md_docs_own_lend_give.html#autotoc_md243", null ],
      [ "What the language can say", "md_docs_own_lend_give.html#autotoc_md244", null ],
      [ "What a lender warrants", "md_docs_own_lend_give.html#autotoc_md245", [
        [ "What owns", "md_docs_own_lend_give.html#autotoc_md246", null ],
        [ "Two facts, kept apart", "md_docs_own_lend_give.html#autotoc_md247", null ],
        [ "A lender passes on only what it was granted", "md_docs_own_lend_give.html#autotoc_md248", null ],
        [ "The accounting", "md_docs_own_lend_give.html#autotoc_md249", null ],
        [ "What the Lean model says of it", "md_docs_own_lend_give.html#autotoc_md250", null ],
        [ "Values and places", "md_docs_own_lend_give.html#autotoc_md251", null ],
        [ "State and time", "md_docs_own_lend_give.html#autotoc_md252", null ],
        [ "Which types need the model", "md_docs_own_lend_give.html#autotoc_md253", null ]
      ] ],
      [ "The lend, as a law", "md_docs_own_lend_give.html#autotoc_md254", null ],
      [ "Where <tt>expected</tt> is not a sum", "md_docs_own_lend_give.html#autotoc_md255", [
        [ "The bias and the injection", "md_docs_own_lend_give.html#autotoc_md256", null ],
        [ "The exit by exception", "md_docs_own_lend_give.html#autotoc_md257", null ],
        [ "Direction", "md_docs_own_lend_give.html#autotoc_md258", null ]
      ] ],
      [ "Unit", "md_docs_own_lend_give.html#autotoc_md259", null ],
      [ "Sums and products", "md_docs_own_lend_give.html#autotoc_md260", null ],
      [ "<tt>variant</tt>", "md_docs_own_lend_give.html#autotoc_md261", null ],
      [ "Instances already in the library", "md_docs_own_lend_give.html#autotoc_md262", null ],
      [ "For a typeclass", "md_docs_own_lend_give.html#autotoc_md263", null ],
      [ "Where the model came from", "md_docs_own_lend_give.html#autotoc_md264", null ],
      [ "The rules, from the model", "md_docs_own_lend_give.html#autotoc_md265", null ],
      [ "Open points", "md_docs_own_lend_give.html#autotoc_md266", null ],
      [ "Evidence", "md_docs_own_lend_give.html#autotoc_md267", null ],
      [ "Revisions", "md_docs_own_lend_give.html#autotoc_md268", null ]
    ] ],
    [ "Plan: extract-xfail-compile", "md_docs_plan_extract_xfail_compile.html", [
      [ "Goal", "md_docs_plan_extract_xfail_compile.html#autotoc_md271", null ],
      [ "What exists today", "md_docs_plan_extract_xfail_compile.html#autotoc_md272", [
        [ "In <tt>beman.expected</tt>", "md_docs_plan_extract_xfail_compile.html#autotoc_md273", null ],
        [ "In <tt>beman.optional</tt>", "md_docs_plan_extract_xfail_compile.html#autotoc_md274", null ],
        [ "In <tt>infra</tt>", "md_docs_plan_extract_xfail_compile.html#autotoc_md275", null ]
      ] ],
      [ "Proposed interface", "md_docs_plan_extract_xfail_compile.html#autotoc_md276", null ],
      [ "Stages", "md_docs_plan_extract_xfail_compile.html#autotoc_md277", [
        [ "Stage 1 — @ref module-in-project \"module-in-project\"", "md_docs_plan_extract_xfail_compile.html#autotoc_md278", null ],
        [ "Stage 2 — @ref driver-script \"driver-script\"", "md_docs_plan_extract_xfail_compile.html#autotoc_md279", null ],
        [ "Stage 3 — @ref expect-in-source \"expect-in-source\"", "md_docs_plan_extract_xfail_compile.html#autotoc_md280", null ],
        [ "Stage 4 — @ref infra-pr \"infra-pr\"", "md_docs_plan_extract_xfail_compile.html#autotoc_md281", null ],
        [ "Stage 5 — @ref adopt-pin \"adopt-pin\"", "md_docs_plan_extract_xfail_compile.html#autotoc_md282", null ]
      ] ],
      [ "Decisions", "md_docs_plan_extract_xfail_compile.html#autotoc_md283", [
        [ "module-name", "md_docs_plan_extract_xfail_compile.html#autotoc_md284", null ],
        [ "argument-shape", "md_docs_plan_extract_xfail_compile.html#autotoc_md285", null ],
        [ "build-mechanism", "md_docs_plan_extract_xfail_compile.html#autotoc_md286", null ],
        [ "failure-detection", "md_docs_plan_extract_xfail_compile.html#autotoc_md287", null ],
        [ "expect-authority", "md_docs_plan_extract_xfail_compile.html#autotoc_md288", null ],
        [ "concurrent-nested-builds", "md_docs_plan_extract_xfail_compile.html#autotoc_md289", null ],
        [ "target-naming", "md_docs_plan_extract_xfail_compile.html#autotoc_md290", null ],
        [ "staging-path", "md_docs_plan_extract_xfail_compile.html#autotoc_md291", null ],
        [ "infra-self-test", "md_docs_plan_extract_xfail_compile.html#autotoc_md292", null ],
        [ "find-package-form", "md_docs_plan_extract_xfail_compile.html#autotoc_md293", null ]
      ] ],
      [ "Files touched", "md_docs_plan_extract_xfail_compile.html#autotoc_md294", null ],
      [ "Out of scope", "md_docs_plan_extract_xfail_compile.html#autotoc_md295", null ]
    ] ],
    [ "Fix: PR #57 Review Corrections", "md_docs_plan_fix_review_corrections.html", [
      [ "Goal", "md_docs_plan_fix_review_corrections.html#autotoc_md298", null ],
      [ "Changes", "md_docs_plan_fix_review_corrections.html#autotoc_md299", [
        [ "expected.hpp", "md_docs_plan_fix_review_corrections.html#autotoc_md300", null ],
        [ "New test files", "md_docs_plan_fix_review_corrections.html#autotoc_md301", null ],
        [ "CMakeLists.txt", "md_docs_plan_fix_review_corrections.html#autotoc_md302", null ]
      ] ],
      [ "Verification", "md_docs_plan_fix_review_corrections.html#autotoc_md303", null ]
    ] ],
    [ "Handoff: After Step 7 (expected<T&, E> Complete)", "md_docs_plan_handoff_next.html", [
      [ "What Was Done", "md_docs_plan_handoff_next.html#autotoc_md305", [
        [ "Changes in Step 7", "md_docs_plan_handoff_next.html#autotoc_md306", null ],
        [ "Test count", "md_docs_plan_handoff_next.html#autotoc_md307", null ]
      ] ],
      [ "Build Commands", "md_docs_plan_handoff_next.html#autotoc_md308", null ],
      [ "Step 7 Checklist", "md_docs_plan_handoff_next.html#autotoc_md309", null ],
      [ "What Comes Next", "md_docs_plan_handoff_next.html#autotoc_md310", [
        [ "Key differences from Step 7", "md_docs_plan_handoff_next.html#autotoc_md311", null ]
      ] ],
      [ "Upstream Merge (2026-06-02)", "md_docs_plan_handoff_next.html#autotoc_md312", null ]
    ] ],
    [ "Handoff: Current State", "md_docs_plan_handoff.html", [
      [ "Repository", "md_docs_plan_handoff.html#autotoc_md314", null ],
      [ "Working Branch", "md_docs_plan_handoff.html#autotoc_md315", null ],
      [ "Current State", "md_docs_plan_handoff.html#autotoc_md316", [
        [ "Key Files", "md_docs_plan_handoff.html#autotoc_md317", null ],
        [ "Step 10 Design Notes", "md_docs_plan_handoff.html#autotoc_md318", null ],
        [ "Build System", "md_docs_plan_handoff.html#autotoc_md319", null ],
        [ "Coding Rules", "md_docs_plan_handoff.html#autotoc_md320", null ],
        [ "Reference Implementation", "md_docs_plan_handoff.html#autotoc_md321", null ]
      ] ],
      [ "Plan", "md_docs_plan_handoff.html#autotoc_md322", null ],
      [ "What Comes Next", "md_docs_plan_handoff.html#autotoc_md323", null ]
    ] ],
    [ "Plan: Implement expected<T&, E> and expected<T, E&> Reference Specializations", "md_docs_plan_index.html", [
      [ "Proposal", "md_docs_plan_index.html#autotoc_md325", null ],
      [ "Reference Materials", "md_docs_plan_index.html#autotoc_md326", null ],
      [ "Phase Overview", "md_docs_plan_index.html#autotoc_md327", null ],
      [ "Standing Conventions", "md_docs_plan_index.html#autotoc_md328", [
        [ "Code", "md_docs_plan_index.html#autotoc_md329", null ],
        [ "Testing", "md_docs_plan_index.html#autotoc_md330", null ]
      ] ],
      [ "Step Details", "md_docs_plan_index.html#autotoc_md331", null ],
      [ "Checklist", "md_docs_plan_index.html#autotoc_md332", null ]
    ] ],
    [ "Plan: reference-parity", "md_docs_plan_reference_parity.html", [
      [ "Goal", "md_docs_plan_reference_parity.html#autotoc_md335", null ],
      [ "Where things stand", "md_docs_plan_reference_parity.html#autotoc_md336", null ],
      [ "The rules", "md_docs_plan_reference_parity.html#autotoc_md338", null ],
      [ "Decisions", "md_docs_plan_reference_parity.html#autotoc_md340", [
        [ "alternatives", "md_docs_plan_reference_parity.html#autotoc_md341", null ],
        [ "borrow-error", "md_docs_plan_reference_parity.html#autotoc_md342", null ],
        [ "sub-lend", "md_docs_plan_reference_parity.html#autotoc_md343", null ],
        [ "error-on-borrow", "md_docs_plan_reference_parity.html#autotoc_md344", null ],
        [ "rvalue-owning-source", "md_docs_plan_reference_parity.html#autotoc_md345", null ],
        [ "injection-payload", "md_docs_plan_reference_parity.html#autotoc_md346", null ],
        [ "thrown-error", "md_docs_plan_reference_parity.html#autotoc_md347", null ],
        [ "error-storage", "md_docs_plan_reference_parity.html#autotoc_md348", null ],
        [ "noexcept-scope", "md_docs_plan_reference_parity.html#autotoc_md349", null ],
        [ "eq-constraints", "md_docs_plan_reference_parity.html#autotoc_md350", null ]
      ] ],
      [ "Stages", "md_docs_plan_reference_parity.html#autotoc_md352", [
        [ "Stage 1: <a id=\"eq\"></a>eq", "md_docs_plan_reference_parity.html#autotoc_md353", null ],
        [ "Stage 2: <a id=\"rules\"></a>rules", "md_docs_plan_reference_parity.html#autotoc_md354", null ],
        [ "Stage 3: <a id=\"probe\"></a>probe", "md_docs_plan_reference_parity.html#autotoc_md355", null ],
        [ "Stage 4: <a id=\"noexcept\"></a>noexcept", "md_docs_plan_reference_parity.html#autotoc_md356", null ],
        [ "Stage 5: <a id=\"holder\"></a>holder", "md_docs_plan_reference_parity.html#autotoc_md357", null ],
        [ "Stage 6: <a id=\"borrow\"></a>borrow", "md_docs_plan_reference_parity.html#autotoc_md358", null ],
        [ "Stage 7: <a id=\"wording\"></a>wording", "md_docs_plan_reference_parity.html#autotoc_md359", null ],
        [ "Stage 8: <a id=\"upstream\"></a>upstream", "md_docs_plan_reference_parity.html#autotoc_md360", null ]
      ] ],
      [ "Order and pull requests", "md_docs_plan_reference_parity.html#autotoc_md361", null ],
      [ "Lean check", "md_docs_plan_reference_parity.html#autotoc_md362", null ],
      [ "Out of scope", "md_docs_plan_reference_parity.html#autotoc_md363", null ],
      [ "Review findings", "md_docs_plan_reference_parity.html#autotoc_md364", [
        [ "The deletion test does not see an xvalue", "md_docs_plan_reference_parity.html#autotoc_md365", null ],
        [ "Attribution trailers in <tt>59c6675</tt>", "md_docs_plan_reference_parity.html#autotoc_md366", null ]
      ] ],
      [ "Revisions", "md_docs_plan_reference_parity.html#autotoc_md367", null ]
    ] ],
    [ "Review Remediation Plan", "md_docs_plan_review_remediation_2026_09_02.html", [
      [ "Objective", "md_docs_plan_review_remediation_2026_09_02.html#autotoc_md369", null ],
      [ "Implementation", "md_docs_plan_review_remediation_2026_09_02.html#autotoc_md370", null ],
      [ "Proposal and Citations", "md_docs_plan_review_remediation_2026_09_02.html#autotoc_md371", null ],
      [ "Documentation and Infrastructure", "md_docs_plan_review_remediation_2026_09_02.html#autotoc_md372", null ],
      [ "Tests and Acceptance Criteria", "md_docs_plan_review_remediation_2026_09_02.html#autotoc_md373", null ],
      [ "Public Interface Effects", "md_docs_plan_review_remediation_2026_09_02.html#autotoc_md374", null ]
    ] ],
    [ "Plan: specgen-catchup", "md_docs_plan_specgen_catchup.html", [
      [ "Goal", "md_docs_plan_specgen_catchup.html#autotoc_md377", null ],
      [ "Where this stands with specgen 0.47.0", "md_docs_plan_specgen_catchup.html#autotoc_md378", [
        [ "What specgen gained, and what it does here", "md_docs_plan_specgen_catchup.html#autotoc_md379", null ],
        [ "Tried on a scratch copy of the headers", "md_docs_plan_specgen_catchup.html#autotoc_md380", null ]
      ] ],
      [ "What exists today", "md_docs_plan_specgen_catchup.html#autotoc_md381", [
        [ "The gap to the paper, measured", "md_docs_plan_specgen_catchup.html#autotoc_md382", null ],
        [ "The gap to the working draft, measured", "md_docs_plan_specgen_catchup.html#autotoc_md383", null ],
        [ "What validation reports", "md_docs_plan_specgen_catchup.html#autotoc_md384", null ],
        [ "Whether it compiles", "md_docs_plan_specgen_catchup.html#autotoc_md385", null ],
        [ "What the API site makes of the docblocks", "md_docs_plan_specgen_catchup.html#autotoc_md386", null ],
        [ "Stand-ins for what specgen could not do", "md_docs_plan_specgen_catchup.html#autotoc_md387", null ]
      ] ]
    ] ],
    [ "Step 1: Implement unexpected<E>", "md_docs_plan_step1_unexpected.html", [
      [ "Goal", "md_docs_plan_step1_unexpected.html#autotoc_md390", null ],
      [ "Context for Executing Agent", "md_docs_plan_step1_unexpected.html#autotoc_md391", [
        [ "Key files", "md_docs_plan_step1_unexpected.html#autotoc_md392", null ],
        [ "Standard reference", "md_docs_plan_step1_unexpected.html#autotoc_md393", null ],
        [ "Constraints on the converting constructor", "md_docs_plan_step1_unexpected.html#autotoc_md394", null ],
        [ "Constraints on E", "md_docs_plan_step1_unexpected.html#autotoc_md395", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step1_unexpected.html#autotoc_md396", null ],
      [ "Procedure", "md_docs_plan_step1_unexpected.html#autotoc_md397", null ],
      [ "Verification", "md_docs_plan_step1_unexpected.html#autotoc_md398", null ],
      [ "Handoff to Step 2", "md_docs_plan_step1_unexpected.html#autotoc_md399", null ]
    ] ],
    [ "Step 10: Implement expected<void, E&> Specialization", "md_docs_plan_step10_expected_void_ref_e.html", [
      [ "Goal", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md402", null ],
      [ "Context for Executing Agent", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md403", [
        [ "Storage model", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md404", null ],
        [ "Key properties", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md405", null ],
        [ "Constructors", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md406", null ],
        [ "Assignment", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md407", null ],
        [ "Observers", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md408", null ],
        [ "Monadic operations", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md409", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md410", null ],
      [ "Procedure", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md411", null ],
      [ "Verification", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md412", null ],
      [ "Completion", "md_docs_plan_step10_expected_void_ref_e.html#autotoc_md413", null ]
    ] ],
    [ "Step 2: Implement bad_expected_access", "md_docs_plan_step2_bad_expected_access.html", [
      [ "Goal", "md_docs_plan_step2_bad_expected_access.html#autotoc_md416", null ],
      [ "Context for Executing Agent", "md_docs_plan_step2_bad_expected_access.html#autotoc_md417", [
        [ "Key files", "md_docs_plan_step2_bad_expected_access.html#autotoc_md418", null ],
        [ "Standard reference", "md_docs_plan_step2_bad_expected_access.html#autotoc_md419", null ],
        [ "Notes", "md_docs_plan_step2_bad_expected_access.html#autotoc_md420", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step2_bad_expected_access.html#autotoc_md421", null ],
      [ "Procedure", "md_docs_plan_step2_bad_expected_access.html#autotoc_md422", null ],
      [ "Verification", "md_docs_plan_step2_bad_expected_access.html#autotoc_md423", null ],
      [ "Handoff to Step 3", "md_docs_plan_step2_bad_expected_access.html#autotoc_md424", null ]
    ] ],
    [ "Step 3: Implement expected<T, E> Primary Template", "md_docs_plan_step3_expected_primary.html", [
      [ "Goal", "md_docs_plan_step3_expected_primary.html#autotoc_md427", null ],
      [ "Context for Executing Agent", "md_docs_plan_step3_expected_primary.html#autotoc_md428", [
        [ "Key files", "md_docs_plan_step3_expected_primary.html#autotoc_md429", null ],
        [ "Standard reference (non-monadic subset)", "md_docs_plan_step3_expected_primary.html#autotoc_md430", null ],
        [ "Storage", "md_docs_plan_step3_expected_primary.html#autotoc_md431", null ],
        [ "Constraints", "md_docs_plan_step3_expected_primary.html#autotoc_md432", null ],
        [ "Exception safety in assignment", "md_docs_plan_step3_expected_primary.html#autotoc_md433", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step3_expected_primary.html#autotoc_md434", null ],
      [ "Procedure", "md_docs_plan_step3_expected_primary.html#autotoc_md435", null ],
      [ "Verification", "md_docs_plan_step3_expected_primary.html#autotoc_md436", null ],
      [ "Handoff to Step 4", "md_docs_plan_step3_expected_primary.html#autotoc_md437", null ]
    ] ],
    [ "Step 4: Implement expected<void, E> Specialization", "md_docs_plan_step4_expected_void.html", [
      [ "Goal", "md_docs_plan_step4_expected_void.html#autotoc_md440", null ],
      [ "Context for Executing Agent", "md_docs_plan_step4_expected_void.html#autotoc_md441", [
        [ "Key differences from primary template", "md_docs_plan_step4_expected_void.html#autotoc_md442", null ],
        [ "Constructors [expected.void.cons]", "md_docs_plan_step4_expected_void.html#autotoc_md443", null ],
        [ "Storage", "md_docs_plan_step4_expected_void.html#autotoc_md444", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step4_expected_void.html#autotoc_md445", null ],
      [ "Procedure", "md_docs_plan_step4_expected_void.html#autotoc_md446", null ],
      [ "Verification", "md_docs_plan_step4_expected_void.html#autotoc_md447", null ],
      [ "Handoff to Step 5", "md_docs_plan_step4_expected_void.html#autotoc_md448", null ]
    ] ],
    [ "Step 5: Monadic Operations for expected<T, E>", "md_docs_plan_step5_expected_primary_monadic.html", [
      [ "Goal", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md451", null ],
      [ "Context for Executing Agent", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md452", [
        [ "Monadic operations overview", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md453", null ],
        [ "Key constraints per [expected.object.monadic]", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md454", null ],
        [ "Ref-qualification pattern", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md455", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md456", null ],
      [ "Procedure", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md457", null ],
      [ "Verification", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md458", null ],
      [ "Handoff to Step 6", "md_docs_plan_step5_expected_primary_monadic.html#autotoc_md459", null ]
    ] ],
    [ "Step 6: Monadic Operations for expected<void, E>", "md_docs_plan_step6_expected_void_monadic.html", [
      [ "Goal", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md462", null ],
      [ "Context for Executing Agent", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md463", [
        [ "Differences from primary template monadic ops", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md464", null ],
        [ "Constraints per [expected.void.monadic]", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md465", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md466", null ],
      [ "Procedure", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md467", null ],
      [ "Verification", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md468", null ],
      [ "Handoff to Step 7", "md_docs_plan_step6_expected_void_monadic.html#autotoc_md469", null ]
    ] ],
    [ "Step 7: Implement expected<T&, E> Reference Specialization", "md_docs_plan_step7_expected_ref_t.html", [
      [ "Goal", "md_docs_plan_step7_expected_ref_t.html#autotoc_md472", null ],
      [ "Context for Executing Agent", "md_docs_plan_step7_expected_ref_t.html#autotoc_md473", [
        [ "Design principles (from optional<T&>)", "md_docs_plan_step7_expected_ref_t.html#autotoc_md474", null ],
        [ "Storage model", "md_docs_plan_step7_expected_ref_t.html#autotoc_md475", null ],
        [ "Reference binding helper", "md_docs_plan_step7_expected_ref_t.html#autotoc_md476", null ],
        [ "Constructors", "md_docs_plan_step7_expected_ref_t.html#autotoc_md477", null ],
        [ "Assignment (rebind semantics)", "md_docs_plan_step7_expected_ref_t.html#autotoc_md478", null ],
        [ "Observers", "md_docs_plan_step7_expected_ref_t.html#autotoc_md479", null ],
        [ "Monadic operations", "md_docs_plan_step7_expected_ref_t.html#autotoc_md480", null ],
        [ "reference_constructs_from_temporary_v", "md_docs_plan_step7_expected_ref_t.html#autotoc_md481", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step7_expected_ref_t.html#autotoc_md482", null ],
      [ "Procedure", "md_docs_plan_step7_expected_ref_t.html#autotoc_md483", null ],
      [ "Verification", "md_docs_plan_step7_expected_ref_t.html#autotoc_md484", null ],
      [ "Handoff to Step 8", "md_docs_plan_step7_expected_ref_t.html#autotoc_md485", null ]
    ] ],
    [ "Step 8: Implement expected<T, E&> Error-Reference Specialization", "md_docs_plan_step8_expected_ref_e.html", [
      [ "Goal", "md_docs_plan_step8_expected_ref_e.html#autotoc_md488", null ],
      [ "Context for Executing Agent", "md_docs_plan_step8_expected_ref_e.html#autotoc_md489", [
        [ "Storage model", "md_docs_plan_step8_expected_ref_e.html#autotoc_md490", null ],
        [ "Design principles", "md_docs_plan_step8_expected_ref_e.html#autotoc_md491", null ],
        [ "Constructors", "md_docs_plan_step8_expected_ref_e.html#autotoc_md492", null ],
        [ "Assignment (rebind on error side)", "md_docs_plan_step8_expected_ref_e.html#autotoc_md493", null ],
        [ "Observers", "md_docs_plan_step8_expected_ref_e.html#autotoc_md494", null ],
        [ "Monadic operations", "md_docs_plan_step8_expected_ref_e.html#autotoc_md495", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step8_expected_ref_e.html#autotoc_md496", null ],
      [ "Procedure", "md_docs_plan_step8_expected_ref_e.html#autotoc_md497", null ],
      [ "Verification", "md_docs_plan_step8_expected_ref_e.html#autotoc_md498", null ],
      [ "Handoff to Step 9", "md_docs_plan_step8_expected_ref_e.html#autotoc_md499", null ]
    ] ],
    [ "Step 9: Implement expected<T&, E&> Both-Reference Specialization", "md_docs_plan_step9_expected_ref_both.html", [
      [ "Goal", "md_docs_plan_step9_expected_ref_both.html#autotoc_md502", null ],
      [ "Context for Executing Agent", "md_docs_plan_step9_expected_ref_both.html#autotoc_md503", [
        [ "Storage model", "md_docs_plan_step9_expected_ref_both.html#autotoc_md504", null ],
        [ "Key properties", "md_docs_plan_step9_expected_ref_both.html#autotoc_md505", null ],
        [ "Constructors", "md_docs_plan_step9_expected_ref_both.html#autotoc_md506", null ],
        [ "Assignment", "md_docs_plan_step9_expected_ref_both.html#autotoc_md507", null ],
        [ "Observers", "md_docs_plan_step9_expected_ref_both.html#autotoc_md508", null ],
        [ "Monadic operations", "md_docs_plan_step9_expected_ref_both.html#autotoc_md509", null ]
      ] ],
      [ "Deliverables", "md_docs_plan_step9_expected_ref_both.html#autotoc_md510", null ],
      [ "Procedure", "md_docs_plan_step9_expected_ref_both.html#autotoc_md511", null ],
      [ "Verification", "md_docs_plan_step9_expected_ref_both.html#autotoc_md512", null ],
      [ "Handoff to Step 10", "md_docs_plan_step9_expected_ref_both.html#autotoc_md513", null ]
    ] ],
    [ "Test Plan Overview — beman::expected", "md_docs_plan_tests_overview.html", [
      [ "Test Framework", "md_docs_plan_tests_overview.html#autotoc_md516", null ],
      [ "Standard Testing Conventions", "md_docs_plan_tests_overview.html#autotoc_md518", [
        [ "1. Header idempotence", "md_docs_plan_tests_overview.html#autotoc_md519", null ],
        [ "2. Three tiers of negative testing", "md_docs_plan_tests_overview.html#autotoc_md520", null ],
        [ "3. Negative compile test pattern", "md_docs_plan_tests_overview.html#autotoc_md521", [
          [ "Source file format", "md_docs_plan_tests_overview.html#autotoc_md522", null ],
          [ "CMakeLists pattern", "md_docs_plan_tests_overview.html#autotoc_md523", null ]
        ] ],
        [ "4. Type-trait / static_assert tests", "md_docs_plan_tests_overview.html#autotoc_md524", null ],
        [ "5. Hardened precondition tests", "md_docs_plan_tests_overview.html#autotoc_md525", null ]
      ] ],
      [ "Files per Step", "md_docs_plan_tests_overview.html#autotoc_md527", [
        [ "6. Constraint and mandate coverage requirement", "md_docs_plan_tests_overview.html#autotoc_md528", [
          [ "How to cover each kind:", "md_docs_plan_tests_overview.html#autotoc_md529", null ],
          [ "What to cover for each step:", "md_docs_plan_tests_overview.html#autotoc_md530", null ],
          [ "Naming convention:", "md_docs_plan_tests_overview.html#autotoc_md531", null ]
        ] ]
      ] ],
      [ "Standard Reference Summary", "md_docs_plan_tests_overview.html#autotoc_md533", null ],
      [ "CMakeLists Structure", "md_docs_plan_tests_overview.html#autotoc_md535", null ]
    ] ],
    [ "Test Plan: Step 1 — unexpected<E>", "md_docs_plan_tests_step1.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step1.html#autotoc_md538", null ],
      [ "Testable Statements from the Standard", "md_docs_plan_tests_step1.html#autotoc_md540", [
        [ "[expected.un.general] para 2 — ill-formed instantiations", "md_docs_plan_tests_step1.html#autotoc_md541", null ],
        [ "[expected.un.cons] — constructors", "md_docs_plan_tests_step1.html#autotoc_md542", null ],
        [ "[expected.un.obs] — observers", "md_docs_plan_tests_step1.html#autotoc_md543", null ],
        [ "[expected.un.swap] — swap", "md_docs_plan_tests_step1.html#autotoc_md544", null ],
        [ "[expected.un.eq] — equality", "md_docs_plan_tests_step1.html#autotoc_md545", null ]
      ] ],
      [ "Test Outline", "md_docs_plan_tests_step1.html#autotoc_md547", [
        [ "Normal (positive) tests", "md_docs_plan_tests_step1.html#autotoc_md548", null ],
        [ "Constraint / type-trait tests (in normal test file)", "md_docs_plan_tests_step1.html#autotoc_md549", null ]
      ] ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step1.html#autotoc_md551", [
        [ "<tt>unexpected_array_fail.cpp</tt>", "md_docs_plan_tests_step1.html#autotoc_md552", null ],
        [ "<tt>unexpected_cvref_fail.cpp</tt>", "md_docs_plan_tests_step1.html#autotoc_md553", null ],
        [ "<tt>unexpected_self_fail.cpp</tt>", "md_docs_plan_tests_step1.html#autotoc_md554", null ],
        [ "<tt>unexpected_swap_nonswappable_fail.cpp</tt>", "md_docs_plan_tests_step1.html#autotoc_md555", null ]
      ] ],
      [ "CMakeLists additions", "md_docs_plan_tests_step1.html#autotoc_md557", null ]
    ] ],
    [ "Test Plan: Step 10 — expected<void, E&> Void+Error-Reference Specialization", "md_docs_plan_tests_step10.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step10.html#autotoc_md560", null ],
      [ "Type-Level Tests (static_assert)", "md_docs_plan_tests_step10.html#autotoc_md562", null ],
      [ "Test Outline", "md_docs_plan_tests_step10.html#autotoc_md564", null ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step10.html#autotoc_md566", [
        [ "<tt>expected_void_ref_e_temporary_fail.cpp</tt>", "md_docs_plan_tests_step10.html#autotoc_md567", null ],
        [ "<tt>expected_void_ref_e_const_lvalue_fail.cpp</tt>", "md_docs_plan_tests_step10.html#autotoc_md568", null ],
        [ "<tt>expected_void_ref_e_no_value_or_fail.cpp</tt>", "md_docs_plan_tests_step10.html#autotoc_md569", null ]
      ] ],
      [ "CMakeLists additions", "md_docs_plan_tests_step10.html#autotoc_md571", null ]
    ] ],
    [ "Test Plan: Step 2 — bad_expected_access<E>", "md_docs_plan_tests_step2.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step2.html#autotoc_md574", null ],
      [ "Testable Statements from the Standard", "md_docs_plan_tests_step2.html#autotoc_md576", [
        [ "[expected.bad.void] — base specialization", "md_docs_plan_tests_step2.html#autotoc_md577", null ],
        [ "[expected.bad] — primary template", "md_docs_plan_tests_step2.html#autotoc_md578", null ]
      ] ],
      [ "Test Outline", "md_docs_plan_tests_step2.html#autotoc_md580", null ],
      [ "Return value conventions", "md_docs_plan_tests_step2.html#autotoc_md582", null ],
      [ "No negative compile tests", "md_docs_plan_tests_step2.html#autotoc_md584", null ]
    ] ],
    [ "Test Plan: Step 3 — expected<T, E> Primary Template", "md_docs_plan_tests_step3.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step3.html#autotoc_md587", null ],
      [ "Ill-Formed Instantiations [expected.object.general] para 2–3", "md_docs_plan_tests_step3.html#autotoc_md589", null ],
      [ "Constructors [expected.object.cons]", "md_docs_plan_tests_step3.html#autotoc_md591", [
        [ "Default constructor", "md_docs_plan_tests_step3.html#autotoc_md592", null ],
        [ "Copy constructor", "md_docs_plan_tests_step3.html#autotoc_md593", null ],
        [ "Move constructor", "md_docs_plan_tests_step3.html#autotoc_md594", null ],
        [ "Converting constructor from expected<U, G>", "md_docs_plan_tests_step3.html#autotoc_md595", null ],
        [ "Converting constructor from value U&&", "md_docs_plan_tests_step3.html#autotoc_md596", null ],
        [ "Constructors from unexpected<G>", "md_docs_plan_tests_step3.html#autotoc_md597", null ],
        [ "In-place constructors", "md_docs_plan_tests_step3.html#autotoc_md598", null ]
      ] ],
      [ "Destructor [expected.object.dtor]", "md_docs_plan_tests_step3.html#autotoc_md600", null ],
      [ "Assignment [expected.object.assign]", "md_docs_plan_tests_step3.html#autotoc_md602", [
        [ "Copy assignment", "md_docs_plan_tests_step3.html#autotoc_md603", null ],
        [ "Move assignment", "md_docs_plan_tests_step3.html#autotoc_md604", null ],
        [ "Assign from value U&&", "md_docs_plan_tests_step3.html#autotoc_md605", null ],
        [ "Assign from unexpected<G>", "md_docs_plan_tests_step3.html#autotoc_md606", null ]
      ] ],
      [ "Emplace [expected.object.assign] para 18–21", "md_docs_plan_tests_step3.html#autotoc_md608", null ],
      [ "Swap [expected.object.swap]", "md_docs_plan_tests_step3.html#autotoc_md610", null ],
      [ "Observers [expected.object.obs]", "md_docs_plan_tests_step3.html#autotoc_md612", [
        [ "operator->() — Hardened precondition: has_value()", "md_docs_plan_tests_step3.html#autotoc_md613", null ],
        [ "operator*() — Hardened precondition: has_value()", "md_docs_plan_tests_step3.html#autotoc_md614", null ],
        [ "has_value() / operator bool()", "md_docs_plan_tests_step3.html#autotoc_md615", null ],
        [ "value() — throws bad_expected_access when empty", "md_docs_plan_tests_step3.html#autotoc_md616", null ],
        [ "error() — Hardened precondition: !has_value()", "md_docs_plan_tests_step3.html#autotoc_md617", null ],
        [ "value_or()", "md_docs_plan_tests_step3.html#autotoc_md618", null ],
        [ "error_or()", "md_docs_plan_tests_step3.html#autotoc_md619", null ]
      ] ],
      [ "Equality Operators [expected.object.eq]", "md_docs_plan_tests_step3.html#autotoc_md621", [
        [ "expected == expected (T2 not void)", "md_docs_plan_tests_step3.html#autotoc_md622", null ],
        [ "expected == T2 (comparison with value)", "md_docs_plan_tests_step3.html#autotoc_md623", null ],
        [ "expected == unexpected<E2>", "md_docs_plan_tests_step3.html#autotoc_md624", null ]
      ] ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step3.html#autotoc_md626", [
        [ "<tt>expected_t_ref_fail.cpp</tt>", "md_docs_plan_tests_step3.html#autotoc_md627", null ],
        [ "<tt>expected_e_ref_fail.cpp</tt>", "md_docs_plan_tests_step3.html#autotoc_md628", null ],
        [ "<tt>expected_t_array_fail.cpp</tt>", "md_docs_plan_tests_step3.html#autotoc_md629", null ],
        [ "<tt>expected_value_mandate_fail.cpp</tt>", "md_docs_plan_tests_step3.html#autotoc_md630", null ],
        [ "<tt>expected_emplace_throwing_fail.cpp</tt>", "md_docs_plan_tests_step3.html#autotoc_md631", null ]
      ] ]
    ] ],
    [ "Test Plan: Step 4 — expected<void, E> Specialization", "md_docs_plan_tests_step4.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step4.html#autotoc_md634", null ],
      [ "Ill-Formed Instantiations [expected.void.general] para 2", "md_docs_plan_tests_step4.html#autotoc_md636", null ],
      [ "Constructors [expected.void.cons]", "md_docs_plan_tests_step4.html#autotoc_md638", [
        [ "Default constructor", "md_docs_plan_tests_step4.html#autotoc_md639", null ],
        [ "Copy constructor", "md_docs_plan_tests_step4.html#autotoc_md640", null ],
        [ "Move constructor", "md_docs_plan_tests_step4.html#autotoc_md641", null ],
        [ "Converting constructor from expected<U, G> (void case)", "md_docs_plan_tests_step4.html#autotoc_md642", null ],
        [ "Constructors from unexpected<G>", "md_docs_plan_tests_step4.html#autotoc_md643", null ],
        [ "in_place_t constructor", "md_docs_plan_tests_step4.html#autotoc_md644", null ],
        [ "unexpect_t constructors", "md_docs_plan_tests_step4.html#autotoc_md645", null ]
      ] ],
      [ "Destructor [expected.void.dtor]", "md_docs_plan_tests_step4.html#autotoc_md647", null ],
      [ "Assignment [expected.void.assign]", "md_docs_plan_tests_step4.html#autotoc_md649", [
        [ "Copy assignment", "md_docs_plan_tests_step4.html#autotoc_md650", null ],
        [ "Move assignment", "md_docs_plan_tests_step4.html#autotoc_md651", null ],
        [ "Assign from unexpected<G>", "md_docs_plan_tests_step4.html#autotoc_md652", null ],
        [ "emplace()", "md_docs_plan_tests_step4.html#autotoc_md653", null ]
      ] ],
      [ "Swap [expected.void.swap]", "md_docs_plan_tests_step4.html#autotoc_md655", null ],
      [ "Observers [expected.void.obs]", "md_docs_plan_tests_step4.html#autotoc_md657", [
        [ "operator bool() / has_value()", "md_docs_plan_tests_step4.html#autotoc_md658", null ],
        [ "operator*() — void, noexcept, Hardened precondition: has_value()", "md_docs_plan_tests_step4.html#autotoc_md659", null ],
        [ "value() — returns void, throws when empty", "md_docs_plan_tests_step4.html#autotoc_md660", null ],
        [ "error() — Hardened precondition: !has_value()", "md_docs_plan_tests_step4.html#autotoc_md661", null ],
        [ "error_or()", "md_docs_plan_tests_step4.html#autotoc_md662", null ]
      ] ],
      [ "Equality Operators [expected.void.eq]", "md_docs_plan_tests_step4.html#autotoc_md664", [
        [ "expected<void> == expected<void, E2>", "md_docs_plan_tests_step4.html#autotoc_md665", null ],
        [ "expected<void> == unexpected<E2>", "md_docs_plan_tests_step4.html#autotoc_md666", null ]
      ] ],
      [ "No-value members (confirm absence)", "md_docs_plan_tests_step4.html#autotoc_md668", null ]
    ] ],
    [ "Test Plan: Step 5 — Monadic Operations for expected<T, E>", "md_docs_plan_tests_step5.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step5.html#autotoc_md671", null ],
      [ "and_then [expected.object.monadic] para 1–8", "md_docs_plan_tests_step5.html#autotoc_md673", [
        [ "<tt>and_then(F)</tt> — lvalue and const-lvalue overloads (para 1–4)", "md_docs_plan_tests_step5.html#autotoc_md674", null ],
        [ "<tt>and_then(F)</tt> — rvalue and const-rvalue overloads (para 5–8)", "md_docs_plan_tests_step5.html#autotoc_md675", null ]
      ] ],
      [ "or_else [expected.object.monadic] para 9–16", "md_docs_plan_tests_step5.html#autotoc_md677", null ],
      [ "transform [expected.object.monadic] para 17–24", "md_docs_plan_tests_step5.html#autotoc_md679", null ],
      [ "transform_error [expected.object.monadic] para 25–32", "md_docs_plan_tests_step5.html#autotoc_md681", null ],
      [ "Test Outline", "md_docs_plan_tests_step5.html#autotoc_md683", null ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step5.html#autotoc_md685", [
        [ "<tt>and_then_wrong_error_type_fail.cpp</tt>", "md_docs_plan_tests_step5.html#autotoc_md686", null ],
        [ "<tt>and_then_not_expected_fail.cpp</tt>", "md_docs_plan_tests_step5.html#autotoc_md687", null ],
        [ "<tt>or_else_wrong_value_type_fail.cpp</tt>", "md_docs_plan_tests_step5.html#autotoc_md688", null ],
        [ "<tt>transform_error_not_valid_unexpected_arg_fail.cpp</tt>", "md_docs_plan_tests_step5.html#autotoc_md689", null ]
      ] ]
    ] ],
    [ "Test Plan: Step 6 — Monadic Operations for expected<void, E>", "md_docs_plan_tests_step6.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step6.html#autotoc_md692", null ],
      [ "and_then [expected.void.monadic] para 1–8", "md_docs_plan_tests_step6.html#autotoc_md694", [
        [ "Lvalue overloads (para 1–4)", "md_docs_plan_tests_step6.html#autotoc_md695", null ],
        [ "Rvalue overloads (para 5–8)", "md_docs_plan_tests_step6.html#autotoc_md696", null ]
      ] ],
      [ "or_else [expected.void.monadic] para 9–14", "md_docs_plan_tests_step6.html#autotoc_md698", null ],
      [ "transform [expected.void.monadic] para 15–22", "md_docs_plan_tests_step6.html#autotoc_md700", null ],
      [ "transform_error [expected.void.monadic] para 23–28", "md_docs_plan_tests_step6.html#autotoc_md702", null ],
      [ "Test Outline", "md_docs_plan_tests_step6.html#autotoc_md704", null ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step6.html#autotoc_md706", [
        [ "<tt>void_and_then_wrong_error_type_fail.cpp</tt>", "md_docs_plan_tests_step6.html#autotoc_md707", null ],
        [ "<tt>void_or_else_wrong_value_type_fail.cpp</tt>", "md_docs_plan_tests_step6.html#autotoc_md708", null ]
      ] ]
    ] ],
    [ "Test Plan: Step 7 — expected<T&, E> Reference Specialization", "md_docs_plan_tests_step7.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step7.html#autotoc_md711", null ],
      [ "Type-Level Tests (static_assert)", "md_docs_plan_tests_step7.html#autotoc_md713", null ],
      [ "Test Outline", "md_docs_plan_tests_step7.html#autotoc_md715", null ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step7.html#autotoc_md717", [
        [ "<tt>expected_ref_temporary_fail.cpp</tt>", "md_docs_plan_tests_step7.html#autotoc_md718", null ],
        [ "<tt>expected_ref_no_default_fail.cpp</tt>", "md_docs_plan_tests_step7.html#autotoc_md719", null ],
        [ "<tt>expected_ref_inplace_value_fail.cpp</tt>", "md_docs_plan_tests_step7.html#autotoc_md720", null ]
      ] ],
      [ "CMakeLists additions", "md_docs_plan_tests_step7.html#autotoc_md722", null ]
    ] ],
    [ "Test Plan: Step 8 — expected<T, E&> Error-Reference Specialization", "md_docs_plan_tests_step8.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step8.html#autotoc_md725", null ],
      [ "Type-Level Tests (static_assert)", "md_docs_plan_tests_step8.html#autotoc_md727", null ],
      [ "Test Outline", "md_docs_plan_tests_step8.html#autotoc_md729", null ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step8.html#autotoc_md731", [
        [ "<tt>expected_ref_e_temporary_error_fail.cpp</tt>", "md_docs_plan_tests_step8.html#autotoc_md732", null ],
        [ "<tt>expected_ref_e_const_lvalue_assignment_fail.cpp</tt>", "md_docs_plan_tests_step8.html#autotoc_md733", null ]
      ] ]
    ] ],
    [ "Test Plan: Step 9 — expected<T&, E&> Both-Reference Specialization", "md_docs_plan_tests_step9.html", [
      [ "Testing Strategy", "md_docs_plan_tests_step9.html#autotoc_md736", null ],
      [ "Type-Level Tests (static_assert)", "md_docs_plan_tests_step9.html#autotoc_md738", null ],
      [ "Test Outline", "md_docs_plan_tests_step9.html#autotoc_md740", null ],
      [ "Negative Compile Tests", "md_docs_plan_tests_step9.html#autotoc_md742", [
        [ "<tt>expected_ref_both_temp_value_fail.cpp</tt>", "md_docs_plan_tests_step9.html#autotoc_md743", null ],
        [ "<tt>expected_ref_both_temp_error_fail.cpp</tt>", "md_docs_plan_tests_step9.html#autotoc_md744", null ],
        [ "<tt>expected_ref_both_no_default_fail.cpp</tt>", "md_docs_plan_tests_step9.html#autotoc_md745", null ]
      ] ]
    ] ],
    [ "Reference semantics: the rules a rebindable reference wrapper follows", "md_docs_reference_semantics.html", [
      [ "Vocabulary", "md_docs_reference_semantics.html#autotoc_md747", null ],
      [ "Summary", "md_docs_reference_semantics.html#autotoc_md748", null ],
      [ "R1. It is a handle", "md_docs_reference_semantics.html#autotoc_md749", null ],
      [ "R2. Access is shallow in <tt>const</tt> and in value category", "md_docs_reference_semantics.html#autotoc_md750", null ],
      [ "R3. No referent is a temporary", "md_docs_reference_semantics.html#autotoc_md751", null ],
      [ "R4. A lent alternative may borrow", "md_docs_reference_semantics.html#autotoc_md752", null ],
      [ "R5. Only an owner gives", "md_docs_reference_semantics.html#autotoc_md753", null ],
      [ "R6. What only stores a pointer cannot throw", "md_docs_reference_semantics.html#autotoc_md754", null ],
      [ "R7. Everything not about reference-ness is the owning template's", "md_docs_reference_semantics.html#autotoc_md755", null ],
      [ "R8. The referent is a non-array object type", "md_docs_reference_semantics.html#autotoc_md756", null ],
      [ "R9. What leaves by exception is owned", "md_docs_reference_semantics.html#autotoc_md757", null ],
      [ "R10. An injection forwards its payload", "md_docs_reference_semantics.html#autotoc_md758", null ],
      [ "What is derived, and not a rule", "md_docs_reference_semantics.html#autotoc_md759", null ],
      [ "Checking another type against this", "md_docs_reference_semantics.html#autotoc_md760", null ]
    ] ],
    [ "std::expected Parity", "md_docs_std_parity.html", [
      [ "How it works", "md_docs_std_parity.html#autotoc_md762", null ],
      [ "Result", "md_docs_std_parity.html#autotoc_md763", null ],
      [ "Divergences found", "md_docs_std_parity.html#autotoc_md764", null ],
      [ "<tt>.std</tt> target is skipped on libc++", "md_docs_std_parity.html#autotoc_md765", null ],
      [ "Not yet covered", "md_docs_std_parity.html#autotoc_md766", null ]
    ] ],
    [ "Namespaces", "namespaces.html", [
      [ "Namespace List", "namespaces.html", "namespaces_dup" ]
    ] ],
    [ "Classes", "annotated.html", [
      [ "Class List", "annotated.html", "annotated_dup" ],
      [ "Class Index", "classes.html", null ],
      [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
      [ "Class Members", "functions.html", [
        [ "All", "functions.html", "functions_dup" ],
        [ "Functions", "functions_func.html", null ],
        [ "Related Functions", "functions_rela.html", null ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"annotated.html",
"md_docs_conformance_audit.html",
"md_docs_plan_extract_xfail_compile.html#autotoc_md286",
"md_docs_plan_tests_step10.html#autotoc_md566"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';