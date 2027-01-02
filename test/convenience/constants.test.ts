import type {
    ALL_UPDATE_TYPES,
    DEFAULT_UPDATE_TYPES,
} from "../../src/convenience/constants.ts";
import type { Update } from "../../src/types.ts";
import { assertType, describe, type IsExact, it } from "../deps.test.ts";

type UpdateType = Exclude<keyof Update, "update_id">;

describe("ALL_UPDATE_TYPES", () => {
    it("should cover every update type", () => {
        type Actual = typeof ALL_UPDATE_TYPES[number];
        assertType<IsExact<Actual, UpdateType>>(true);
    });
});

describe("DEFAULT_UPDATE_TYPES", () => {
    it("should cover every update type that is received by default", () => {
        type OptIn =
            | "chat_member"
            | "message_reaction"
            | "message_reaction_count";
        type Actual = typeof DEFAULT_UPDATE_TYPES[number];
        assertType<IsExact<Actual, Exclude<UpdateType, OptIn>>>(true);
    });
});
