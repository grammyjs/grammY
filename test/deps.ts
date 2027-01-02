export {
    assert,
    assertEquals,
    assertFalse,
    assertInstanceOf,
    assertIsError,
    assertMatch,
    assertNotStrictEquals,
    assertObjectMatch,
    assertRejects,
    assertStringIncludes,
    assertThrows,
} from "@std/assert";
export { afterEach, beforeEach, describe, it } from "vite-plus/test";
export {
    assertSpyCalls,
    type Spy,
    spy,
    type Stub,
    stub,
} from "@std/testing/mock";
export { FakeTime } from "@std/testing/time";
export {
    assertType,
    type IsExact,
    type IsNullable,
} from "@std/testing/types";
export { type IsMutuallyAssignable } from "@std/testing/unstable-types";

/**
 * Collects a potentially async iterator of `Uint8Array` objects into a single
 * array.
 *
 * @param data a stream of byte chunks
 */
export async function convertToUint8Array(
    data: Iterable<Uint8Array> | AsyncIterable<Uint8Array>,
) {
    const values: number[] = [];

    for await (const chunk of data) {
        values.push(...chunk);
    }

    return new Uint8Array(values);
}
