import { Composer, type Context } from "../src/mod.ts";
import type { Chat, MaybeInaccessibleMessage, User } from "../src/types.ts";
import {
    assertType,
    beforeEach,
    describe,
    type IsExact,
    type IsMutuallyAssignable,
    type IsNullable,
    it,
} from "./deps.test.ts";

type Match = string | RegExpMatchArray;

// Compile-time type tests. No run-time assertion will actually run. Either compile fails or test passes.
describe("Composer types", () => {
    let composer: Composer<Context>;

    beforeEach(() => {
        composer = new Composer();
    });

    describe(".hears", () => {
        it("should have correct type for properties", () => {
            composer.hears("test", (ctx) => {
                const msgCaption = ctx.msg.caption;
                const msgText = ctx.msg.text;
                const messageCaption = ctx.message?.caption;
                const messageText = ctx.message?.text;
                const channelPostCaption = ctx.channelPost?.caption;
                const channelPostText = ctx.channelPost?.text;
                const match = ctx.match;
                assertType<IsExact<typeof msgCaption, string | undefined>>(
                    true,
                );
                assertType<IsExact<typeof msgText, string | undefined>>(true);
                assertType<IsExact<typeof messageCaption, string | undefined>>(
                    true,
                );
                assertType<IsExact<typeof messageText, string | undefined>>(
                    true,
                );
                assertType<
                    IsExact<typeof channelPostCaption, string | undefined>
                >(
                    true,
                );
                assertType<IsExact<typeof channelPostText, string | undefined>>(
                    true,
                );
                assertType<IsExact<typeof match, Match>>(true);
            });
        });
    });

    describe(".callbackQuery", () => {
        it("should have correct type for properties", () => {
            composer.callbackQuery("test", (ctx) => {
                const msg = ctx.msg;
                const message = ctx.message;
                const callbackQueryMessage = ctx.callbackQuery.message;
                const callbackQueryData = ctx.callbackQuery.data;
                const match = ctx.match;
                const chatId = ctx.chatId;
                assertType<
                    IsMutuallyAssignable<
                        typeof msg,
                        MaybeInaccessibleMessage | undefined
                    >
                >(
                    true,
                );
                assertType<
                    IsExact<
                        typeof message,
                        undefined // This is ctx.update.message, but not ctx.update.callback_query.message
                    >
                >(
                    true,
                );
                assertType<
                    IsExact<
                        typeof callbackQueryMessage,
                        MaybeInaccessibleMessage | undefined
                    >
                >(
                    true,
                );
                assertType<
                    IsExact<
                        typeof callbackQueryData,
                        string
                    >
                >(
                    true,
                );
                assertType<IsExact<typeof match, Match>>(true);
                assertType<IsExact<typeof chatId, number | undefined>>(true);
            });
        });
    });

    describe(".command", () => {
        it("should have correct type for properties", () => {
            composer.command("test", (ctx) => {
                const msgText = ctx.txt;
                const msg = ctx.msg;
                const messageCaption = ctx.message?.caption;
                const messageText = ctx.message?.text;
                const channelPostCaption = ctx.channelPost?.caption;
                const channelPostText = ctx.channelPost?.text;
                const match = ctx.match;
                const args = ctx.args;
                assertType<IsExact<typeof msgText, string>>(true);
                assertType<IsNullable<typeof msg>>(false);
                assertType<IsExact<typeof messageCaption, string | undefined>>(
                    true,
                );
                assertType<IsExact<typeof messageText, string | undefined>>(
                    true,
                );
                assertType<
                    IsExact<typeof channelPostCaption, string | undefined>
                >(true);
                assertType<IsExact<typeof channelPostText, string | undefined>>(
                    true,
                );
                assertType<IsExact<typeof match, Match>>(true);
                assertType<IsExact<typeof args, string>>(true);
            });
        });

        it("should preserve command arguments and context types in chains", () => {
            new Composer<Context & { state: 1 }>().on("message:text")
                .command("start").hears(/very/, (ctx) => {
                    assertType<IsExact<typeof ctx.args, string>>(true);
                    assertType<IsExact<typeof ctx.state, 1>>(true);
                    assertType<IsExact<typeof ctx.message.text, string>>(true);
                });
        });
    });

    describe(".chatType", () => {
        it("should have correct type for properties in private chats", () => {
            composer.chatType("private", (ctx) => {
                const chat = ctx.chat;
                const chatId = ctx.chatId;
                const from = ctx.from;
                const channelPost = ctx.channelPost;

                assertType<IsMutuallyAssignable<typeof chat, Chat.Private>>(
                    true,
                );
                assertType<IsExact<typeof chatId, number>>(true);
                assertType<IsExact<typeof from, User | undefined>>(true);
                assertType<IsExact<typeof channelPost, undefined>>(true);
                if (ctx.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.message.chat,
                            Chat.Private
                        >
                    >(
                        true,
                    );
                }
                if (ctx.callbackQuery?.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.callbackQuery.message.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.widgetQuery) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.widgetQuery.chat,
                            Chat.Private
                        >
                    >(true);
                }
            });
        });
        it("should support updates without a user in private chats", () => {
            const pm = composer.chatType("private");
            pm.on("deleted_business_messages", (ctx) => {
                assertType<IsExact<typeof ctx.chatId, number>>(true);
                assertType<IsExact<typeof ctx.from, undefined>>(true);
            });
            pm.on("stopped_message_generation", (ctx) => {
                assertType<IsExact<typeof ctx.chatId, number>>(true);
                assertType<IsExact<typeof ctx.from, undefined>>(true);
            });
            composer.on("stopped_message_generation")
                .chatType("private", (ctx) => {
                    assertType<IsExact<typeof ctx.chatId, number>>(true);
                });
            pm.on("message", (ctx) => {
                assertType<IsExact<typeof ctx.from, User>>(true);
            });
            pm.command("start", (ctx) => {
                assertType<IsExact<typeof ctx.from, User>>(true);
            });
            pm.callbackQuery("data", (ctx) => {
                assertType<IsExact<typeof ctx.from, User>>(true);
            });
        });
        it("should have correct type for properties in group chats", () => {
            composer.chatType("group", (ctx) => {
                const chat = ctx.chat;
                const chatId = ctx.chatId;
                const channelPost = ctx.channelPost;

                assertType<IsMutuallyAssignable<typeof chat, Chat.Group>>(
                    true,
                );
                assertType<IsExact<typeof chatId, number>>(true);
                assertType<IsExact<typeof channelPost, undefined>>(true);
                if (ctx.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.message.chat,
                            Chat.Group
                        >
                    >(
                        true,
                    );
                }
                if (ctx.callbackQuery?.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.callbackQuery.message.chat,
                            Chat.Group
                        >
                    >(true);
                }
            });
        });
        it("should have correct type for properties in supergroup chats", () => {
            composer.chatType("supergroup", (ctx) => {
                const chat = ctx.chat;
                const chatId = ctx.chatId;
                const channelPost = ctx.channelPost;

                assertType<
                    IsMutuallyAssignable<typeof chat, Chat.Supergroup>
                >(true);
                assertType<IsExact<typeof chatId, number>>(true);
                assertType<IsExact<typeof channelPost, undefined>>(true);
                if (ctx.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.message.chat,
                            Chat.Supergroup
                        >
                    >(true);
                }
                if (ctx.callbackQuery?.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.callbackQuery.message.chat,
                            Chat.Supergroup
                        >
                    >(true);
                }
            });
        });
        it("should have correct type for properties in channel chats", () => {
            composer.chatType("channel", (ctx) => {
                const chat = ctx.chat;
                const chatId = ctx.chatId;
                const message = ctx.message;

                assertType<IsMutuallyAssignable<typeof chat, Chat.Channel>>(
                    true,
                );
                assertType<IsExact<typeof chatId, number>>(true);
                assertType<IsExact<typeof message, undefined>>(true);
                if (ctx.channelPost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.channelPost.chat,
                            Chat.Channel
                        >
                    >(true);
                }
                if (ctx.callbackQuery?.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.callbackQuery.message.chat,
                            Chat.Channel
                        >
                    >(true);
                }
            });
        });
        it("should narrow down all updates with a chat", () => {
            composer.chatType("private", (ctx) => {
                if (ctx.guestMessage) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.guestMessage.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.messageReaction) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.messageReaction.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.messageReactionCount) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.messageReactionCount.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.chatBoost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.chatBoost.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.removedChatBoost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.removedChatBoost.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.businessMessage) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.businessMessage.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.editedBusinessMessage) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.editedBusinessMessage.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.deletedBusinessMessages) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.deletedBusinessMessages.chat,
                            Chat.Private
                        >
                    >(true);
                }
                if (ctx.stoppedMessageGeneration) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.stoppedMessageGeneration.chat,
                            Chat.Private
                        >
                    >(true);
                }
            });
            composer.chatType("group", (ctx) => {
                if (ctx.guestMessage) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.guestMessage.chat,
                            Chat.Group
                        >
                    >(true);
                }
                if (ctx.messageReaction) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.messageReaction.chat,
                            Chat.Group
                        >
                    >(true);
                }
                if (ctx.messageReactionCount) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.messageReactionCount.chat,
                            Chat.Group
                        >
                    >(true);
                }
                if (ctx.chatBoost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.chatBoost.chat,
                            Chat.Group
                        >
                    >(true);
                }
                if (ctx.removedChatBoost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.removedChatBoost.chat,
                            Chat.Group
                        >
                    >(true);
                }
                assertType<IsExact<typeof ctx.businessMessage, undefined>>(
                    true,
                );
                assertType<
                    IsExact<typeof ctx.editedBusinessMessage, undefined>
                >(true);
                assertType<
                    IsExact<typeof ctx.deletedBusinessMessages, undefined>
                >(true);
                assertType<
                    IsExact<typeof ctx.stoppedMessageGeneration, undefined>
                >(true);
            });
            composer.chatType("channel", (ctx) => {
                if (ctx.messageReaction) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.messageReaction.chat,
                            Chat.Channel
                        >
                    >(true);
                }
                if (ctx.messageReactionCount) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.messageReactionCount.chat,
                            Chat.Channel
                        >
                    >(true);
                }
                if (ctx.chatBoost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.chatBoost.chat,
                            Chat.Channel
                        >
                    >(true);
                }
                if (ctx.removedChatBoost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.removedChatBoost.chat,
                            Chat.Channel
                        >
                    >(true);
                }
                assertType<IsExact<typeof ctx.guestMessage, undefined>>(true);
                assertType<IsExact<typeof ctx.businessMessage, undefined>>(
                    true,
                );
                assertType<
                    IsExact<typeof ctx.editedBusinessMessage, undefined>
                >(true);
                assertType<
                    IsExact<typeof ctx.deletedBusinessMessages, undefined>
                >(true);
                assertType<
                    IsExact<typeof ctx.stoppedMessageGeneration, undefined>
                >(true);
            });
        });
        it("should combine different chat types correctly", () => {
            composer.chatType(["private", "channel"], (ctx) => {
                const chat = ctx.chat;
                const chatId = ctx.chatId;

                assertType<
                    IsMutuallyAssignable<
                        typeof chat,
                        Chat.Private | Chat.Channel
                    >
                >(true);
                assertType<IsExact<typeof chatId, number>>(true);
                if (ctx.message) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.message.chat,
                            Chat.Private
                        >
                    >(
                        true,
                    );
                }
                if (ctx.channelPost) {
                    assertType<
                        IsMutuallyAssignable<
                            typeof ctx.channelPost.chat,
                            Chat.Channel
                        >
                    >(true);
                }
            });
        });
    });

    describe(".gameQuery", () => {
        it("should have correct type for properties", () => {
            composer.gameQuery("test", (ctx) => {
                const msg = ctx.msg;
                const message = ctx.message;
                const callbackQueryMessage = ctx.callbackQuery.message;
                const gameShortName = ctx.callbackQuery.game_short_name;
                const match = ctx.match;
                assertType<
                    IsMutuallyAssignable<
                        typeof msg,
                        MaybeInaccessibleMessage | undefined
                    >
                >(
                    true,
                );
                assertType<
                    IsExact<
                        typeof message,
                        undefined // This is ctx.update.message, but not ctx.update.callback_query.message
                    >
                >(
                    true,
                );
                assertType<
                    IsExact<
                        typeof callbackQueryMessage,
                        MaybeInaccessibleMessage | undefined
                    >
                >(true);
                assertType<
                    IsExact<
                        typeof gameShortName,
                        string
                    >
                >(true);
                assertType<IsExact<typeof match, Match>>(true);
            });
        });
    });

    describe(".inlineQuery", () => {
        it("should have correct type for properties", () => {
            composer.inlineQuery("test", (ctx) => {
                const query = ctx.inlineQuery.query;
                const match = ctx.match;
                assertType<IsExact<typeof query, string>>(true);
                assertType<IsExact<typeof match, Match>>(true);
            });
        });
    });

    describe(".preCheckoutQuery", () => {
        it("should have correct type for properties", () => {
            composer.preCheckoutQuery("test", (ctx) => {
                const invoicePayload = ctx.preCheckoutQuery.invoice_payload;
                const match = ctx.match;
                assertType<IsExact<typeof invoicePayload, string>>(true);
                assertType<IsExact<typeof match, Match>>(true);
            });
        });
    });

    describe(".shippingQuery", () => {
        it("should have correct type for properties", () => {
            composer.shippingQuery("test", (ctx) => {
                const invoicePayload = ctx.shippingQuery.invoice_payload;
                const match = ctx.match;
                assertType<IsExact<typeof invoicePayload, string>>(true);
                assertType<IsExact<typeof match, Match>>(true);
            });
        });
    });

    describe(".filter", () => {
        it("should have correct type for properties", () => {
            type TmpCtx = Context & { prop: number };
            composer.filter((_ctx): _ctx is TmpCtx => true, (ctx) => {
                assertType<IsExact<typeof ctx, TmpCtx>>(true);
                assertType<IsExact<typeof ctx.prop, number>>(true);
            });
        });
    });

    describe("known combined usages", () => {
        it("should work with .chatType.callbackQuery", () => {
            composer.chatType("private").callbackQuery("query", (ctx) => {
                assertType<IsExact<typeof ctx.from.id, number>>(true);
            });
            composer.callbackQuery("query").chatType("private", (ctx) => {
                assertType<IsExact<typeof ctx.from.id, number>>(true);
            });
        });
    });
});
