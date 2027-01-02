import { Context, type FilterQuery, matchFilter } from "../src/mod.ts";
import {
    assert,
    assertEquals,
    assertThrows,
    assertType,
    describe,
    type IsExact,
    type IsNullable,
    it,
} from "./deps.ts";

describe("matchFilter", () => {
    it("should reject empty filters", () => {
        assertThrows(() => matchFilter("" as ":text"));
        assertThrows(() => matchFilter(":" as ":text"));
        assertThrows(() => matchFilter("::" as ":text"));
        assertThrows(() => matchFilter("  " as ":text"));
    });

    it("should reject invalid default omissions", () => {
        assertThrows(() => matchFilter("message:" as ":text"));
        assertThrows(() => matchFilter("::me" as ":text"));
    });

    it("should perform L1 filtering", () => {
        const ctx = { update: { message: {} } } as Context;
        assert(matchFilter("message")(ctx));
        assert(!matchFilter("edited_message")(ctx));
    });

    it("should perform L2 filtering", () => {
        const empty = { update: { message: { text: "" } } } as Context;
        assert(!matchFilter("message:text")(empty));
        const ctx = { update: { message: { text: "t" } } } as Context;
        assert(matchFilter("message:text")(ctx));
        assert(!matchFilter("edited_message")(ctx));
        assert(!matchFilter("edited_message:text")(ctx));

        const notViaRequest = {
            update: { chat_member: { via_join_request: false } },
        } as Context;
        assert(!matchFilter("chat_member:via_join_request")(notViaRequest));
        const viaRequest = {
            update: { chat_member: { via_join_request: true } },
        } as Context;
        assert(matchFilter("chat_member:via_join_request")(viaRequest));
    });

    it("should fill in L1 defaults", () => {
        const ctx = { update: { message: { text: "text" } } } as Context;
        assert(matchFilter(":text")(ctx));
        assert(!matchFilter(":entities")(ctx));
        assert(!matchFilter(":caption")(ctx));
        assert(!matchFilter("edited_message")(ctx));
    });

    it("should fill in L2 defaults", () => {
        const ctx = {
            update: { message: { text: "", entities: [{ type: "url" }] } },
        } as Context;
        assert(matchFilter("message::url")(ctx));
        assert(matchFilter("::url")(ctx));
        assert(!matchFilter("edited_message")(ctx));
    });

    it("should expand L1 shortcuts", () => {
        const ctxNew = { update: { message: { text: "text" } } } as Context;
        assert(matchFilter("msg")(ctxNew));
        assert(matchFilter("msg:text")(ctxNew));
        assert(!matchFilter("msg:entities")(ctxNew));
        assert(matchFilter("message")(ctxNew));
        assert(matchFilter(":text")(ctxNew));
        assert(!matchFilter(":audio")(ctxNew));

        const ctxEdited = {
            update: { edited_message: { text: "text" } },
        } as Context;
        assert(!matchFilter(":text")(ctxEdited));
        assert(matchFilter("edit")(ctxEdited));
        assert(matchFilter("edit:text")(ctxEdited));
        assert(!matchFilter("edit:entities")(ctxEdited));
        assert(matchFilter("edited_message")(ctxEdited));
    });

    it("should expand L2 shortcuts", () => {
        const ctx = {
            update: { edited_message: { photo: {}, caption: "caption" } },
        } as Context;
        assert(matchFilter("edit")(ctx));
        assert(matchFilter("edit:photo")(ctx));
        assert(!matchFilter(":photo")(ctx));
        assert(matchFilter("edited_message:media")(ctx));
        assert(matchFilter("edit:caption")(ctx));
        assert(matchFilter("edited_message:file")(ctx));
        assert(matchFilter("edit:file")(ctx));
        assert(!matchFilter(":media")(ctx));
        assert(!matchFilter(":file")(ctx));
    });

    it("should perform L3 filtering", () => {
        let ctx = {
            update: { message: { text: "", entities: [{ type: "url" }] } },
        } as Context;
        assert(matchFilter("message:entities:url")(ctx));

        ctx = {
            me: { id: 42 },
            update: { message: { left_chat_member: { id: 42, is_bot: true } } },
        } as Context;
        assert(matchFilter(":left_chat_member:me")(ctx));
        assert(matchFilter(":left_chat_member:is_bot")(ctx));
    });

    it("should match new object and discriminant filters", () => {
        let ctx = {
            update: {
                message: { chat_owner_left: { new_owner: {} } },
            },
        } as Context;
        assert(matchFilter("message:chat_owner_left:new_owner")(ctx));

        ctx = {
            update: { message: { entities: [{ type: "date_time" }] } },
        } as Context;
        assert(matchFilter("message:entities:date_time")(ctx));
    });

    it("should match subscription states", () => {
        const ctx = {
            update: { subscription: { state: "active" } },
        } as Context;
        assert(matchFilter("subscription")(ctx));
        assert(matchFilter("subscription:state")(ctx));
        assert(matchFilter("subscription:state:active")(ctx));
        assert(!matchFilter("subscription:state:canceled")(ctx));
        assert(!matchFilter("subscription:state:failed")(ctx));
        assertThrows(() =>
            matchFilter("subscription:state:paused" as "subscription")
        );
    });

    it("should match multiple filters", () => {
        const entity = { type: "" };
        const ctx = {
            update: {
                message: { text: "", entities: [{ type: "italic" }, entity] },
            },
        } as Context;
        for (const t of ["url", "bold", "bot_command", "cashtag", "code"]) {
            entity.type = t;
            assert(
                matchFilter([
                    "::url",
                    "::bold",
                    "::bot_command",
                    "::cashtag",
                    "::code",
                ])(ctx),
            );
        }
    });

    it("should work with correct type-inference", () => {
        const text = "I <3 grammY";
        const ctx = new Context(
            // oxlint-disable-next-line typescript/no-explicit-any
            { message: { text } } as any,
            // oxlint-disable-next-line typescript/no-explicit-any
            undefined as any,
            // oxlint-disable-next-line typescript/no-explicit-any
            undefined as any,
        );
        const pred = matchFilter([":text", "callback_query:data"]);
        if (pred(ctx)) {
            if (ctx.callbackQuery) {
                const s: string = ctx.update.callback_query.data;
                assert(s);
                throw "never";
            } else {
                const t: string = (ctx.channelPost ?? ctx.message).text;
                assertEquals(t, text);
            }
        } else {
            throw "never";
        }
    });

    it("should narrow down context shortcut types", () => {
        const ctx = new Context(
            // oxlint-disable-next-line typescript/no-explicit-any
            {} as any,
            // oxlint-disable-next-line typescript/no-explicit-any
            undefined as any,
            // oxlint-disable-next-line typescript/no-explicit-any
            undefined as any,
        );
        if (matchFilter([":text", ":caption"])(ctx)) {
            assertType<IsNullable<typeof ctx["msg"]>>(false);
            assertType<IsNullable<typeof ctx["txt"]>>(false);
            assertType<IsNullable<typeof ctx["chat"]>>(false);
            assertType<IsNullable<typeof ctx["msgId"]>>(false);
            assertType<IsNullable<typeof ctx["chatId"]>>(false);
        }
        if (matchFilter("message")(ctx)) {
            assertType<IsNullable<typeof ctx["from"]>>(false);
        }
        if (
            matchFilter(["message:entities", "message:is_topic_message"])(ctx)
        ) {
            const msg = ctx.message;
            const content = msg.text ?? msg.message_thread_id;
            assertType<IsExact<typeof content, string | number>>(true);
            if (msg.is_topic_message) {
                assertType<IsExact<typeof msg.text, string | undefined>>(true);
            }
        }
    });

    it("should combine implied fields with unrelated fields", () => {
        const ctx = {} as Context;
        const check = () => {
            if (!matchFilter([":entities", ":photo"])(ctx)) return;
            const msg = ctx.message ?? ctx.channelPost;
            if (msg.entities !== undefined) {
                assertType<IsExact<typeof msg.text, string>>(true);
                assertType<IsNullable<typeof msg.photo>>(true);
            }
            if (msg.photo === undefined) {
                assertType<IsExact<typeof msg.text, string>>(true);
                assertType<IsNullable<typeof msg.entities>>(false);
            }
        };
        assert(check);
    });

    it("should let multiple L2 matches coexist", () => {
        const ctx = {} as Context;
        const query = [":text", ":caption", ":has_protected_content"] as const;
        const check = () => {
            if (!matchFilter([...query])(ctx)) return;
            const msg = ctx.message ?? ctx.channelPost;
            if (msg.text !== undefined) {
                assertType<
                    IsExact<typeof msg.has_protected_content, true | undefined>
                >(true);
            }
            if (msg.has_protected_content === undefined) {
                const content = msg.text ?? msg.caption;
                assertType<IsExact<typeof content, string>>(true);
            }
        };
        assert(check);
    });

    it("should let L2 matches coexist if implied fields are queried", () => {
        const ctx = {} as Context;
        const check = () => {
            const query = matchFilter([
                ":live_photo",
                ":photo",
                ":has_protected_content",
            ]);
            if (!query(ctx)) return;
            const msg = ctx.message ?? ctx.channelPost;
            if (msg.photo !== undefined) {
                assertType<
                    IsExact<typeof msg.has_protected_content, true | undefined>
                >(true);
            }
            if (msg.live_photo !== undefined) {
                assertType<IsNullable<typeof msg.photo>>(false);
            }
        };
        assert(check);
    });

    it("should support very broad queries", () => {
        const ctx = {} as Context;
        const check = (
            all: FilterQuery,
            nested: Extract<FilterQuery, `${string}:${string}`>,
        ) => {
            matchFilter(all)(ctx);
            if (!matchFilter(nested)(ctx)) return;
            const msg = ctx.update.message ?? ctx.update.channel_post;
            if (msg?.entities !== undefined) {
                assertType<IsExact<typeof msg.text, string>>(true);
            }
        };
        assert(check);
    });

    it("should not guarantee L2 fields if L1 is queried as well", () => {
        const ctx = {} as Context;
        const check = () => {
            if (matchFilter(["message", "message:text"])(ctx)) {
                const text = ctx.message.text;
                assertType<IsExact<typeof text, string | undefined>>(true);
                assertType<IsNullable<typeof ctx.from>>(false);
            }
            if (matchFilter(["msg", "message:text"])(ctx)) {
                const msg = ctx.message ?? ctx.channelPost;
                assertType<IsExact<typeof msg.text, string | undefined>>(true);
            }
            if (matchFilter(["channel_post", "message:text"])(ctx)) {
                const text = ctx.message?.text;
                assertType<IsExact<typeof text, string | undefined>>(true);
                if (ctx.channelPost === undefined) {
                    assertType<IsExact<typeof ctx.message.text, string>>(true);
                }
            }
        };
        assert(check);
    });
});
