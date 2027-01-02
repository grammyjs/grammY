import { Context } from "../src/context.ts";
import { Api } from "../src/mod.ts";
import type {
    BotFullInfo,
    BusinessConnection,
    BusinessMessagesDeleted,
    Chat,
    Message,
    Update,
    User,
} from "../src/types.ts";
import {
    assert,
    assertEquals,
    assertFalse,
    assertThrows,
    describe,
    it,
} from "./deps.ts";

describe("Context", () => {
    const u = { id: 42, first_name: "bot", is_bot: true } as User;
    const c = { id: 100, type: "private" } as Chat;
    const m = { text: "a", from: u, chat: c, sender_chat: c } as Message;
    const b = {
        id: "conn",
        user: u,
        can_reply: true,
        is_enabled: true,
        user_chat_id: 42,
        date: 1112734,
    } as BusinessConnection;
    const d = {
        chat: c,
        message_ids: [0, 1, 2],
        business_connection_id: "conn",
    } as BusinessMessagesDeleted;
    const update = {
        message: m,
        edited_message: m,
        channel_post: m,
        edited_channel_post: m,
        business_connection: b,
        business_message: m,
        edited_business_message: m,
        deleted_business_messages: d,
        message_reaction: {
            chat: c,
            date: 42,
            message_id: 2,
            old_reaction: [],
            new_reaction: [{ type: "emoji", emoji: "👍" }],
        },
        message_reaction_count: {
            chat: c,
            date: 43,
            message_id: 3,
            reactions: [
                { type: { type: "emoji", emoji: "🍌" }, total_count: 5 },
            ],
        },
        inline_query: { id: "b", from: u, query: "iq" },
        chosen_inline_result: {
            from: u,
            inline_message_id: "x",
            result_id: "p",
        },
        callback_query: {
            data: "cb",
            game_short_name: "game",
            message: { ...m, from: { ...u, id: -999 } },
            from: u,
            inline_message_id: "y",
        },
        shipping_query: { id: "d", from: u, invoice_payload: "sq" },
        pre_checkout_query: { id: "e", from: u, invoice_payload: "pcq" },
        poll: { id: "f" },
        poll_answer: { poll_id: "g", user: u },
        my_chat_member: { date: 1, from: u, chat: c },
        chat_member: { date: 2, from: u, chat: c },
        chat_join_request: { date: 3, from: u, chat: c },
        chat_boost: { chat: c, boost: { boost_id: 3, source: { user: u } } },
        removed_chat_boost: { chat: c, boost_id: 3, source: { user: u } },
    } as unknown as Update;
    const api = new Api("dummy-token");
    const me = { id: 42, username: "bot" } as BotFullInfo;

    it("provide basic properties", () => {
        const ctx = new Context(update, api, me);
        assertEquals(ctx.update, update);
        assertEquals(ctx.api, api);
        assertEquals(ctx.me, me);
    });

    it("should have update shortcuts", () => {
        const ctx = new Context(update, api, me);
        assertEquals(ctx.message, update.message);
        assertEquals(ctx.editedMessage, update.edited_message);
        assertEquals(ctx.channelPost, update.channel_post);
        assertEquals(ctx.editedChannelPost, update.edited_channel_post);
        assertEquals(ctx.businessConnection, update.business_connection);
        assertEquals(ctx.businessMessage, update.business_message);
        assertEquals(ctx.editedBusinessMessage, update.edited_business_message);
        assertEquals(
            ctx.deletedBusinessMessages,
            update.deleted_business_messages,
        );
        assertEquals(ctx.messageReaction, update.message_reaction);
        assertEquals(ctx.messageReactionCount, update.message_reaction_count);
        assertEquals(ctx.inlineQuery, update.inline_query);
        assertEquals(ctx.chosenInlineResult, update.chosen_inline_result);
        assertEquals(ctx.callbackQuery, update.callback_query);
        assertEquals(ctx.shippingQuery, update.shipping_query);
        assertEquals(ctx.preCheckoutQuery, update.pre_checkout_query);
        assertEquals(ctx.poll, update.poll);
        assertEquals(ctx.pollAnswer, update.poll_answer);
        assertEquals(ctx.myChatMember, update.my_chat_member);
        assertEquals(ctx.chatMember, update.chat_member);
        assertEquals(ctx.chatJoinRequest, update.chat_join_request);
        assertEquals(ctx.chatBoost, update.chat_boost);
        assertEquals(ctx.removedChatBoost, update.removed_chat_boost);
    });

    it(".msg should aggregate messages", () => {
        let up: Update, ctx: Context;

        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.message);
        up = { edited_message: update.edited_message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.edited_message);
        up = { callback_query: update.callback_query } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.callback_query?.message);
        up = { channel_post: update.channel_post } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.channel_post);
        up = { edited_channel_post: update.edited_channel_post } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.edited_channel_post);
        up = { business_message: update.business_message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.business_message);
        up = {
            edited_business_message: update.edited_business_message,
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msg, up.edited_business_message);
    });
    it(".txt should aggregate text", () => {
        let up: Update, ctx: Context;
        const mc = {
            caption: "b",
            from: u,
            chat: c,
            sender_chat: c,
        } as Message;
        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.txt, up.message?.text);
        up = { message: mc } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.txt, up.message?.caption);
    });

    it(".chat should aggregate chats", () => {
        let up: Update, ctx: Context;

        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.message?.chat);
        up = {
            deleted_business_messages: update.deleted_business_messages,
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.deleted_business_messages?.chat);
        up = { message_reaction: update.message_reaction } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.message_reaction?.chat);
        up = {
            message_reaction_count: update.message_reaction_count,
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.message_reaction_count?.chat);
        up = { my_chat_member: update.my_chat_member } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.my_chat_member?.chat);
        up = { chat_member: update.chat_member } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.chat_member?.chat);
        up = { chat_join_request: update.chat_join_request } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.chat_join_request?.chat);
        up = { chat_boost: update.chat_boost } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.chat_boost?.chat);
        up = { removed_chat_boost: update.removed_chat_boost } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chat, up.removed_chat_boost?.chat);
    });

    it(".from should aggregate user objects", () => {
        let up: Update, ctx: Context;

        up = { business_connection: update.business_connection } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.business_connection?.user);
        up = { message_reaction: update.message_reaction } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.message_reaction?.user);
        up = { chat_boost: update.chat_boost } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.chat_boost?.boost.source.user);
        up = { removed_chat_boost: update.removed_chat_boost } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.removed_chat_boost?.source?.user);
        up = { poll_answer: update.poll_answer } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.poll_answer?.user);
        up = { poll_answer: { poll_id: "g", voter_chat: c } } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, undefined);
        up = { callback_query: update.callback_query } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.callback_query?.from);
        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.message?.from);
        up = { inline_query: update.inline_query } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.inline_query?.from);
        up = { chosen_inline_result: update.chosen_inline_result } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.chosen_inline_result?.from);
        up = { shipping_query: update.shipping_query } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.shipping_query?.from);
        up = { pre_checkout_query: update.pre_checkout_query } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.pre_checkout_query?.from);
        up = { my_chat_member: update.my_chat_member } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.my_chat_member?.from);
        up = { chat_member: update.chat_member } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.chat_member?.from);
        up = { chat_join_request: update.chat_join_request } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.from, up.chat_join_request?.from);
    });

    it(".msgId should aggregate message identifiers", () => {
        let up: Update, ctx: Context;

        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msgId, up.message?.message_id);
        up = { message_reaction: update.message_reaction } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msgId, up.message_reaction?.message_id);
        up = {
            message_reaction_count: update.message_reaction_count,
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.msgId, up.message_reaction_count?.message_id);
    });

    it(".chatId should aggregate chat identifiers", () => {
        let up: Update, ctx: Context;

        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chatId, up.message?.chat.id);
        up = { business_connection: update.business_connection } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.chatId, up.business_connection?.user_chat_id);
    });

    it(".inlineMessageId should aggregate inline message identifiers", () => {
        let up: Update, ctx: Context;

        up = { callback_query: update.callback_query } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.inlineMessageId, up.callback_query?.inline_message_id);
        up = { chosen_inline_result: update.chosen_inline_result } as Update;
        ctx = new Context(up, api, me);
        assertEquals(
            ctx.inlineMessageId,
            up.chosen_inline_result?.inline_message_id,
        );
    });

    it(".businessConnectionId should aggregate business connection identifiers", () => {
        let up: Update, ctx: Context;

        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(
            ctx.businessConnectionId,
            up.message?.business_connection_id,
        );
        up = { business_connection: update.business_connection } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.businessConnectionId, up.business_connection?.id);
        up = {
            deleted_business_messages: update.deleted_business_messages,
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(
            ctx.businessConnectionId,
            up.deleted_business_messages?.business_connection_id,
        );
    });

    it("should be able to check for callback queries", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.callbackQuery("cb")(ctx));
        assert(ctx.hasCallbackQuery("cb"));
        assertEquals(ctx.matchCallbackQuery("cb").stringMatch, "cb");
        assert(Context.has.callbackQuery(/^c./)(ctx));
        assertEquals(ctx.match, "cb".match(/^c./));
        assert(ctx.hasCallbackQuery(/^c./));
        assertFalse(Context.has.callbackQuery("bb")(ctx));
        assertFalse(ctx.hasCallbackQuery("bb"));
    });

    describe("widget queries", () => {
        const widgetQuery = {
            id: "w",
            from: u,
            chat: c,
            message_id: 7,
            inline_message_id: "z",
            type: { type: "data" },
            data: "wq",
            widget_id: "shared",
        };
        const create = (up: unknown) => new Context(up as Update, api, me);

        it("should aggregate properties of widget queries", () => {
            const ctx = create({ widget_query: widgetQuery });
            assertEquals<unknown>(ctx.widgetQuery, widgetQuery);
            assertEquals(ctx.chat, c);
            assertEquals(ctx.chatId, c.id);
            assertEquals(ctx.from, u);
            assertEquals(ctx.msgId, 7);
            assertEquals(ctx.inlineMessageId, "z");
        });
        it("should aggregate properties of shared widget queries", () => {
            const ctx = create({ shared_widget_query: widgetQuery });
            assertEquals<unknown>(ctx.sharedWidgetQuery, widgetQuery);
            assertEquals(ctx.from, u);
            assertEquals(ctx.chat, undefined);
        });
        it("should be able to check for widget queries", () => {
            const ctx = create({ widget_query: widgetQuery });
            assert(Context.has.widgetQuery("wq")(ctx));
            assert(ctx.hasWidgetQuery(/^w(.)$/));
            assertEquals(ctx.match?.[1], "q");
            assertFalse(ctx.hasWidgetQuery("other"));
            assertFalse(ctx.hasSharedWidgetQuery("wq"));
            assertEquals(ctx.matchWidgetQuery("wq").match, "wq");
        });
        it("should be able to check for shared widget queries", () => {
            const ctx = create({ shared_widget_query: widgetQuery });
            assert(Context.has.sharedWidgetQuery("wq")(ctx));
            assert(ctx.hasSharedWidgetQuery(/^w(.)$/));
            assertFalse(ctx.hasWidgetQuery("wq"));
            assertEquals(ctx.matchSharedWidgetQuery("wq").match, "wq");
        });
        it("should be able to filter by query type", () => {
            const ctx = create({ widget_query: widgetQuery });
            assert(ctx.has("widget_query:type:data"));
            assert(ctx.has("widget_query:widget_id"));
            assertFalse(ctx.has("widget_query:type:sign_data"));
        });
    });

    it("should aggregate properties of stopped message generations", () => {
        const stopped_message_generation = { chat: c, draft_id: 1 };
        const ctx = new Context(
            { stopped_message_generation } as Update,
            api,
            me,
        );
        assertEquals<unknown>(
            ctx.stoppedMessageGeneration,
            stopped_message_generation,
        );
        assertEquals(ctx.chat, c);
        assertEquals(ctx.chatId, c.id);
    });

    it("should be able to filter by kind of write access", () => {
        const message = { ...m, write_access_allowed: { inviter: u } };
        const ctx = new Context({ message } as unknown as Update, api, me);
        assert(ctx.has("message:write_access_allowed:inviter"));
        assertFalse(ctx.has("message:write_access_allowed:web_app_name"));
    });

    it("should only match unsupported reactions without a trigger", () => {
        const unsupported = { type: "unsupported" };
        const up = {
            message_reaction: { old_reaction: [], new_reaction: [unsupported] },
        } as unknown as Update;
        const ctx = new Context(up, api, me);
        assert(ctx.hasReaction());
        assertFalse(ctx.hasReaction("👍"));
        assertFalse(ctx.hasReaction({ type: "paid" }));
    });

    it("should be able to check for new reactions", () => {
        let up: Update = {
            update_id: 0,
            message_reaction: {
                chat: c,
                date: 42,
                message_id: 2,
                old_reaction: [
                    { type: "emoji", emoji: "🎉" },
                    { type: "custom_emoji", custom_emoji_id: "id" },
                ],
                new_reaction: [
                    { type: "emoji", emoji: "🎉" },
                    { type: "custom_emoji", custom_emoji_id: "id" },
                    { type: "emoji", emoji: "👍" },
                    { type: "paid" },
                ],
            },
        };
        let ctx = new Context(up, api, me);

        assertEquals(Context.match.reaction("👍")(ctx), {
            hasMatch: true,
            match: { type: "emoji", emoji: "👍" },
        });
        assertEquals(ctx.matchReaction("👍"), {
            hasMatch: true,
            match: { type: "emoji", emoji: "👍" },
        });
        assertEquals(ctx.matchReaction(), {
            hasMatch: true,
            match: { type: "emoji", emoji: "👍" },
        });
        assertFalse(ctx.matchReaction("👎").hasMatch);
        assert(ctx.hasReaction("👍"));
        assert(Context.has.reaction(["👍", "🏆"])(ctx));
        assert(ctx.hasReaction(["👍", "🏆"]));
        assert(Context.has.reaction({ type: "emoji", emoji: "👍" })(ctx));
        assert(ctx.hasReaction({ type: "emoji", emoji: "👍" }));
        assert(Context.has.reaction([{ type: "emoji", emoji: "👍" }])(ctx));
        assert(ctx.hasReaction([{ type: "emoji", emoji: "👍" }]));
        assert(Context.has.reaction({ type: "paid" })(ctx));
        assert(ctx.hasReaction({ type: "paid" }));
        assertFalse(Context.has.reaction("👎")(ctx));
        assertFalse(ctx.hasReaction("👎"));
        assert(Context.has.reaction()(ctx));
        assert(ctx.hasReaction());

        const removed = { type: "paid" as const };
        const added = {
            type: "custom_emoji" as const,
            custom_emoji_id: "id_new",
        };
        up = {
            update_id: 0,
            message_reaction: {
                chat: c,
                date: 42,
                message_id: 2,
                old_reaction: [
                    removed,
                    { type: "emoji", emoji: "🎉" },
                    { type: "custom_emoji", custom_emoji_id: "id" },
                ],
                new_reaction: [
                    { type: "emoji", emoji: "🎉" },
                    { type: "custom_emoji", custom_emoji_id: "id" },
                    added,
                ],
            },
        };
        ctx = new Context(up, api, me);

        assert(Context.has.reaction(added)(ctx));
        assert(ctx.hasReaction(added));
        assert(Context.has.reaction(["🏆", added])(ctx));
        assert(ctx.hasReaction(["🏆", added]));
        assertFalse(Context.has.reaction(removed)(ctx));
        assertFalse(ctx.hasReaction(removed));
    });

    it("should be able to check for chat types", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.chatType("private")(ctx));
        assert(ctx.hasChatType("private"));
        assert(Context.has.chatType(["channel", "private"])(ctx));
        assert(ctx.hasChatType(["channel", "private"]));
        assertFalse(Context.has.chatType("group")(ctx));
        assertFalse(ctx.hasChatType("group"));
    });

    it("should keep command arguments that do not start with a space", () => {
        for (const [rest, args] of [
            [",foo", ",foo"],
            ["😀 foo", "😀 foo"],
            ["\nfoo", "foo"],
            ["  foo", "foo"],
            ["", ""],
        ]) {
            const up = {
                message: {
                    text: "/start" + rest,
                    entities: [
                        {
                            type: "bot_command",
                            offset: 0,
                            length: "/start".length,
                        },
                    ],
                },
            } as Update;
            const ctx = new Context(up, api, me);
            assertEquals(ctx.matchCommand("start").args, args);
        }
    });

    it("should be able to check for commands", () => {
        let up = {
            message: {
                text: "/start args",
                entities: [
                    { type: "bot_command", offset: 0, length: "/start".length },
                ],
            },
        } as Update;
        let ctx = new Context(up, api, me);

        assert(Context.has.command("start")(ctx));
        assert(ctx.hasCommand("start"));
        assert(Context.has.command(["help", "start"])(ctx));
        assert(ctx.hasCommand(["help", "start"]));
        assertEquals(ctx.args, "args");
        assertEquals(ctx.match, "start");
        assertFalse(Context.has.command("help")(ctx));
        assertFalse(ctx.hasCommand("help"));

        assertThrows(
            () => Context.has.command("/asdf"),
            "Do not include '/' when registering command handlers (use 'asdf' not '/asdf')",
        );

        up = {
            message: {
                text: "Test with /start args",
                entities: [
                    {
                        type: "bot_command",
                        offset: "Test with ".length,
                        length: "/start".length,
                    },
                ],
            },
        } as Update;
        ctx = new Context(up, api, me);
        assertFalse(Context.has.command("start")(ctx));
        assertFalse(ctx.hasCommand("start"));

        up = {
            channel_post: {
                caption: "/start@BoT args",
                caption_entities: [
                    {
                        type: "bot_command",
                        offset: 0,
                        length: "/start@BoT".length,
                    },
                ],
            },
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.matchCommand(), {
            hasMatch: true,
            match: "start@BoT",
            bareMatch: "start",
            args: "args",
        });
        assertEquals(ctx.match, undefined);
        assertEquals(ctx.args, undefined);
        assert(Context.has.command("start")(ctx));
        assert(ctx.hasCommand("start"));
        assertEquals(ctx.match, "start@BoT");

        const meMulti = {
            ...me,
            active_usernames: ["bot", "Other_Bot"],
        } as BotFullInfo;
        up = {
            message: {
                text: "/start@other_bot args",
                entities: [
                    {
                        type: "bot_command",
                        offset: 0,
                        length: "/start@other_bot".length,
                    },
                ],
            },
        } as Update;
        ctx = new Context(up, api, meMulti);
        assert(Context.has.command("start")(ctx));
        assert(ctx.matchCommand().hasMatch);
        assertEquals(ctx.args, "args");
        ctx = new Context(up, api, {
            ...me,
            username: "other_bot",
        } as BotFullInfo);
        assert(Context.has.command("start")(ctx));
        ctx = new Context(up, api, me);
        assertFalse(Context.has.command("start")(ctx));
        ctx = new Context(up, api, { id: 42 } as BotFullInfo);
        assertFalse(Context.has.command("start")(ctx));

        up = {
            message: {
                text: "/start@not args",
                entities: [
                    {
                        type: "bot_command",
                        offset: 0,
                        length: "/start@not".length,
                    },
                ],
            },
        } as Update;
        ctx = new Context(up, api, me);
        assertFalse(Context.has.command("start")(ctx));
        assertFalse(ctx.hasCommand("start"));
        assertFalse(ctx.matchCommand().hasMatch);
        assertEquals(ctx.matchCommand("start@not").match, "start@not");

        up = { message: { text: "/start" } } as Update;
        ctx = new Context(up, api, me);
        assertFalse(Context.has.command("start")(ctx));
        assertFalse(ctx.hasCommand("start"));
    });

    it("should be able to check for game queries", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.gameQuery("game")(ctx));
        assert(ctx.hasGameQuery("game"));
        assert(Context.has.gameQuery(/^ga..$/)(ctx));
        assertEquals(ctx.match, "game".match(/^ga..$/));
        assert(ctx.hasGameQuery(/^ga..$/));
        assertFalse(Context.has.gameQuery("xy")(ctx));
        assertFalse(ctx.hasGameQuery("xy"));
    });

    it("should be able to check for inline queries", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.inlineQuery("iq")(ctx));
        assert(ctx.hasInlineQuery("iq"));
        assert(Context.has.inlineQuery(/^i./)(ctx));
        assertEquals(ctx.match, "iq".match(/^i./));
        assert(ctx.hasInlineQuery(/^i./));
        assertFalse(Context.has.inlineQuery("cb")(ctx));
        assertFalse(ctx.hasInlineQuery("cb"));
    });

    it("should be able to check the chosen inline result", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.chosenInlineResult("p")(ctx));
        assert(ctx.hasChosenInlineResult("p"));
        assert(Context.has.chosenInlineResult(/^p/)(ctx));
        assertEquals(ctx.match, "p".match(/^p/));
        assert(ctx.hasChosenInlineResult(/^p/));
        assertFalse(Context.has.chosenInlineResult("q")(ctx));
        assertFalse(ctx.hasChosenInlineResult("q"));
    });

    it("should be able to check for pre-checkout queries", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.preCheckoutQuery("pcq")(ctx));
        assert(ctx.hasPreCheckoutQuery("pcq"));
        assert(Context.has.preCheckoutQuery(/^p.q/)(ctx));
        assertEquals(ctx.match, "pcq".match(/^p.q/));
        assert(ctx.hasPreCheckoutQuery(/^p.q/));
        assertFalse(Context.has.preCheckoutQuery("pq")(ctx));
        assertFalse(ctx.hasPreCheckoutQuery("pq"));
    });

    it("should be able to check for shipping queries", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.shippingQuery("sq")(ctx));
        assert(ctx.hasShippingQuery("sq"));
        assert(Context.has.shippingQuery(/^s./)(ctx));
        assertEquals(ctx.match, "sq".match(/^s./));
        assert(ctx.hasShippingQuery(/^s./));
        assertFalse(Context.has.shippingQuery("sp")(ctx));
        assertFalse(ctx.hasShippingQuery("sp"));
    });

    it("should be able to match filter queries", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.filterQuery(":text")(ctx));
        assert(ctx.has(":text"));
        assertFalse(Context.has.filterQuery(":photo")(ctx));
        assertFalse(ctx.has(":photo"));
    });

    it("should be able to check for text", () => {
        const ctx = new Context(update, api, me);

        assert(Context.has.text("a")(ctx));
        assert(ctx.hasText("a"));
        assertFalse(Context.has.text("b")(ctx));
        assertFalse(ctx.hasText("b"));
        assertEquals(ctx.match, "a");
    });

    it("should extract text matches without changing the context", () => {
        const ctx = new Context(update, api, me);
        ctx.match = "saved";

        assertEquals(Context.match.text("a")(ctx), {
            hasMatch: true,
            match: "a",
            stringMatch: "a",
            regexMatch: undefined,
        });
        const regexMatch = "a".match(/a/);
        assert(regexMatch);
        assertEquals(ctx.matchText(["b", /a/, "a"]), {
            hasMatch: true,
            match: regexMatch,
            stringMatch: undefined,
            regexMatch,
        });
        assertEquals(ctx.matchText("b"), {
            hasMatch: false,
            match: undefined,
            stringMatch: undefined,
            regexMatch: undefined,
        });
        assertEquals(ctx.match, "saved");
    });

    it("should be able to extract entity text", () => {
        let up = {
            message: {
                text: "/start some@email.com",
                entities: [
                    { type: "bot_command", offset: 0, length: "/start".length },
                    {
                        type: "email",
                        offset: "/start ".length,
                        length: "some@email.com".length,
                    },
                ],
            },
        } as Update;
        let ctx = new Context(up, api, me);

        assertEquals(ctx.entities(), [
            {
                type: "bot_command",
                offset: 0,
                length: "/start".length,
                text: "/start",
            },
            {
                type: "email",
                offset: "/start ".length,
                length: "some@email.com".length,
                text: "some@email.com",
            },
        ]);
        assertEquals(ctx.entities("email"), [
            { ...up.message!.entities![1], text: "some@email.com" },
        ]);

        up = { message: { text: "/start some@email.com" } } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.entities(), []);

        up = { message: {} } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.entities(), []);

        up = {} as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.entities(), []);

        up = {
            message: {
                caption: "some@email.com",
                caption_entities: [
                    {
                        type: "email",
                        offset: 0,
                        length: "some@email.com".length,
                    },
                ],
            },
        } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.entities(), [
            {
                type: "email",
                offset: 0,
                length: "some@email.com".length,
                text: "some@email.com",
            },
        ]);
    });

    it("should be able to extract reaction info", () => {
        const ye = { type: "emoji", emoji: "👍" };
        const no = { type: "emoji", emoji: "👎" };
        const ok = { type: "emoji", emoji: "👌" };
        const cye = { type: "custom_emoji", custom_emoji_id: "id-ye" };
        const cno = { type: "custom_emoji", custom_emoji_id: "id-no" };
        const cok = { type: "custom_emoji", custom_emoji_id: "id-ok" };
        const p = { type: "paid" };
        let up = {
            message_reaction: {
                old_reaction: [ye, no, p, cye, cno],
                new_reaction: [ok, no, p, cok, cno],
            },
        } as Update;
        let ctx = new Context(up, api, me);
        const {
            emoji,
            emojiRemoved,
            emojiKept,
            emojiAdded,
            customEmoji,
            customEmojiRemoved,
            customEmojiKept,
            customEmojiAdded,
            paid,
            paidAdded,
        } = ctx.reactions();
        assertEquals(emoji, [ok.emoji, no.emoji]);
        assertEquals(emojiRemoved, [ye.emoji]);
        assertEquals(emojiKept, [no.emoji]);
        assertEquals(emojiAdded, [ok.emoji]);
        assertEquals(customEmoji, [cok.custom_emoji_id, cno.custom_emoji_id]);
        assertEquals(customEmojiRemoved, [cye.custom_emoji_id]);
        assertEquals(customEmojiKept, [cno.custom_emoji_id]);
        assertEquals(customEmojiAdded, [cok.custom_emoji_id]);
        assertEquals(paid, true);
        assertEquals(paidAdded, false);

        up = { message: update.message } as Update;
        ctx = new Context(up, api, me);
        assertEquals(ctx.reactions(), {
            emoji: [],
            emojiRemoved: [],
            emojiKept: [],
            emojiAdded: [],
            customEmoji: [],
            customEmojiRemoved: [],
            customEmojiKept: [],
            customEmojiAdded: [],
            paid: false,
            paidAdded: false,
        });
    });
});
