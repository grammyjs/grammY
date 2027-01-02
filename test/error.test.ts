import { HttpError, toHttpError } from "../src/error.ts";
import { assertIsError, describe, it } from "./deps.test.ts";

describe("toHttpError", () => {
    it("should wrap errors", () => {
        const sensitiveLogs = false;
        const err = toHttpError("method", "secret", sensitiveLogs, 0);
        assertIsError(
            err,
            HttpError,
            "Network request for 'method' failed!",
        );
    });

    it("should include Telegram info", () => {
        const sensitiveLogs = false;
        const err = toHttpError("method", "secret", sensitiveLogs, {
            status: "STAT",
            statusText: "status text",
        });
        assertIsError(
            err,
            HttpError,
            "Network request for 'method' failed! (STAT: status text)",
        );
    });

    it("should redact tokens from underlying errors", () => {
        const sensitiveLogs = false;
        const err = toHttpError(
            "method",
            "secret",
            sensitiveLogs,
            new Error("my secret info"),
        );
        assertIsError(
            err,
            HttpError,
            "Network request for 'method' failed! my <token> info",
        );
    });

    it("should include sensitive info", () => {
        const sensitiveLogs = true;
        const err = toHttpError(
            "method",
            "secret",
            sensitiveLogs,
            new Error("my secret info"),
        );
        assertIsError(
            err,
            HttpError,
            "Network request for 'method' failed! my secret info",
        );
    });

    it("should include Telegram info and redact tokens from underlying errors", () => {
        const sensitiveLogs = false;
        const err = toHttpError(
            "method",
            "secret",
            sensitiveLogs,
            Object.assign(new Error("my secret info"), {
                status: "STAT",
                statusText: "status text",
            }),
        );
        assertIsError(
            err,
            HttpError,
            "Network request for 'method' failed! (STAT: status text) my <token> info",
        );
    });

    it("should include Telegram info and sensitive info", () => {
        const sensitiveLogs = true;
        const err = toHttpError(
            "method",
            "secret",
            sensitiveLogs,
            Object.assign(new Error("my secret info"), {
                status: "STAT",
                statusText: "status text",
            }),
        );
        assertIsError(
            err,
            HttpError,
            "Network request for 'method' failed! (STAT: status text) my secret info",
        );
    });
});
