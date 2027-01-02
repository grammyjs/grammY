import { Composer, Context } from "../src/mod.ts";
import type { Chat } from "../src/types.ts";
import {
    assertType,
    describe,
    type IsExact,
    type IsMutuallyAssignable,
    type IsNullable,
    it,
} from "./deps.test.ts";

describe("ctx.match* checks", () => {
    it("should narrow text, command, and reaction results", () => {
        new Composer<Context>().use((ctx) => {
            const { hasMatch, match, stringMatch, regexMatch } = ctx.matchText([
                /regex/,
                "hello",
            ]);
            assertType<IsExact<typeof stringMatch, "hello" | undefined>>(true);
            assertType<
                IsExact<typeof regexMatch, RegExpMatchArray | undefined>
            >(true);
            if (hasMatch) {
                assertType<IsExact<typeof match, "hello" | RegExpMatchArray>>(
                    true,
                );
            }

            const command = Context.match.command(["start", "help@BoT"])(ctx);
            if (command.hasMatch) {
                type Matched = "start" | `start@${string}` | "help@BoT";
                assertType<IsExact<typeof command.match, Matched>>(true);
                assertType<IsExact<typeof command.bareMatch, "start" | "help">>(
                    true,
                );
                assertType<IsExact<typeof command.args, string>>(true);
            }

            const ownReaction = ctx.matchReaction("👍");
            if (ownReaction.hasMatch) {
                assertType<IsExact<typeof ownReaction.match.emoji, "👍">>(true);
            }
            const reaction = Context.match.reaction("👍")(ctx);
            if (reaction.hasMatch) {
                assertType<IsExact<typeof reaction.match.emoji, "👍">>(true);
            }
        });
    });
});

describe("ctx.has* checks", () => {
    it("should narrow down types", () => {
        const c = new Composer<Context & { state: 1 }>();
        c.use((ctx) => {
            assertType<IsExact<typeof ctx.state, 1>>(true);
            if (ctx.has(":contact")) {
                assertType<
                    IsExact<typeof ctx.msg.contact.phone_number, string>
                >(true);
                assertType<IsExact<typeof ctx.state, 1>>(true);
            }
            if (ctx.hasText("123")) {
                assertType<
                    IsExact<typeof ctx.match, string | RegExpMatchArray>
                >(true);
                assertType<IsExact<typeof ctx.args, string | undefined>>(true);
            }
            if (ctx.hasCommand("123")) {
                assertType<IsExact<typeof ctx.args, string>>(true);
            }
            if (ctx.hasChatType("private")) {
                assertType<IsExact<typeof ctx.chat.type, "private">>(true);
            }
            if (ctx.hasGameQuery("123")) {
                assertType<
                    IsExact<
                        typeof ctx.callbackQuery.game_short_name,
                        string
                    >
                >(true);
            }
            if (ctx.hasInlineQuery("123")) {
                assertType<IsExact<typeof ctx.inlineQuery.id, string>>(
                    true,
                );
            }
        });
    });
});

describe("ctx update shortcuts", () => {
    it("should narrow down all update aliases", () => {
        const c = new Composer<Context>();
        c.use((ctx) => {
            if (ctx.has("message")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.message,
                        typeof ctx.update.message
                    >
                >(true);
            }
            if (ctx.has("edited_message")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.editedMessage,
                        typeof ctx.update.edited_message
                    >
                >(true);
            }
            if (ctx.has("channel_post")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.channelPost,
                        typeof ctx.update.channel_post
                    >
                >(true);
            }
            if (ctx.has("edited_channel_post")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.editedChannelPost,
                        typeof ctx.update.edited_channel_post
                    >
                >(true);
            }
            if (ctx.has("business_connection")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.businessConnection,
                        typeof ctx.update.business_connection
                    >
                >(true);
            }
            if (ctx.has("business_message")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.businessMessage,
                        typeof ctx.update.business_message
                    >
                >(true);
            }
            if (ctx.has("edited_business_message")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.editedBusinessMessage,
                        typeof ctx.update.edited_business_message
                    >
                >(true);
            }
            if (ctx.has("deleted_business_messages")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.deletedBusinessMessages,
                        typeof ctx.update.deleted_business_messages
                    >
                >(true);
            }
            if (ctx.has("guest_message")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.guestMessage,
                        typeof ctx.update.guest_message
                    >
                >(true);
            }
            if (ctx.has("message_reaction")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.messageReaction,
                        typeof ctx.update.message_reaction
                    >
                >(true);
                assertType<IsExact<typeof ctx.fromId, number | undefined>>(
                    true,
                );
            }
            if (ctx.has("message_reaction_count")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.messageReactionCount,
                        typeof ctx.update.message_reaction_count
                    >
                >(true);
            }
            if (ctx.has("inline_query")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.inlineQuery,
                        typeof ctx.update.inline_query
                    >
                >(true);
            }
            if (ctx.has("chosen_inline_result")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.chosenInlineResult,
                        typeof ctx.update.chosen_inline_result
                    >
                >(true);
            }
            if (ctx.has("callback_query")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.callbackQuery,
                        typeof ctx.update.callback_query
                    >
                >(true);
            }
            if (ctx.has("shipping_query")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.shippingQuery,
                        typeof ctx.update.shipping_query
                    >
                >(true);
            }
            if (ctx.has("pre_checkout_query")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.preCheckoutQuery,
                        typeof ctx.update.pre_checkout_query
                    >
                >(true);
            }
            if (ctx.has("purchased_paid_media")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.purchasedPaidMedia,
                        typeof ctx.update.purchased_paid_media
                    >
                >(true);
            }
            if (ctx.has("poll")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.poll,
                        typeof ctx.update.poll
                    >
                >(true);
            }
            if (ctx.has("poll_answer")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.pollAnswer,
                        typeof ctx.update.poll_answer
                    >
                >(true);
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.from,
                        typeof ctx.update.poll_answer.user
                    >
                >(true);
            }
            if (ctx.has("my_chat_member")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.myChatMember,
                        typeof ctx.update.my_chat_member
                    >
                >(true);
            }
            if (ctx.has("chat_member")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.chatMember,
                        typeof ctx.update.chat_member
                    >
                >(true);
            }
            if (ctx.has("chat_join_request")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.chatJoinRequest,
                        typeof ctx.update.chat_join_request
                    >
                >(true);
            }
            if (ctx.has("chat_boost")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.chatBoost,
                        typeof ctx.update.chat_boost
                    >
                >(true);
            }
            if (ctx.has("removed_chat_boost")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.removedChatBoost,
                        typeof ctx.update.removed_chat_boost
                    >
                >(true);
            }
            if (ctx.has("managed_bot")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.managedBot,
                        typeof ctx.update.managed_bot
                    >
                >(true);
            }
            if (ctx.has("subscription")) {
                assertType<
                    IsMutuallyAssignable<
                        typeof ctx.subscription,
                        typeof ctx.update.subscription
                    >
                >(true);
            }
        });
    });

    it("should narrow down aggregation shortcuts", () => {
        const c = new Composer<Context>();
        c.use((ctx) => {
            if (ctx.has("guest_message:text")) {
                assertType<IsNullable<typeof ctx.guestMessage>>(false);
                assertType<IsNullable<typeof ctx.msg>>(false);
                assertType<IsExact<typeof ctx.txt, string>>(true);
                assertType<IsExact<typeof ctx.msgId, number>>(true);
                assertType<IsNullable<typeof ctx.chat>>(false);
                assertType<IsExact<typeof ctx.chatId, number>>(true);
            }
            if (ctx.has("message")) {
                assertType<IsExact<typeof ctx.txt, string | undefined>>(true);
                if (ctx.hasText("text")) {
                    assertType<IsExact<typeof ctx.txt, string>>(true);
                }
            }
            if (ctx.has("message:photo")) {
                assertType<IsExact<typeof ctx.txt, string | undefined>>(true);
            }
            if (ctx.has("callback_query:data")) {
                assertType<IsExact<typeof ctx.txt, string | undefined>>(true);
            }
            if (ctx.has("inline_query")) {
                assertType<IsExact<typeof ctx.txt, undefined>>(true);
            }
            if (ctx.has("managed_bot")) {
                assertType<IsNullable<typeof ctx.from>>(false);
                assertType<IsExact<typeof ctx.fromId, number>>(true);
                assertType<IsExact<typeof ctx.managedBotId, number>>(true);
            }
            if (ctx.has("subscription")) {
                assertType<IsNullable<typeof ctx.from>>(false);
                assertType<IsExact<typeof ctx.fromId, number>>(true);
            }
            if (ctx.has("purchased_paid_media")) {
                assertType<IsNullable<typeof ctx.from>>(false);
                assertType<IsExact<typeof ctx.fromId, number>>(true);
            }
            if (ctx.has("widget_query")) {
                assertType<IsNullable<typeof ctx.from>>(false);
                assertType<IsExact<typeof ctx.fromId, number>>(true);
                assertType<
                    IsMutuallyAssignable<typeof ctx.chat, Chat | undefined>
                >(true);
                assertType<
                    IsExact<typeof ctx.chatId, number | undefined>
                >(true);
                assertType<
                    IsExact<typeof ctx.msgId, number | undefined>
                >(true);
            }
            if (ctx.has("shared_widget_query")) {
                assertType<IsNullable<typeof ctx.from>>(false);
                assertType<IsExact<typeof ctx.chat, undefined>>(true);
            }
            if (ctx.has("stopped_message_generation")) {
                assertType<IsNullable<typeof ctx.chat>>(false);
                assertType<IsExact<typeof ctx.chatId, number>>(true);
            }
            if (ctx.hasWidgetQuery("data")) {
                assertType<IsExact<typeof ctx.widgetQuery.data, string>>(true);
                assertType<IsNullable<typeof ctx.match>>(false);
            }
            if (ctx.has("message")) {
                assertType<
                    IsExact<typeof ctx.managedBotId, number | undefined>
                >(true);
            }
            if (ctx.has("inline_query")) {
                assertType<IsExact<typeof ctx.managedBotId, undefined>>(true);
            }
            if (ctx.has("message")) {
                assertType<
                    IsExact<typeof ctx.businessConnectionId, string | undefined>
                >(true);
            }
            if (ctx.has("message:business_connection_id")) {
                assertType<IsExact<typeof ctx.businessConnectionId, string>>(
                    true,
                );
            }
            if (ctx.has("message:managed_bot_created")) {
                assertType<IsExact<typeof ctx.managedBotId, number>>(true);
            }
            if (ctx.has("message:live_photo")) {
                assertType<IsNullable<typeof ctx.message.live_photo>>(false);
                assertType<IsNullable<typeof ctx.message.photo>>(false);
            }
        });
    });
});
