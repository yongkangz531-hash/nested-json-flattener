# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/yongkangz531-hash/nested-json-flattener/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/yongkangz531-hash/nested-json-flattener/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

A make.fun bounty entry: flatten a JSON array of objects into one CSV
table in Node.js 22 with the standard library only, least CPU wins.

`main.ts` reads the JSON from the only file in `/input` (`<id>.in`) and
writes the table to `/output/<id>.out` (the `MAKEFUN_INPUT_DIR` /
`MAKEFUN_OUTPUT_DIR` variables override those directories for local
grading). Nested objects flatten into dotted column names; every other
value is one cell, arrays kept as their compact `JSON.stringify` text
and null as an empty cell. Columns are all names any row has, sorted in
JavaScript's default string order; fields are quoted exactly when they
hold a comma, a double quote, an LF or a CR, with inner quotes doubled,
and every line ends with one LF.

Method: one `JSON.parse`, then a single recursive walk per row that
registers each column once in a prototype-free object (so keys like
`__proto__` and a dotted key sharing a nested path's column both work)
and records the row as flat index/cell pairs, cells already in their
final CSV form. After the walk, column indices are remapped into
sorted order once, and each row is emitted by filling one reused cells
array at its pair positions, joining, and clearing only the positions
it touched — wide sparse tables never pay to rebuild an empty row.
Verified byte for byte against all five kit examples, including the
0.8 MB practice test.
