import { createRawApi, type TransformableApi } from "../src/client.ts";
import { BotApiError, HttpError, InputFile } from "../src/mod.ts";
import type { ApiResponse } from "../src/types.ts";
import {
    afterEach,
    assertEquals,
    assertInstanceOf,
    assertRejects,
    assertSpyCalls,
    beforeEach,
    describe,
    it,
    spy,
    type Stub,
    stub,
} from "./deps.ts";

const token = "secret-token";

describe("API client", () => {
    let api: TransformableApi;
    let canUseWebhookReply: boolean;
    let response: ApiResponse<{ testValue: number }>;
    let fetchStub: Stub<typeof globalThis>;

    beforeEach(() => {
        fetchStub = stub(globalThis, "fetch", () =>
            Promise.resolve(new Response(JSON.stringify(response))),
        );
        canUseWebhookReply = false;
        api = createRawApi(
            token,
            {
                apiRoot: "my-api-root",
                buildUrl: spy(
                    (root, token, method) => `${root}${token}${method}`,
                ),
                canUseWebhookReply: () => canUseWebhookReply,
                timeoutSeconds: 1,
            },
            { send: spy(() => {}) },
        );
    });

    afterEach(() => {
        fetchStub.restore();
    });

    it("should return payloads", async () => {
        response = { ok: true, result: { testValue: 0 } };
        const me = await api.raw.getMe({});
        assertEquals<unknown>(me, response.result);
    });

    it("should throw errors", async () => {
        response = { ok: false, error_code: 42, description: "evil" };
        await assertRejects(
            () => api.raw.getMe({}),
            BotApiError,
            "Call to 'getMe' failed! (42: evil)",
        );
    });

    it("should combine abort signals without registering listeners", async () => {
        response = { ok: true, result: { testValue: 0 } };
        const controller = new AbortController();
        using addEventListener = spy(controller.signal, "addEventListener");

        await api.raw.getMe({}, controller.signal);

        assertSpyCalls(addEventListener, 0);
        const signal = fetchStub.calls[0].args[1]?.signal;
        assertEquals(signal?.aborted, false);
        controller.abort();
        assertEquals(signal?.aborted, true);
    });

    describe("networking errors", () => {
        function stubFetch(impl: typeof fetch) {
            fetchStub.restore();
            fetchStub = stub(globalThis, "fetch", impl);
        }

        it("should convert failed requests", async () => {
            const error = new TypeError("connection refused");
            stubFetch(() => Promise.reject(error));
            const err = await assertRejects(() => api.raw.getMe({}), HttpError);
            assertEquals(err.error, error);
        });

        it("should convert responses without valid JSON", async () => {
            stubFetch(() =>
                Promise.resolve(new Response("Bad Gateway", { status: 502 })),
            );
            const err = await assertRejects(() => api.raw.getMe({}), HttpError);
            assertInstanceOf(err.error, SyntaxError);
        });

        it("should convert timeouts", async () => {
            stubFetch(() => new Promise(() => {}));
            const { raw } = createRawApi(token, { timeoutSeconds: 0.01 });
            await assertRejects(
                () => raw.getMe({}),
                HttpError,
                "Request to 'getMe' timed out after 0.01 seconds",
            );
        });

        it("should convert errors in file streams", async () => {
            stubFetch(async (_url, init) => {
                await new Response(init?.body).bytes();
                return Response.json({ ok: true, result: true });
            });
            const error = new Error("cannot read file");
            const document = new InputFile(() => Promise.reject(error), "name");
            const err = await assertRejects(
                () => api.raw.sendDocument({ chat_id: 1, document }),
                HttpError,
            );
            assertEquals(err.error, error);
        });
    });
});

// TODO: add tests:
// - for all config options
// - for webhook reply
// - for api transformers
