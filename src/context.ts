import type { Api } from "./api.ts";
import type {
    ApiParameters,
    ChatMessageTarget,
    EditData,
    EditTarget,
    InlineMessageTarget,
    SendData,
    SendTarget,
} from "./client.ts";
import {
    type FilterQuery,
    type FilterQueryContext,
    type FilterQueryContextCore,
    matchFilter,
} from "./filter.ts";
// Unused types are in fact used in TSDoc strings, see https://github.com/denoland/deno_lint/issues/1472
import type {
    AcceptedGiftTypes,
    ApiMethods,
    // oxlint-disable-next-line no-unused-vars
    Audio,
    BotAccessSettings,
    BotFullInfo,
    // oxlint-disable-next-line no-unused-vars
    BotSubscriptionUpdated,
    BusinessConnection,
    // oxlint-disable-next-line no-unused-vars
    BusinessMessagesDeleted,
    // oxlint-disable-next-line no-unused-vars
    CallbackQuery,
    Chat,
    // oxlint-disable-next-line no-unused-vars
    ChatBoost,
    // oxlint-disable-next-line no-unused-vars
    ChatBoostRemoved,
    // oxlint-disable-next-line no-unused-vars
    ChatBoostSource,
    // oxlint-disable-next-line no-unused-vars
    ChatBoostUpdated,
    ChatFullInfo,
    ChatInviteLink,
    // oxlint-disable-next-line no-unused-vars
    ChatJoinRequest,
    ChatMember,
    ChatMemberAdministrator,
    ChatMemberOwner,
    // oxlint-disable-next-line no-unused-vars
    ChatMemberUpdated,
    ChatPermissions,
    // oxlint-disable-next-line no-unused-vars
    ChosenInlineResult,
    // oxlint-disable-next-line no-unused-vars
    DirectMessagesTopic,
    // oxlint-disable-next-line no-unused-vars
    Document,
    EphemeralMessageParameters,
    File,
    ForumTopic,
    GameHighScore,
    InlineKeyboardMarkup,
    // oxlint-disable-next-line no-unused-vars
    InlineQuery,
    InlineQueryResult,
    InputChecklist,
    InputFile,
    InputMedia,
    InputMediaAudio,
    InputMediaDocument,
    InputMediaLivePhoto,
    InputMediaPhoto,
    InputMediaVideo,
    InputPaidMedia,
    InputPollOption,
    InputProfilePhoto,
    InputRichMessage,
    InputSticker,
    InputStoryContent,
    KeyboardButton,
    LabeledPrice,
    // oxlint-disable-next-line no-unused-vars
    ManagedBotCreated,
    // oxlint-disable-next-line no-unused-vars
    ManagedBotUpdated,
    MaskPosition,
    MaybeArray,
    Message,
    MessageEntity,
    // oxlint-disable-next-line no-unused-vars
    MessageGenerationStopped,
    MessageId,
    // oxlint-disable-next-line no-unused-vars
    MessageReactionCountUpdated,
    // oxlint-disable-next-line no-unused-vars
    MessageReactionUpdated,
    OwnedGifts,
    // oxlint-disable-next-line no-unused-vars
    PaidMediaPurchased,
    PassportElementError,
    Poll,
    // oxlint-disable-next-line no-unused-vars
    PreCheckoutQuery,
    PreparedInlineMessage,
    PreparedKeyboardButton,
    Present,
    ReactionType,
    ReactionTypeEmoji,
    SentGuestMessage,
    // oxlint-disable-next-line no-unused-vars
    SharedWidgetQuery,
    ShippingOption,
    // oxlint-disable-next-line no-unused-vars
    ShippingQuery,
    StarAmount,
    // oxlint-disable-next-line no-unused-vars
    Sticker,
    StickerSet,
    Story,
    Update,
    User,
    UserChatBoosts,
    UserProfileAudios,
    UserProfilePhotos,
    // oxlint-disable-next-line no-unused-vars
    Widget,
    // oxlint-disable-next-line no-unused-vars
    WidgetQuery,
} from "./types.ts";
export type {
    ChatMessageTarget,
    EditData,
    EditTarget,
    InlineMessageTarget,
    SendData,
    SendTarget,
};

// === Util types
/** A string or a regular expression */
export type Trigger = string | RegExp;
/** Permits `string` but gives hints. */
export type CommandTrigger =
    | (string & Record<never, never>)
    | "start"
    | "help"
    | "settings"
    | "privacy"
    | "developer_info";
/** A reaction type, or a plain reaction emoji */
export type ReactionTrigger = ReactionTypeEmoji["emoji"] | ReactionType;

/**
 * Internal helper type to convert a string literal type from `snake_case` to
 * `camelCase`.
 *
 * @internal
 */
export type SnakeToCamelCase<S extends string> = S extends
    `${infer L}_${infer R}` ? `${L}${Capitalize<SnakeToCamelCase<R>>}`
    : S;
/**
 * Internal helper type to rename all properties of an object from `snake_case`
 * to `camelCase`.
 *
 * @internal
 */
export type AliasProps<U> = {
    [K in string & keyof U as SnakeToCamelCase<K>]: U[K];
};
/**
 * An object that has all the same properties as {@link Update} (except
 * {@link Update.update_id | update_id}) but with all top-level properties
 * renamed from `snake_case` to `camelCase`. Note that any nested properties are
 * not renamed.
 *
 * Most notably, instances of {@link Context} adhere to this structure.
 */
export type CamelCaseUpdate = AliasProps<Omit<Update, "update_id">>;

// === Context probing logic
export type MatchResult<T extends Trigger> =
    | {
        hasMatch: false;
        match: undefined;
        stringMatch: undefined;
        regexMatch: undefined;
    }
    | (T extends string ? {
            hasMatch: true;
            match: T;
            stringMatch: T;
            regexMatch: undefined;
        }
        : {
            hasMatch: true;
            match: RegExpMatchArray;
            stringMatch: undefined;
            regexMatch: RegExpMatchArray;
        });
export type CommandMatchResult<T extends string> =
    | {
        hasMatch: false;
        match: undefined;
        bareMatch: undefined;
        args: undefined;
    }
    | (T extends `${infer B}@${string}` ? {
            hasMatch: true;
            match: T;
            bareMatch: B;
            args: string;
        }
        : {
            hasMatch: true;
            match: T | `${T}@${string}`;
            bareMatch: T;
            args: string;
        });
export type ReactionMatchResult<T extends ReactionTrigger> =
    | { hasMatch: false; match: undefined }
    | (T extends ReactionTypeEmoji["emoji"]
        ? { hasMatch: true; match: ReactionTypeEmoji & Record<"emoji", T> }
        : { hasMatch: true; match: T });

export type MatchExtractor<T extends Trigger> = (
    ctx: Context,
) => MatchResult<T>;
export type CommandMatchExtractor<T extends string> = (
    ctx: Context,
) => CommandMatchResult<T>;
export type ReactionMatchExtractor<
    T extends ReactionTypeEmoji["emoji"] | ReactionType,
> = (ctx: Context) => ReactionMatchResult<T>;

export interface StaticMatch {
    text<T extends Trigger>(trigger: MaybeArray<T>): MatchExtractor<T>;
    command<T extends CommandTrigger>(
        command: MaybeArray<T>,
    ): CommandMatchExtractor<T>;
    command(
        command?: MaybeArray<CommandTrigger>,
    ): CommandMatchExtractor<string>;
    reaction<T extends ReactionTrigger>(
        reaction: MaybeArray<T>,
    ): ReactionMatchExtractor<T>;
    reaction(
        reaction?: MaybeArray<ReactionTrigger>,
    ): ReactionMatchExtractor<ReactionTrigger>;
    callbackQuery<T extends Trigger>(trigger: MaybeArray<T>): MatchExtractor<T>;
    widgetQuery<T extends Trigger>(trigger: MaybeArray<T>): MatchExtractor<T>;
    sharedWidgetQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchExtractor<T>;
    gameQuery<T extends Trigger>(trigger: MaybeArray<T>): MatchExtractor<T>;
    inlineQuery<T extends Trigger>(trigger: MaybeArray<T>): MatchExtractor<T>;
    chosenInlineResult<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchExtractor<T>;
    preCheckoutQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchExtractor<T>;
    shippingQuery<T extends Trigger>(trigger: MaybeArray<T>): MatchExtractor<T>;
}

const matcher: StaticMatch = {
    text(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter([":text", ":caption"]);
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            const msg = ctx.message ?? ctx.channelPost;
            const txt = msg.text ?? msg.caption;
            return matchTriggers(txt, triggers);
        };
    },
    command(
        command?: MaybeArray<CommandTrigger>,
    ): CommandMatchExtractor<string> {
        const commands = commandSet(command);
        const has = matchFilter("::bot_command");
        return (ctx) => {
            if (!has(ctx)) return noCommandMatch();
            return matchCommandTriggers(ctx, commands);
        };
    },
    reaction(
        reaction?: MaybeArray<ReactionTrigger>,
    ): ReactionMatchExtractor<ReactionTrigger> {
        const reactions = reactionSets(reaction);
        const has = matchFilter("message_reaction");
        return (ctx) => {
            if (!has(ctx)) return noReactionMatch();
            return matchReactionTriggers(ctx, reactions);
        };
    },
    callbackQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("callback_query:data");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.callbackQuery.data, triggers);
        };
    },
    widgetQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("widget_query");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.widgetQuery.data, triggers);
        };
    },
    sharedWidgetQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("shared_widget_query");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.sharedWidgetQuery.data, triggers);
        };
    },
    gameQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("callback_query:game_short_name");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.callbackQuery.game_short_name, triggers);
        };
    },
    inlineQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("inline_query");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.inlineQuery.query, triggers);
        };
    },
    chosenInlineResult(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("chosen_inline_result");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.chosenInlineResult.result_id, triggers);
        };
    },
    preCheckoutQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("pre_checkout_query");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(
                ctx.preCheckoutQuery.invoice_payload,
                triggers,
            );
        };
    },
    shippingQuery(trigger) {
        const triggers = [...toArray(trigger)];
        const has = matchFilter("shipping_query");
        return (ctx) => {
            if (!has(ctx)) return noMatch();
            return matchTriggers(ctx.shippingQuery.invoice_payload, triggers);
        };
    },
};

/**
 * Collection of helper methods that can create predicate functions. Each
 * predicate function can be used to check context objects for having a
 * different property, such as containing a command, matching a filter query,
 * and so on.
 *
 * This is the type of the static `Context.has` property. It can be used as
 * follows.
 *
 * ```ts
 * const hasCommand = Context.has.command("start");
 *
 * // later:
 * if (hasCommand(ctx)) {
 *   // handle /start command
 *   const args = ctx.match;
 * }
 * ```
 */
export interface StaticHas {
    /**
     * Generates a predicate function that can test context objects for matching
     * the given filter query. This uses the same logic as `bot.on`.
     *
     * @param filter The filter query to check
     */
    filterQuery<Q extends FilterQuery>(
        filter: Q | Q[],
    ): <C extends Context>(ctx: C) => ctx is FilterQueryContext<C, Q>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given text, or for the text to match the given regular
     * expression. This uses the same logic as `bot.hears`.
     *
     * @param trigger The string or regex to match
     */
    text(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is HearsContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing a command. This uses the same logic as `bot.command`.
     *
     * @param command The command to match
     */
    command(
        command?: MaybeArray<CommandTrigger>,
    ): <C extends Context>(ctx: C) => ctx is CommandContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing a message reaction update. This uses the same logic as
     * `bot.reaction`.
     *
     * @param reaction The reaction to test against, omit to match any reaction
     */
    reaction(
        reaction?: MaybeArray<ReactionTrigger>,
    ): <C extends Context>(ctx: C) => ctx is ReactionContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * belonging to a chat with the given chat type. This uses the same logic as
     * `bot.chatType`.
     *
     * @param chatType The chat type to match
     */
    chatType<T extends Chat["type"]>(
        chatType: MaybeArray<T>,
    ): <C extends Context>(ctx: C) => ctx is ChatTypeContext<C, T>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given callback query, or for the callback query data to
     * match the given regular expression. This uses the same logic as
     * `bot.callbackQuery`.
     *
     * @param trigger The string or regex to match
     */
    callbackQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is CallbackQueryContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given widget query, or for the widget query data to match
     * the given regular expression. This uses the same logic as
     * `bot.widgetQuery`.
     *
     * @param trigger The string or regex to match
     */
    widgetQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is WidgetQueryContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given shared widget query, or for the shared widget query
     * data to match the given regular expression. This uses the same logic as
     * `bot.sharedWidgetQuery`.
     *
     * @param trigger The string or regex to match
     */
    sharedWidgetQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is SharedWidgetQueryContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given game query, or for the game name to match the given
     * regular expression. This uses the same logic as `bot.gameQuery`.
     *
     * @param trigger The string or regex to match
     */
    gameQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is GameQueryContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given inline query, or for the inline query to match the
     * given regular expression. This uses the same logic as `bot.inlineQuery`.
     *
     * @param trigger The string or regex to match
     */
    inlineQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is InlineQueryContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the chosen inline result, or for the chosen inline result to
     * match the given regular expression.
     *
     * @param trigger The string or regex to match
     */
    chosenInlineResult(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is ChosenInlineResultContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given pre-checkout query, or for the pre-checkout query
     * payload to match the given regular expression. This uses the same logic
     * as `bot.preCheckoutQuery`.
     *
     * @param trigger The string or regex to match
     */
    preCheckoutQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is PreCheckoutQueryContext<C>;
    /**
     * Generates a predicate function that can test context objects for
     * containing the given shipping query, or for the shipping query to match
     * the given regular expression. This uses the same logic as
     * `bot.shippingQuery`.
     *
     * @param trigger The string or regex to match
     */
    shippingQuery(
        trigger: MaybeArray<Trigger>,
    ): <C extends Context>(ctx: C) => ctx is ShippingQueryContext<C>;
}
const checker: StaticHas = {
    filterQuery<Q extends FilterQuery>(filter: Q | Q[]) {
        const pred = matchFilter(filter);
        return <C extends Context>(ctx: C): ctx is FilterQueryContext<C, Q> =>
            pred(ctx);
    },
    text(trigger: MaybeArray<Trigger>) {
        const check = Context.match.text(trigger);
        return <C extends Context>(ctx: C): ctx is HearsContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    command(command?: MaybeArray<CommandTrigger>) {
        const check = Context.match.command(command);
        return <C extends Context>(ctx: C): ctx is CommandContext<C> =>
            assignCommandMatchResult(ctx, check(ctx));
    },
    reaction(reaction) {
        const check = Context.match.reaction(reaction);
        return <C extends Context>(ctx: C): ctx is ReactionContext<C> =>
            check(ctx).hasMatch;
    },
    chatType<T extends Chat["type"]>(chatType: MaybeArray<T>) {
        const set = new Set<Chat["type"]>(toArray(chatType));
        return <C extends Context>(ctx: C): ctx is ChatTypeContext<C, T> =>
            ctx.chat?.type !== undefined && set.has(ctx.chat.type);
    },
    callbackQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.callbackQuery(trigger);
        return <C extends Context>(ctx: C): ctx is CallbackQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    widgetQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.widgetQuery(trigger);
        return <C extends Context>(ctx: C): ctx is WidgetQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    sharedWidgetQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.sharedWidgetQuery(trigger);
        return <C extends Context>(
            ctx: C,
        ): ctx is SharedWidgetQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    gameQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.gameQuery(trigger);
        return <C extends Context>(ctx: C): ctx is GameQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    inlineQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.inlineQuery(trigger);
        return <C extends Context>(ctx: C): ctx is InlineQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    chosenInlineResult(trigger: MaybeArray<Trigger>) {
        const check = Context.match.chosenInlineResult(trigger);
        return <C extends Context>(
            ctx: C,
        ): ctx is ChosenInlineResultContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    preCheckoutQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.preCheckoutQuery(trigger);
        return <C extends Context>(
            ctx: C,
        ): ctx is PreCheckoutQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
    shippingQuery(trigger: MaybeArray<Trigger>) {
        const check = Context.match.shippingQuery(trigger);
        return <C extends Context>(ctx: C): ctx is ShippingQueryContext<C> =>
            assignMatchResult(ctx, check(ctx));
    },
};

// === Context class
/**
 * When your bot receives a message, Telegram sends an update object to your
 * bot. The update contains information about the chat, the user, and of course
 * the message itself. There are numerous other updates, too:
 * https://core.telegram.org/bots/api#update
 *
 * When grammY receives an update, it wraps this update into a context object
 * for you. Context objects are commonly named `ctx`. A context object does two
 * things:
 *
 * 1. **`ctx.update`** holds the update object that you can use to process the
 *    message. This includes providing useful shortcuts for the update, for
 *    instance, `ctx.msg` is a shortcut that gives you the message object from
 *    the update—no matter whether it is contained in `ctx.update.message`, or
 *    `ctx.update.edited_message`, or `ctx.update.channel_post`, or
 *    `ctx.update.edited_channel_post`.
 * 2. **`ctx.api`** gives you access to the full Telegram Bot API so that you
 *    can directly call any method, such as responding via
 *    `ctx.api.sendMessage`. Also here, the context objects has some useful
 *    shortcuts for you. For instance, if you want to send a message to the same
 *    chat that a message comes from (i.e. just respond to a user) you can call
 *    `ctx.send`. This is nothing but a wrapper for `ctx.api.sendMessage` with
 *    the right `chat_id` pre-filled for you. Almost all methods of the Telegram
 *    Bot API have their own shortcut directly on the context object, so you
 *    probably never really have to use `ctx.api` at all.
 *
 * This context object is then passed to all of the listeners (called
 * middleware) that you register on your bot. Because this is so useful, the
 * context object is often used to hold more information. One example are
 * sessions (a chat-specific data storage that is stored in a database), and
 * another example is `ctx.match` that is used by `bot.command` and other
 * methods to keep information about how a regular expression was matched.
 *
 * Read up about middleware on the [website](https://grammy.dev/guide/context)
 * if you want to know more about the powerful opportunities that lie in context
 * objects, and about how grammY implements them.
 */
export class Context implements CamelCaseUpdate {
    /**
     * Used by command handlers to provide command arguments
     */
    public args: string | undefined = undefined;
    /**
     * Used by some middleware to store information about how a certain regular
     * expression was matched.
     */
    public match: string | RegExpMatchArray | undefined = undefined;

    /**
     * Constructs a new context object for an incomding update. This constructor
     * is invoked internally by grammY for every update object that is being
     * handled.
     *
     * If you think that you must construct your own context objects, you are
     * probably doing something wrong.
     *
     * @internal
     *
     * @param update The update that is being handled
     * @param api An API instance to use when calling methods
     * @param me A object containing bot information
     */
    constructor(
        /**
         * The update object that is contained in the context.
         */
        public readonly update: Update,
        /**
         * An API instance that allows you to call any method of the Telegram
         * Bot API.
         */
        public readonly api: Api,
        /**
         * Information about the bot itself.
         */
        public readonly me: BotFullInfo,
    ) {}

    // UPDATE SHORTCUTS

    // Keep in sync with types in `filter.ts`.
    /**
     * Alias for {@link update | ctx.update}{@link Update.message | .message}. New incoming message of any kind - text, photo, sticker, etc.
     */
    get message(): Update["message"] {
        return this.update.message;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.edited_message | .edited_message}. New version of a message that is known to the bot and was edited. This update may at times be triggered by changes to message fields that are either unavailable or not actively used by your bot.
     */
    get editedMessage(): Update["edited_message"] {
        return this.update.edited_message;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.channel_post | .channel_post}. New incoming channel post of any kind - text, photo, sticker, etc.
     */
    get channelPost(): Update["channel_post"] {
        return this.update.channel_post;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.edited_channel_post | .edited_channel_post}. New version of a channel post that is known to the bot and was edited. This update may at times be triggered by changes to message fields that are either unavailable or not actively used by your bot.
     */
    get editedChannelPost(): Update["edited_channel_post"] {
        return this.update.edited_channel_post;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.business_connection | .business_connection}. The bot was connected to or disconnected from a business account, or a user edited an existing connection with the bot.
     */
    get businessConnection(): Update["business_connection"] {
        return this.update.business_connection;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.business_message | .business_message}. New message from a connected business account.
     */
    get businessMessage(): Update["business_message"] {
        return this.update.business_message;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.edited_business_message | .edited_business_message}. New version of a message from a connected business account.
     */
    get editedBusinessMessage(): Update["edited_business_message"] {
        return this.update.edited_business_message;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.deleted_business_messages | .deleted_business_messages}. Messages were deleted from a connected business account.
     */
    get deletedBusinessMessages(): Update["deleted_business_messages"] {
        return this.update.deleted_business_messages;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.guest_message | .guest_message}. New guest message. The bot can use the field _Message.guest_query_id_ and the method {@link answerGuestQuery} to send a message in response.
     */
    get guestMessage(): Update["guest_message"] {
        return this.update.guest_message;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.stopped_message_generation | .stopped_message_generation}. A user asked the bot to stop the generation of a message
     */
    get stoppedMessageGeneration(): Update["stopped_message_generation"] {
        return this.update.stopped_message_generation;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.message_reaction | .message_reaction}. A reaction to a message was changed by a user. The bot must be an administrator in the chat and must explicitly specify `"message_reaction"` in the list of _allowed_updates_ to receive these updates. The update isn't received for reactions set by bots.
     */
    get messageReaction(): Update["message_reaction"] {
        return this.update.message_reaction;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.message_reaction_count | .message_reaction_count}. Reactions to a message with anonymous reactions were changed. The bot must be an administrator in the chat and must explicitly specify `"message_reaction_count"` in the list of _allowed_updates_ to receive these updates. The updates are grouped and can be sent with delay up to a few minutes.
     */
    get messageReactionCount(): Update["message_reaction_count"] {
        return this.update.message_reaction_count;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.inline_query | .inline_query}. New incoming {@link https://core.telegram.org/bots/api#inline-mode | inline} query.
     */
    get inlineQuery(): Update["inline_query"] {
        return this.update.inline_query;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.chosen_inline_result | .chosen_inline_result}. The result of an {@link https://core.telegram.org/bots/api#inline-mode | inline} query that was chosen by a user and sent to their chat partner. Please see our documentation on the {@link https://core.telegram.org/bots/inline#collecting-feedback | feedback collecting} for details on how to enable these updates for your bot.
     */
    get chosenInlineResult(): Update["chosen_inline_result"] {
        return this.update.chosen_inline_result;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.callback_query | .callback_query}. New incoming callback query.
     */
    get callbackQuery(): Update["callback_query"] {
        return this.update.callback_query;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.widget_query | .widget_query}. New incoming query from a widget in a message sent by the bot or via the bot
     */
    get widgetQuery(): Update["widget_query"] {
        return this.update.widget_query;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.shared_widget_query | .shared_widget_query}. New incoming query from a forwarded message with a shared widget
     */
    get sharedWidgetQuery(): Update["shared_widget_query"] {
        return this.update.shared_widget_query;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.shipping_query | .shipping_query}. New incoming shipping query. Only for invoices with flexible price.
     */
    get shippingQuery(): Update["shipping_query"] {
        return this.update.shipping_query;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.pre_checkout_query | .pre_checkout_query}. New incoming pre-checkout query. Contains full information about checkout.
     */
    get preCheckoutQuery(): Update["pre_checkout_query"] {
        return this.update.pre_checkout_query;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.purchased_paid_media | .purchased_paid_media}. A user purchased paid media with a non-empty payload sent by the bot in a non-channel chat.
     */
    get purchasedPaidMedia(): Update["purchased_paid_media"] {
        return this.update.purchased_paid_media;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.poll | .poll}. New poll state. Bots receive only updates about manually stopped polls and polls, which are sent by the bot.
     */
    get poll(): Update["poll"] {
        return this.update.poll;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.poll_answer | .poll_answer}. A user changed their answer in a non-anonymous poll. Bots receive new votes only in polls that were sent by the bot itself.
     */
    get pollAnswer(): Update["poll_answer"] {
        return this.update.poll_answer;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.my_chat_member | .my_chat_member}. The bot's chat member status was updated in a chat. For private chats, this update is received only when the bot is blocked or unblocked by the user.
     */
    get myChatMember(): Update["my_chat_member"] {
        return this.update.my_chat_member;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.chat_member | .chat_member}. A chat member's status was updated in a chat. The bot must be an administrator in the chat and must explicitly specify `"chat_member"` in the list of _allowed_updates_ to receive these updates.
     */
    get chatMember(): Update["chat_member"] {
        return this.update.chat_member;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.chat_join_request | .chat_join_request}. A request to join the chat has been sent. The bot must have the _can_invite_users_ administrator right in the chat to receive these updates.
     */
    get chatJoinRequest(): Update["chat_join_request"] {
        return this.update.chat_join_request;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.chat_boost | .chat_boost}. A chat boost was added or changed. The bot must be an administrator in the chat to receive these updates.
     */
    get chatBoost(): Update["chat_boost"] {
        return this.update.chat_boost;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.removed_chat_boost | .removed_chat_boost}. A boost was removed from a chat. The bot must be an administrator in the chat to receive these updates.
     */
    get removedChatBoost(): Update["removed_chat_boost"] {
        return this.update.removed_chat_boost;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.managed_bot | .managed_bot}. A new bot was created to be managed by the bot, or token or owner of a managed bot was changed.
     */
    get managedBot(): Update["managed_bot"] {
        return this.update.managed_bot;
    }
    /**
     * Alias for {@link update | ctx.update}{@link Update.subscription | .subscription}. User payment subscription has changed.
     */
    get subscription(): Update["subscription"] {
        return this.update.subscription;
    }

    // AGGREGATION SHORTCUTS

    /**
     * Get the message object from wherever possible. Source are:
     *
     * - {@link message | ctx.message}
     * - {@link editedMessage | ctx.editedMessage}
     * - {@link channelPost | ctx.channelPost}
     * - {@link editedChannelPost | ctx.editedChannelPost}
     * - {@link businessMessage | ctx.businessMessage}
     * - {@link editedBusinessMessage | ctx.editedBusinessMessage}
     * - {@link guestMessage | ctx.guestMessage}
     * - {@link callbackQuery | ctx.callbackQuery}{@link CallbackQuery.message | ?.message}
     */
    get msg(): Message | undefined {
        // Keep in sync with types in `filter.ts`.
        return (
            this.message ??
                this.editedMessage ??
                this.channelPost ??
                this.editedChannelPost ??
                this.businessMessage ??
                this.editedBusinessMessage ??
                this.guestMessage ??
                this.callbackQuery?.message
        );
    }
    /**
     * Get the message text from wherever possible. Sources are:
     *
     * - {@link msg | ctx.msg}{@link Message.text | ?.text}
     * - {@link msg | ctx.msg}{@link Message.caption | ?.caption}
     */
    get txt(): string | undefined {
        // Keep in sync with types in `filter.ts`.
        const m = this.msg;
        return m?.text ?? m?.caption;
    }
    /**
     * Get the message identifier from wherever possible. Sources are:
     *
     * - {@link msg | ctx.msg}{@link Message.message_id | ?.message_id}
     * - {@link widgetQuery | ctx.widgetQuery}{@link WidgetQuery.message_id | ?.message_id}
     * - {@link messageReaction | ctx.messageReaction}{@link MessageReactionUpdated.message_id | ?.message_id}
     * - {@link messageReactionCount | ctx.messageReactionCount}{@link MessageReactionCountUpdated.message_id | ?.message_id}
     */
    get msgId(): number | undefined {
        // Keep in sync with types in `filter.ts`.
        return (
            this.msg ??
                this.widgetQuery ??
                this.messageReaction ??
                this.messageReactionCount
        )?.message_id;
    }
    /**
     * Get the inline message identifier from wherever possible. Sources are:
     *
     * - {@link callbackQuery | ctx.callbackQuery}{@link CallbackQuery.inline_message_id | ?.inline_message_id}
     * - {@link widgetQuery | ctx.widgetQuery}{@link WidgetQuery.inline_message_id | ?.inline_message_id}
     * - {@link chosenInlineResult | ctx.chosenInlineResult}{@link ChosenInlineResult.inline_message_id | ?.inline_message_id}
     */
    get inlineMessageId(): string | undefined {
        return (
            this.callbackQuery ??
                this.widgetQuery ??
                this.chosenInlineResult
        )?.inline_message_id;
    }
    /**
     * Get the chat object from wherever possible. Sources are:
     *
     * - {@link msg | ctx.msg}{@link Message.chat | ?.chat}
     * - {@link widgetQuery | ctx.widgetQuery}{@link WidgetQuery.chat | ?.chat}
     * - {@link deletedBusinessMessages | ctx.deletedBusinessMessages}{@link BusinessMessagesDeleted.chat | ?.chat}
     * - {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.chat | ?.chat}
     * - {@link messageReaction | ctx.messageReaction}{@link MessageReactionUpdated.chat | ?.chat}
     * - {@link messageReactionCount | ctx.messageReactionCount}{@link MessageReactionCountUpdated.chat | ?.chat}
     * - {@link myChatMember | ctx.myChatMember}{@link ChatMemberUpdated.chat | ?.chat}
     * - {@link chatMember | ctx.chatMember}{@link ChatMemberUpdated.chat | ?.chat}
     * - {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | ?.chat}
     * - {@link chatBoost | ctx.chatBoost}{@link ChatBoostUpdated.chat | ?.chat}
     * - {@link removedChatBoost | ctx.removedChatBoost}{@link ChatBoostRemoved.chat | ?.chat}
     */
    get chat(): Chat | undefined {
        // Keep in sync with types in `filter.ts`.
        return (
            this.msg ??
                this.widgetQuery ??
                this.deletedBusinessMessages ??
                this.stoppedMessageGeneration ??
                this.messageReaction ??
                this.messageReactionCount ??
                this.myChatMember ??
                this.chatMember ??
                this.chatJoinRequest ??
                this.chatBoost ??
                this.removedChatBoost
        )?.chat;
    }
    /**
     * Gets the chat identifier from wherever possible. Sources are:
     *
     * - {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.user_chat_id | ?.user_chat_id}
     * - {@link chat | ctx.chat}{@link Chat.id | ?.id}
     * - {@link businessConnection | ctx.businessConnection}{@link BusinessConnection.user_chat_id | ?.user_chat_id}
     */
    get chatId(): number | undefined {
        // Keep in sync with types in `filter.ts`.
        return this.chatJoinRequest?.user_chat_id ?? this.chat?.id ??
            this.businessConnection?.user_chat_id;
    }
    /**
     * Get the user object from wherever possible. Sources are:
     *
     * - {@link businessConnection | ctx.businessConnection}{@link BusinessConnection.user | ?.user}
     * - {@link messageReaction | ctx.messageReaction}{@link MessageReactionUpdated.user | ?.user}
     * - {@link managedBot | ctx.managedBot}{@link ManagedBotUpdated.user | ?.user}
     * - {@link chatBoost | ctx.chatBoost}{@link ChatBoostUpdated.boost | ?.boost}{@link ChatBoost.source | ?.source}{@link ChatBoostSource.user | ?.user}
     * - {@link removedChatBoost | ctx.removedChatBoost}{@link ChatBoostRemoved.source | ?.source}{@link ChatBoostSource.user | ?.user}
     * - {@link subscription | ctx.subscription}{@link BotSubscriptionUpdated.user | ?.user}
     * - {@link pollAnswer | ctx.pollAnswer}{@link PollAnswer.user | ?.user}
     * - {@link callbackQuery | ctx.callbackQuery}{@link CallbackQuery.from | ?.from}
     * - {@link widgetQuery | ctx.widgetQuery}{@link WidgetQuery.from | ?.from}
     * - {@link sharedWidgetQuery | ctx.sharedWidgetQuery}{@link SharedWidgetQuery.from | ?.from}
     * - {@link message | ctx.message}{@link Message.from | ?.from}
     * - {@link editedMessage | ctx.editedMessage}{@link Message.from | ?.from}
     * - {@link channelPost | ctx.channelPost}{@link Message.from | ?.from}
     * - {@link editedChannelPost | ctx.editedChannelPost}{@link Message.from | ?.from}
     * - {@link businessMessage | ctx.businessMessage}{@link Message.from | ?.from}
     * - {@link editedBusinessMessage | ctx.editedBusinessMessage}{@link Message.from | ?.from}
     * - {@link guestMessage | ctx.guestMessage}{@link Message.from | ?.from}
     * - {@link inlineQuery | ctx.inlineQuery}{@link InlineQuery.from | ?.from}
     * - {@link chosenInlineResult | ctx.chosenInlineResult}{@link ChosenInlineResult.from | ?.from}
     * - {@link shippingQuery | ctx.shippingQuery}{@link ShippingQuery.from | ?.from}
     * - {@link preCheckoutQuery | ctx.preCheckoutQuery}{@link PreCheckoutQuery.from | ?.from}
     * - {@link myChatMember | ctx.myChatMember}{@link ChatMemberUpdated.from | ?.from}
     * - {@link chatMember | ctx.chatMember}{@link ChatMemberUpdated.from | ?.from}
     * - {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.from | ?.from}
     * - {@link purchasedPaidMedia | ctx.purchasedPaidMedia}{@link PaidMediaPurchased.from | ?.from}
     */
    get from(): User | undefined {
        // Keep in sync with types in `filter.ts`.
        return (
            this.businessConnection ??
                this.messageReaction ??
                this.managedBot ??
                (this.chatBoost?.boost ?? this.removedChatBoost)?.source ??
                this.subscription ??
                this.pollAnswer
        )?.user ??
            (
                this.callbackQuery ??
                    this.widgetQuery ??
                    this.sharedWidgetQuery ??
                    this.msg ??
                    this.inlineQuery ??
                    this.chosenInlineResult ??
                    this.shippingQuery ??
                    this.preCheckoutQuery ??
                    this.myChatMember ??
                    this.chatMember ??
                    this.chatJoinRequest ??
                    this.purchasedPaidMedia
            )?.from;
    }
    /**
     * Get the user identifier from wherever possible. Sources are:
     *
     * - {@link from | ctx.from}{@link User.id | ?.id}
     */
    get fromId(): number | undefined {
        // Keep in sync with types in `filter.ts`.
        return this.from?.id;
    }
    /**
     * Gets the user identifier of a managed bot from wherever possible. Sources are:
     *
     * - {@link managedBot | ctx.managedBot}{@link ManagedBotUpdated.bot | ?.bot}{@link User.id | ?.id}
     * - {@link msg | ctx.msg}{@link Message.managed_bot_created | ?.managed_bot_created}{@link ManagedBotCreated.bot | ?.bot}{@link User.id | ?.id}
     */
    get managedBotId(): number | undefined {
        // Keep in sync with types in `filter.ts`.
        return (this.managedBot ?? this.msg?.managed_bot_created)?.bot?.id;
    }
    /**
     * Get the business connection identifier from wherever possible. Sources are:
     *
     * - {@link msg | ctx.msg}{@link Message.business_connection_id | ?.business_connection_id}
     * - {@link businessConnection | ctx.businessConnection}{@link BusinessConnection.id | ?.id}
     * - {@link deletedBusinessMessages | ctx.deletedBusinessMessages}{@link BusinessMessagesDeleted.business_connection_id | ?.business_connection_id}
     */
    get businessConnectionId(): string | undefined {
        // Keep in sync with types in `filter.ts`.
        return this.msg?.business_connection_id ??
            this.businessConnection?.id ??
            this.deletedBusinessMessages?.business_connection_id;
    }
    /**
     * Get entities and their text. Extracts the text from
     * {@link msg | ctx.msg}{@link Message.text | .text} or
     * {@link msg | ctx.msg}{@link Message.caption | .caption}. Returns an empty
     * array if one there are no text or entities in the message.
     *
     * You can filter specific entity types by passing the `types` parameter.
     * Example:
     *
     * ```ts
     * ctx.entities() // Returns all entity types
     * ctx.entities('url') // Returns only url entities
     * ctx.entities(['url', 'email']) // Returns url and email entities
     * ```
     *
     * @param types Types of entities to return. Omit to get all entities.
     * @returns Array of entities and their texts, or empty array when there's no text
     */
    entities(): Array<
        MessageEntity & {
            /** Slice of the message text that contains this entity */
            text: string;
        }
    >;
    entities<T extends MessageEntity["type"]>(
        types: MaybeArray<T>,
    ): Array<
        MessageEntity & {
            type: T;
            /** Slice of the message text that contains this entity */
            text: string;
        }
    >;
    entities(types?: MaybeArray<MessageEntity["type"]>) {
        const message = this.msg;
        if (message === undefined) return [];
        const text = message.text ?? message.caption;
        if (text === undefined) return [];
        let entities = message.entities ?? message.caption_entities;
        if (entities === undefined) return [];

        if (typeof types === "string") {
            entities = entities.filter((entity) => entity.type === types);
        } else if (types !== undefined) {
            entities = entities.filter((entity) => types.includes(entity.type));
        }

        return entities.map((entity) => ({
            ...entity,
            text: text.substring(entity.offset, entity.offset + entity.length),
        }));
    }
    /**
     * Find out which reactions were added and removed in a `message_reaction`
     * update. This method looks at
     * {@link messageReaction | ctx.messageReaction} and computes the difference
     * between the old reaction and the new reaction. It also groups the
     * reactions by emoji reactions and custom emoji reactions. For example, the
     * resulting object could look like this:
     * ```ts
     * {
     *   emoji: ['👍', '🎉']
     *   emojiAdded: ['🎉'],
     *   emojiKept: ['👍'],
     *   emojiRemoved: [],
     *   customEmoji: [],
     *   customEmojiAdded: [],
     *   customEmojiKept: [],
     *   customEmojiRemoved: ['id0123'],
     *   paid: true,
     *   paidAdded: false,
     *   paidRemoved: false,
     * }
     * ```
     * In the above example, a tada reaction was added by the user, and a custom
     * emoji reaction with the custom emoji 'id0123' was removed in the same
     * update. The user had already reacted with a thumbs up reaction and a paid
     * star reaction, which they left both unchanged. As a result, the current
     * reaction by the user is thumbs up, tada, and a paid reaction. Note that
     * the current reaction (all emoji reactions regardless of type in one list)
     * can also be obtained from `ctx.messageReaction.new_reaction`.
     *
     * Remember that reaction updates only include information about the
     * reaction of a specific user. The respective message may have many more
     * reactions by other people which will not be included in this update.
     *
     * @returns An object containing information about the reaction update
     */
    reactions(): {
        /** Emoji currently present in this user's reaction */
        emoji: ReactionTypeEmoji["emoji"][];
        /** Emoji newly added to this user's reaction */
        emojiAdded: ReactionTypeEmoji["emoji"][];
        /** Emoji not changed by the update to this user's reaction */
        emojiKept: ReactionTypeEmoji["emoji"][];
        /** Emoji removed from this user's reaction */
        emojiRemoved: ReactionTypeEmoji["emoji"][];
        /** Custom emoji currently present in this user's reaction */
        customEmoji: string[];
        /** Custom emoji newly added to this user's reaction */
        customEmojiAdded: string[];
        /** Custom emoji not changed by the update to this user's reaction */
        customEmojiKept: string[];
        /** Custom emoji removed from this user's reaction */
        customEmojiRemoved: string[];
        /**
         * `true` if a paid reaction is currently present in this user's
         * reaction, and `false` otherwise
         */
        paid: boolean;
        /**
         * `true` if a paid reaction was newly added to this user's reaction,
         * and `false` otherwise
         */
        paidAdded: boolean;
    } {
        const emoji: ReactionTypeEmoji["emoji"][] = [];
        const emojiAdded: ReactionTypeEmoji["emoji"][] = [];
        const emojiKept: ReactionTypeEmoji["emoji"][] = [];
        const emojiRemoved: ReactionTypeEmoji["emoji"][] = [];
        const customEmoji: string[] = [];
        const customEmojiAdded: string[] = [];
        const customEmojiKept: string[] = [];
        const customEmojiRemoved: string[] = [];
        let paid = false;
        let paidAdded = false;
        const r = this.messageReaction;
        if (r !== undefined) {
            const { old_reaction, new_reaction } = r;
            // group all current emoji in `emoji` and `customEmoji`
            for (const reaction of new_reaction) {
                if (reaction.type === "emoji") {
                    emoji.push(reaction.emoji);
                } else if (reaction.type === "custom_emoji") {
                    customEmoji.push(reaction.custom_emoji_id);
                } else if (reaction.type === "paid") {
                    paid = paidAdded = true;
                } else {
                    reaction satisfies never;
                }
            }
            // temporarily move all old emoji to the *Removed arrays
            for (const reaction of old_reaction) {
                if (reaction.type === "emoji") {
                    emojiRemoved.push(reaction.emoji);
                } else if (reaction.type === "custom_emoji") {
                    customEmojiRemoved.push(reaction.custom_emoji_id);
                } else if (reaction.type === "paid") {
                    paidAdded = false;
                } else {
                    reaction satisfies never;
                }
            }
            // temporarily move all new emoji to the *Added arrays
            emojiAdded.push(...emoji);
            customEmojiAdded.push(...customEmoji);
            // drop common emoji from both lists and add them to `emojiKept`
            for (let i = 0; i < emojiRemoved.length; i++) {
                const len = emojiAdded.length;
                if (len === 0) break;
                const rem = emojiRemoved[i];
                for (let j = 0; j < len; j++) {
                    if (rem === emojiAdded[j]) {
                        emojiKept.push(rem);
                        emojiRemoved.splice(i, 1);
                        emojiAdded.splice(j, 1);
                        i--;
                        break;
                    }
                }
            }
            // drop common custom emoji from both lists and add them to `customEmojiKept`
            for (let i = 0; i < customEmojiRemoved.length; i++) {
                const len = customEmojiAdded.length;
                if (len === 0) break;
                const rem = customEmojiRemoved[i];
                for (let j = 0; j < len; j++) {
                    if (rem === customEmojiAdded[j]) {
                        customEmojiKept.push(rem);
                        customEmojiRemoved.splice(i, 1);
                        customEmojiAdded.splice(j, 1);
                        i--;
                        break;
                    }
                }
            }
        }
        return {
            emoji,
            emojiAdded,
            emojiKept,
            emojiRemoved,
            customEmoji,
            customEmojiAdded,
            customEmojiKept,
            customEmojiRemoved,
            paid,
            paidAdded,
        };
    }

    // PROBING SHORTCUTS

    static match: StaticMatch = matcher;
    matchText<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.text(trigger)(this);
    }
    matchCommand<T extends CommandTrigger>(
        command: MaybeArray<T>,
    ): CommandMatchResult<T>;
    matchCommand(
        command?: MaybeArray<CommandTrigger>,
    ): CommandMatchResult<string>;
    matchCommand(
        command?: MaybeArray<CommandTrigger>,
    ): CommandMatchResult<string> {
        return Context.match.command(command)(this);
    }
    matchReaction<T extends ReactionTrigger>(
        reaction: MaybeArray<T>,
    ): ReactionMatchResult<T>;
    matchReaction(
        reaction?: MaybeArray<ReactionTrigger>,
    ): ReactionMatchResult<ReactionTrigger>;
    matchReaction(
        reaction?: MaybeArray<ReactionTrigger>,
    ): ReactionMatchResult<ReactionTrigger> {
        return Context.match.reaction(reaction)(this);
    }
    matchCallbackQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.callbackQuery(trigger)(this);
    }
    matchWidgetQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.widgetQuery(trigger)(this);
    }
    matchSharedWidgetQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.sharedWidgetQuery(trigger)(this);
    }
    matchGameQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.gameQuery(trigger)(this);
    }
    matchInlineQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.inlineQuery(trigger)(this);
    }
    matchChosenInlineResult<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.chosenInlineResult(trigger)(this);
    }
    matchPreCheckoutQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.preCheckoutQuery(trigger)(this);
    }
    matchShippingQuery<T extends Trigger>(
        trigger: MaybeArray<T>,
    ): MatchResult<T> {
        return Context.match.shippingQuery(trigger)(this);
    }

    /**
     * `Context.has` is an object that contains a number of useful functions for
     * probing context objects. Each of these functions can generate a predicate
     * function, to which you can pass context objects in order to check if a
     * condition holds for the respective context object.
     *
     * For example, you can call `Context.has.filterQuery(":text")` to generate
     * a predicate function that tests context objects for containing text:
     * ```ts
     * const hasText = Context.has.filterQuery(":text");
     *
     * if (hasText(ctx0)) {} // `ctx0` matches the filter query `:text`
     * if (hasText(ctx1)) {} // `ctx1` matches the filter query `:text`
     * if (hasText(ctx2)) {} // `ctx2` matches the filter query `:text`
     * ```
     * These predicate functions are used internally by the has-methods that are
     * installed on every context object. This means that calling
     * `ctx.has(":text")` is equivalent to
     * `Context.has.filterQuery(":text")(ctx)`.
     */
    static has = checker;
    /**
     * Returns `true` if this context object matches the given filter query, and
     * `false` otherwise. This uses the same logic as `bot.on`.
     *
     * @param filter The filter query to check
     */
    has<Q extends FilterQuery>(
        filter: Q | Q[],
    ): this is FilterQueryContextCore<Q> {
        return Context.has.filterQuery(filter)(this);
    }
    /**
     * Returns `true` if this context object contains the given text, or if it
     * contains text that matches the given regular expression. It returns
     * `false` otherwise. This uses the same logic as `bot.hears`.
     *
     * @param trigger The string or regex to match
     */
    hasText(trigger: MaybeArray<Trigger>): this is HearsContextCore {
        return Context.has.text(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given command, and
     * `false` otherwise. This uses the same logic as `bot.command`.
     *
     * @param command The command to match
     */
    hasCommand(
        command?: MaybeArray<CommandTrigger>,
    ): this is CommandContextCore {
        return Context.has.command(command)(this);
    }
    hasReaction(
        reaction?: MaybeArray<ReactionTrigger>,
    ): this is ReactionContextCore {
        return Context.has.reaction(reaction)(this);
    }
    /**
     * Returns `true` if this context object belongs to a chat with the given
     * chat type, and `false` otherwise. This uses the same logic as
     * `bot.chatType`.
     *
     * @param chatType The chat type to match
     */
    hasChatType<T extends Chat["type"]>(
        chatType: MaybeArray<T>,
    ): this is ChatTypeContextCore<T> {
        return Context.has.chatType(chatType)(this);
    }
    /**
     * Returns `true` if this context object contains the given callback query,
     * or if the contained callback query data matches the given regular
     * expression. It returns `false` otherwise. This uses the same logic as
     * `bot.callbackQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasCallbackQuery(
        trigger: MaybeArray<Trigger>,
    ): this is CallbackQueryContextCore {
        return Context.has.callbackQuery(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given widget query, or
     * if the contained widget query data matches the given regular expression.
     * It returns `false` otherwise. This uses the same logic as
     * `bot.widgetQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasWidgetQuery(
        trigger: MaybeArray<Trigger>,
    ): this is WidgetQueryContextCore {
        return Context.has.widgetQuery(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given shared widget
     * query, or if the contained shared widget query data matches the given
     * regular expression. It returns `false` otherwise. This uses the same
     * logic as `bot.sharedWidgetQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasSharedWidgetQuery(
        trigger: MaybeArray<Trigger>,
    ): this is SharedWidgetQueryContextCore {
        return Context.has.sharedWidgetQuery(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given game query, or
     * if the contained game query matches the given regular expression. It
     * returns `false` otherwise. This uses the same logic as `bot.gameQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasGameQuery(
        trigger: MaybeArray<Trigger>,
    ): this is GameQueryContextCore {
        return Context.has.gameQuery(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given inline query, or
     * if the contained inline query matches the given regular expression. It
     * returns `false` otherwise. This uses the same logic as `bot.inlineQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasInlineQuery(
        trigger: MaybeArray<Trigger>,
    ): this is InlineQueryContextCore {
        return Context.has.inlineQuery(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the chosen inline result,
     * or if the contained chosen inline result matches the given regular
     * expression. It returns `false` otherwise. This uses the same logic as
     * `bot.chosenInlineResult`.
     *
     * @param trigger The string or regex to match
     */
    hasChosenInlineResult(
        trigger: MaybeArray<Trigger>,
    ): this is ChosenInlineResultContextCore {
        return Context.has.chosenInlineResult(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given pre-checkout
     * query, or if the contained pre-checkout query matches the given regular
     * expression. It returns `false` otherwise. This uses the same logic as
     * `bot.preCheckoutQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasPreCheckoutQuery(
        trigger: MaybeArray<Trigger>,
    ): this is PreCheckoutQueryContextCore {
        return Context.has.preCheckoutQuery(trigger)(this);
    }
    /**
     * Returns `true` if this context object contains the given shipping query,
     * or if the contained shipping query matches the given regular expression.
     * It returns `false` otherwise. This uses the same logic as
     * `bot.shippingQuery`.
     *
     * @param trigger The string or regex to match
     */
    hasShippingQuery(
        trigger: MaybeArray<Trigger>,
    ): this is ShippingQueryContextCore {
        return Context.has.shippingQuery(trigger)(this);
    }

    // SEND DATA/EDIT DATA
    async send(data: SendData, signal?: AbortSignal): Promise<Message> {
        const { chat_id, ...rest } = typeof data === "string"
            ? { text: data }
            : data;
        const cbQueryId = "ephemeral_message_parameters" in rest
            ? ephemeralCallbackQueryId(rest)
            : undefined;
        const target = cbQueryId === undefined
            ? ensureChatId("send", this, { chat_id })
            : { callback_query_id: cbQueryId };
        return await this.api.send(
            target,
            { ...fillConnectionThreadTopic(this), ...rest },
            signal,
        );
    }
    async edit(data: EditData, signal?: AbortSignal): Promise<true | Message> {
        const { chat_id, message_id, inline_message_id, ...rest } =
            typeof data === "string" ? { text: data } : data;
        const inlineMessageId = inline_message_id ?? this.inlineMessageId;
        const target = inlineMessageId === undefined ||
                (chat_id !== undefined && message_id !== undefined)
            ? {
                chat_id: ensureChatId("edit", this, { chat_id }),
                message_id: ensureMessageId("edit", this, { message_id }),
            }
            : { inline_message_id: inlineMessageId };
        return await this.api.edit(
            target,
            { ...fillConnection(this), ...rest },
            signal,
        );
    }

    // API
    /**
     * Context-aware alias for {@link Api.sendMessage | ctx.api.sendMessage}.
     *
     * Use this method to send text messages. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendmessage}
     * @param text Text of the message to be sent, 1-4096 characters after entities parsing
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendMessage(
        text: string,
        other?: Partial<ApiParameters<"sendMessage">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendMessage(
                ensureChatId("sendMessage", this, other),
                text,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendMessageEphemeralForCallback(
                cbQueryId,
                text,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.forwardMessage | ctx.api.forwardMessage}.
     *
     * Use this method to forward messages of any kind. Service messages and messages with protected content can't be forwarded. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `from_chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#forwardmessage}
     * @param chat_id Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async forwardMessage(
        chat_id: number | string,
        other?: Partial<ApiParameters<"forwardMessage">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.forwardMessage(
            chat_id,
            ensureFromChatId("forwardMessage", this, other),
            ensureMessageId("forwardMessage", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.forwardMessages | ctx.api.forwardMessages}.
     *
     * Use this method to forward multiple messages of any kind. If some of the specified messages can't be found or forwarded, they are skipped. Service messages and messages with protected content can't be forwarded. Album grouping is kept for forwarded messages. On success, an Array of {@link MessageId} of the sent messages is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `from_chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#forwardmessages}
     * @param chat_id Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
     * @param message_ids A list of 1-100 identifiers of messages in the chat _from_chat_id_ to forward. The identifiers must be specified in a strictly increasing order.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async forwardMessages(
        chat_id: number | string,
        message_ids: number[],
        other?: Partial<ApiParameters<"forwardMessages">>,
        signal?: AbortSignal,
    ): Promise<MessageId[]> {
        return await this.api.forwardMessages(
            chat_id,
            ensureFromChatId("forwardMessages", this, other),
            message_ids,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.copyMessage | ctx.api.copyMessage}.
     *
     * Use this method to copy messages of any kind. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can't be copied. A quiz {@link Poll | poll} can be copied only if the value of the field _correct_option_ids_ is known to the bot. The method is analogous to the method {@link forwardMessage}, but the copied message doesn't have a link to the original message. Returns the {@link MessageId} of the sent message on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `from_chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#copymessage}
     * @param chat_id Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async copyMessage(
        chat_id: number | string,
        other?: Partial<ApiParameters<"copyMessage">>,
        signal?: AbortSignal,
    ): Promise<MessageId> {
        return await this.api.copyMessage(
            chat_id,
            ensureFromChatId("copyMessage", this, other),
            ensureMessageId("copyMessage", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.copyMessages | ctx.api.copyMessages}.
     *
     * Use this method to copy messages of any kind. If some of the specified messages can't be found or copied, they are skipped. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can't be copied. A quiz {@link Poll | poll} can be copied only if the value of the field _correct_option_ids_ is known to the bot. The method is analogous to the method {@link forwardMessages}, but the copied messages don't have a link to the original message. Album grouping is kept for copied messages. On success, an Array of {@link MessageId} of the sent messages is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `from_chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#copymessages}
     * @param chat_id Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
     * @param message_ids A list of 1-100 identifiers of messages in the chat _from_chat_id_ to copy. The identifiers must be specified in a strictly increasing order.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async copyMessages(
        chat_id: number | string,
        message_ids: number[],
        other?: Partial<ApiParameters<"copyMessages">>,
        signal?: AbortSignal,
    ): Promise<MessageId[]> {
        return await this.api.copyMessages(
            chat_id,
            ensureFromChatId("copyMessages", this, other),
            message_ids,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendPhoto | ctx.api.sendPhoto}.
     *
     * Use this method to send photos. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendphoto}
     * @param photo Photo to send. Pass a file_id as String to send a photo that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a photo from the Internet, or upload a new photo using multipart/form-data. The photo must be at most 10 MB in size. The photo's width and height must not exceed 10000 in total. Width and height ratio must be at most 20. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendPhoto(
        photo: InputFile | string,
        other?: Partial<ApiParameters<"sendPhoto">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendPhoto(
                ensureChatId("sendPhoto", this, other),
                photo,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendPhotoEphemeralForCallback(
                cbQueryId,
                photo,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendLivePhoto | ctx.api.sendLivePhoto}.
     *
     * Use this method to send live photos. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendlivephoto}
     * @param live_photo Live photo video to send. The video must be no longer than 10 seconds and must not exceed 10 MB in size. Pass a file_id as String to send a video that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
     * @param photo The static photo to send. Pass a file_id as String to send a photo that exists on the Telegram servers (recommended) or upload a new photo using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendLivePhoto(
        live_photo: InputFile | string,
        photo: InputFile | string,
        other?: Partial<ApiParameters<"sendLivePhoto">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendLivePhoto(
                ensureChatId("sendLivePhoto", this, other),
                live_photo,
                photo,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendLivePhotoEphemeralForCallback(
                cbQueryId,
                live_photo,
                photo,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendAudio | ctx.api.sendAudio}.
     *
     * Use this method to send audio files, if you want Telegram clients to display them in the music player. Your audio must be in the .MP3 or .M4A format. On success, the sent {@link Message} is returned. Bots can currently send audio files of up to 50 MB in size; this limit may be changed in the future.
     *
     * For sending voice messages, use the {@link sendVoice} method instead.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendaudio}
     * @param audio Audio file to send. Pass a file_id as String to send an audio file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an audio file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendAudio(
        audio: InputFile | string,
        other?: Partial<ApiParameters<"sendAudio">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendAudio(
                ensureChatId("sendAudio", this, other),
                audio,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendAudioEphemeralForCallback(
                cbQueryId,
                audio,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendDocument | ctx.api.sendDocument}.
     *
     * Use this method to send general files. On success, the sent {@link Message} is returned. Bots can currently send files of any type of up to 50 MB in size; this limit may be changed in the future.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#senddocument}
     * @param document File to send. Pass a file_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendDocument(
        document: InputFile | string,
        other?: Partial<ApiParameters<"sendDocument">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendDocument(
                ensureChatId("sendDocument", this, other),
                document,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendDocumentEphemeralForCallback(
                cbQueryId,
                document,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendVideo | ctx.api.sendVideo}.
     *
     * Use this method to send video files; Telegram clients support MPEG4 videos (other formats may be sent as {@link Document}). On success, the sent {@link Message} is returned. Bots can currently send video files of up to 50 MB in size; this limit may be changed in the future.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendvideo}
     * @param video Video to send. Pass a file_id as String to send a video that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a video from the Internet, or upload a new video using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendVideo(
        video: InputFile | string,
        other?: Partial<ApiParameters<"sendVideo">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendVideo(
                ensureChatId("sendVideo", this, other),
                video,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendVideoEphemeralForCallback(
                cbQueryId,
                video,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendAnimation | ctx.api.sendAnimation}.
     *
     * Use this method to send animation files (GIF or H.264/MPEG-4 AVC video without sound). On success, the sent {@link Message} is returned. Bots can currently send animation files of up to 50 MB in size; this limit may be changed in the future.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendanimation}
     * @param animation Animation to send. Pass a file_id as String to send an animation that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an animation from the Internet, or upload a new animation using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendAnimation(
        animation: InputFile | string,
        other?: Partial<ApiParameters<"sendAnimation">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendAnimation(
                ensureChatId("sendAnimation", this, other),
                animation,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendAnimationEphemeralForCallback(
                cbQueryId,
                animation,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendVoice | ctx.api.sendVoice}.
     *
     * Use this method to send audio files, if you want Telegram clients to display the file as a playable voice message. For this to work, your audio must be in an .OGG file encoded with OPUS, or in .MP3 format, or in .M4A format (other formats may be sent as {@link Audio} or {@link Document}). On success, the sent {@link Message} is returned. Bots can currently send voice messages of up to 50 MB in size; this limit may be changed in the future.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendvoice}
     * @param voice Audio file to send. Pass a file_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendVoice(
        voice: InputFile | string,
        other?: Partial<ApiParameters<"sendVoice">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendVoice(
                ensureChatId("sendVoice", this, other),
                voice,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendVoiceEphemeralForCallback(
                cbQueryId,
                voice,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendVideoNote | ctx.api.sendVideoNote}.
     *
     * Use this method to send a rounded square MPEG4 video up to 1 minute long. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendvideonote}
     * @param video_note Video note to send. Pass a file_id as String to send a video note that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending video notes by a URL is currently unsupported.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendVideoNote(
        video_note: InputFile | string,
        other?: Partial<ApiParameters<"sendVideoNote">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendVideoNote(
                ensureChatId("sendVideoNote", this, other),
                video_note,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendVideoNoteEphemeralForCallback(
                cbQueryId,
                video_note,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendWidget | ctx.api.sendWidget}.
     *
     * Use this method to send a message with an {@link https://core.telegram.org/bots/widgets | HTML widget}. Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can't be forwarded. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendwidget}
     * @param html HTML code of the widget, 1-32768 bytes. The code must not exceed 4096 bytes when compressed by zlib with the maximum compression level.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendWidget(
        html: string,
        other?: Partial<ApiParameters<"sendWidget">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendWidget(
            ensureChatId("sendWidget", this, other),
            html,
            fillThread(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendSharedWidget | ctx.api.sendSharedWidget}.
     *
     * Use this method to resend a shared widget created by the bot. Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can't be forwarded. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendsharedwidget}
     * @param widget_id Unique identifier of the shared widget
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendSharedWidget(
        widget_id: string,
        other?: Partial<ApiParameters<"sendSharedWidget">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendSharedWidget(
            ensureChatId("sendSharedWidget", this, other),
            widget_id,
            fillThread(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendPaidMedia | ctx.api.sendPaidMedia}.
     *
     * Use this method to send paid media. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendpaidmedia}
     * @param star_count The number of Telegram Stars that must be paid to buy access to the media; 1-25000
     * @param media An Array describing the media to be sent; up to 10 items
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendPaidMedia(
        star_count: number,
        media: InputPaidMedia[],
        other?: Partial<ApiParameters<"sendPaidMedia">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendPaidMedia(
            ensureChatId("sendPaidMedia", this, other),
            star_count,
            media,
            fillConnectionThreadTopic(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendMediaGroup | ctx.api.sendMediaGroup}.
     *
     * Use this method to send a group of photos, live photos, videos, documents or audios as an album. Documents and audio files can only be grouped in an album with messages of the same type. On success, an Array of {@link Message} objects that were sent is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendmediagroup}
     * @param media An Array describing messages to be sent, must include 2-10 items
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendMediaGroup(
        media:
            | Array<InputMediaAudio>
            | Array<InputMediaDocument>
            | Array<InputMediaLivePhoto | InputMediaPhoto | InputMediaVideo>,
        other?: Partial<ApiParameters<"sendMediaGroup">>,
        signal?: AbortSignal,
    ): Promise<Message[]> {
        return await this.api.sendMediaGroup(
            ensureChatId("sendMediaGroup", this, other),
            media,
            fillConnectionThreadTopic(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendLocation | ctx.api.sendLocation}.
     *
     * Use this method to send a point on the map. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendlocation}
     * @param latitude Latitude of the location
     * @param longitude Longitude of the location
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendLocation(
        latitude: number,
        longitude: number,
        other?: Partial<ApiParameters<"sendLocation">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendLocation(
                ensureChatId("sendLocation", this, other),
                latitude,
                longitude,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendLocationEphemeralForCallback(
                cbQueryId,
                latitude,
                longitude,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendVenue | ctx.api.sendVenue}.
     *
     * Use this method to send information about a venue. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendvenue}
     * @param latitude Latitude of the venue
     * @param longitude Longitude of the venue
     * @param title Name of the venue
     * @param address Address of the venue
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendVenue(
        latitude: number,
        longitude: number,
        title: string,
        address: string,
        other?: Partial<ApiParameters<"sendVenue">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendVenue(
                ensureChatId("sendVenue", this, other),
                latitude,
                longitude,
                title,
                address,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendVenueEphemeralForCallback(
                cbQueryId,
                latitude,
                longitude,
                title,
                address,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendContact | ctx.api.sendContact}.
     *
     * Use this method to send phone contacts. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendcontact}
     * @param phone_number Contact's phone number
     * @param first_name Contact's first name
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendContact(
        phone_number: string,
        first_name: string,
        other?: Partial<ApiParameters<"sendContact">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendContact(
                ensureChatId("sendContact", this, other),
                phone_number,
                first_name,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendContactEphemeralForCallback(
                cbQueryId,
                phone_number,
                first_name,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendPoll | ctx.api.sendPoll}.
     *
     * Use this method to send a native poll. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendpoll}
     * @param question Poll question, 1-300 characters
     * @param options A list of 1-12 answer options
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendPoll(
        question: string,
        options: InputPollOption[],
        other?: Partial<ApiParameters<"sendPoll">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendPoll(
            ensureChatId("sendPoll", this, other),
            question,
            options,
            fillConnectionThread(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendChecklist | ctx.api.sendChecklist}.
     *
     * Use this method to send a checklist on behalf of a connected business account. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#sendchecklist}
     * @param checklist An object for the checklist to send
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendChecklist(
        checklist: InputChecklist,
        other?: Partial<ApiParameters<"sendChecklist">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendChecklist(
            ensureBusinessConnectionId("sendChecklist", this, other),
            ensureChatId("sendChecklist", this, other),
            checklist,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendDice | ctx.api.sendDice}.
     *
     * Use this method to send an animated emoji that will display a random value. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#senddice}
     * @param emoji Emoji on which the dice throw animation is based. Currently, must be one of “🎲”, “🎯”, “🏀”, “⚽”, “🎳”, or “🎰”. Dice can have values 1-6 for “🎲”, “🎯” and “🎳”, values 1-5 for “🏀” and “⚽”, and values 1-64 for “🎰”. Defaults to “🎲”.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendDice(
        emoji: "🎲" | "🎯" | "🏀" | "⚽" | "🎳" | "🎰" | undefined,
        other?: Partial<ApiParameters<"sendDice">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendDice(
            ensureChatId("sendDice", this, other),
            emoji,
            fillConnectionThreadTopic(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendMessageDraft | ctx.api.sendMessageDraft}.
     *
     * Use this method to stream a partial message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call {@link sendMessage} with the complete message to persist it in the user's chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendmessagedraft}
     * @param draft_id Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation.
     * @param text Text of the message to be sent, 0-4096 characters after entities parsing. Pass an empty text to show a “Thinking…” placeholder.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendMessageDraft(
        draft_id: number,
        text: string | undefined,
        other?: Partial<ApiParameters<"sendMessageDraft">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.sendMessageDraft(
            ensureChatId("sendMessageDraft", this, other),
            draft_id,
            text,
            fillThread(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendChatAction | ctx.api.sendChatAction}.
     *
     * Use this method when you need to tell the user that something is happening on the bot's side. The status is set for 5 seconds or less (when a message arrives from your bot, Telegram clients clear its typing status). Returns `true` on success.
     *
     * > Example: The {@link https://t.me/imagebot | ImageBot} needs some time to process a request and upload the image. Instead of sending a text message along the lines of “Retrieving image, please wait…”, the bot may use {@link sendChatAction} with _action_ = _upload_photo_. The user will see a “sending photo” status for the bot.
     *
     * We only recommend using this method when a response from the bot will take a **noticeable** amount of time to arrive.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendchataction}
     * @param action Type of action to broadcast. Choose one, depending on what the user is about to receive: _typing_ for {@link sendMessage | text messages}, _upload_photo_ for {@link sendPhoto | photos}, _record_video_ or _upload_video_ for {@link sendVideo | videos}, _record_voice_ or _upload_voice_ for {@link sendVoice | voice notes}, _upload_document_ for {@link sendDocument | general files}, _choose_sticker_ for {@link sendSticker | stickers}, _find_location_ for {@link sendLocation | location data}, _record_video_note_ or _upload_video_note_ for {@link sendVideoNote | video notes}.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendChatAction(
        action:
            | "typing"
            | "upload_photo"
            | "record_video"
            | "upload_video"
            | "record_voice"
            | "upload_voice"
            | "upload_document"
            | "choose_sticker"
            | "find_location"
            | "record_video_note"
            | "upload_video_note",
        other?: Partial<ApiParameters<"sendChatAction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.sendChatAction(
            ensureChatId("sendChatAction", this, other),
            action,
            fillConnection(this, {
                // Unlike messages, chat actions support threads outside forums
                message_thread_id: (this.msg ?? this.stoppedMessageGeneration)
                    ?.message_thread_id,
                ...other,
            }),
            signal,
        );
    }
    /**
     * Alias for {@link setMessageReaction} which is a context-aware alias for {@link Api.setMessageReaction | ctx.api.setMessageReaction}.
     *
     * Use this method to change the chosen reactions on a message. Service messages of some types can't be reacted to. Automatically forwarded messages from a channel to its discussion group have the same available reactions as messages in the channel. Bots can't use paid reactions. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#setmessagereaction}
     * @param reaction A list of reaction types to set on the message. Currently, as non-premium users, bots can set up to one reaction per message. A custom emoji reaction can be used if it is either already present on the message or explicitly allowed by chat administrators. Paid reactions can't be used by bots.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async react(
        reaction?: MaybeArray<ReactionType | ReactionTypeEmoji["emoji"]>,
        other?: Partial<ApiParameters<"setMessageReaction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.setMessageReaction(reaction, other, signal);
    }
    /**
     * Context-aware alias for {@link Api.setMessageReaction | ctx.api.setMessageReaction}.
     *
     * Use this method to change the chosen reactions on a message. Service messages of some types can't be reacted to. Automatically forwarded messages from a channel to its discussion group have the same available reactions as messages in the channel. Bots can't use paid reactions. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#setmessagereaction}
     * @param reaction A list of reaction types to set on the message. Currently, as non-premium users, bots can set up to one reaction per message. A custom emoji reaction can be used if it is either already present on the message or explicitly allowed by chat administrators. Paid reactions can't be used by bots.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setMessageReaction(
        reaction?: MaybeArray<ReactionType | ReactionTypeEmoji["emoji"]>,
        other?: Partial<ApiParameters<"setMessageReaction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setMessageReaction(
            ensureChatId("setMessageReaction", this, other),
            ensureMessageId("setMessageReaction", this, other),
            reaction,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getUserProfilePhotos | ctx.api.getUserProfilePhotos}.
     *
     * Use this method to get a list of profile pictures for a user. Returns a {@link UserProfilePhotos} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#getuserprofilephotos}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getUserProfilePhotos(
        other?: Partial<ApiParameters<"getUserProfilePhotos">>,
        signal?: AbortSignal,
    ): Promise<UserProfilePhotos> {
        return await this.api.getUserProfilePhotos(
            ensureUserId("getUserProfilePhotos", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getUserProfileAudios | ctx.api.getUserProfileAudios}.
     *
     * Use this method to get a list of profile audios for a user. Returns a {@link UserProfileAudios} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#getuserprofileaudios}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getUserProfileAudios(
        other?: Partial<ApiParameters<"getUserProfileAudios">>,
        signal?: AbortSignal,
    ): Promise<UserProfileAudios> {
        return await this.api.getUserProfileAudios(
            ensureUserId("getUserProfileAudios", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setUserEmojiStatus | ctx.api.setUserEmojiStatus}.
     *
     * Changes the emoji status for a given user that previously allowed the bot to manage their emoji status via the Mini App method {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | requestEmojiStatusAccess}. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#setuseremojistatus}
     * @param emoji_status_custom_emoji_id Custom emoji identifier of the emoji status to set. Pass an empty string to remove the status.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setUserEmojiStatus(
        emoji_status_custom_emoji_id: string | undefined,
        other?: Partial<ApiParameters<"setUserEmojiStatus">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setUserEmojiStatus(
            ensureUserId("setUserEmojiStatus", this, other),
            emoji_status_custom_emoji_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getFile | ctx.api.getFile}.
     *
     * Use this method to get basic information about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a {@link File} object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling {@link getFile} again.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `file_id` from any message containing a photo, animation, audio, document, video, video note, voice, or sticker object
     *
     * **Note:** This function may not preserve the original file name and MIME type. You should save the file's MIME type and name (if available) when the File object is received.
     *
     * @see {@link https://core.telegram.org/bots/api#getfile}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getFile(
        other?: Partial<ApiParameters<"getFile">>,
        signal?: AbortSignal,
    ): Promise<File> {
        return await this.api.getFile(
            ensureFileId("getFile", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.banChatMember | ctx.api.banChatMember}.
     *
     * Use this method to ban a user in a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the chat on their own using invite links, etc., unless {@link unbanChatMember | unbanned} first. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#banchatmember}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async banAuthor(
        other?: Partial<ApiParameters<"banChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.banChatMember(
            ensureCurrentChatId("banChatMember", this, other),
            ensureUserId("banChatMember", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.banChatMember | ctx.api.banChatMember}.
     *
     * Use this method to ban a user in a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the chat on their own using invite links, etc., unless {@link unbanChatMember | unbanned} first. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#banchatmember}
     * @param user_id Unique identifier of the target user
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async banChatMember(
        user_id: number,
        other?: Partial<ApiParameters<"banChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.banChatMember(
            ensureChatId("banChatMember", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unbanChatMember | ctx.api.unbanChatMember}.
     *
     * Use this method to unban a previously banned user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter _only_if_banned_. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#unbanchatmember}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unbanAuthor(
        other?: Partial<ApiParameters<"unbanChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unbanChatMember(
            ensureCurrentChatId("unbanChatMember", this, other),
            ensureUserId("unbanChatMember", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unbanChatMember | ctx.api.unbanChatMember}.
     *
     * Use this method to unban a previously banned user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter _only_if_banned_. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#unbanchatmember}
     * @param user_id Unique identifier of the target user
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unbanChatMember(
        user_id: number,
        other?: Partial<ApiParameters<"unbanChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unbanChatMember(
            ensureChatId("unbanChatMember", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.restrictChatMember | ctx.api.restrictChatMember}.
     *
     * Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate administrator rights. Pass `true` for all permissions to lift restrictions from a user. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * > grammY sets `use_independent_chat_permissions: true` for this method in {@link Api.restrictChatMember | ctx.api.restrictChatMember}, so you can specify all chat permissions in {@link ChatPermissions} independently by default.
     *
     * @see {@link https://core.telegram.org/bots/api#restrictchatmember}
     * @param permissions An object for new user permissions
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async restrictAuthor(
        permissions: ChatPermissions,
        other?: Partial<ApiParameters<"restrictChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.restrictChatMember(
            ensureCurrentChatId("restrictChatMember", this, other),
            ensureUserId("restrictChatMember", this, other),
            permissions,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.restrictChatMember | ctx.api.restrictChatMember}.
     *
     * Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate administrator rights. Pass `true` for all permissions to lift restrictions from a user. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * > grammY sets `use_independent_chat_permissions: true` for this method in {@link Api.restrictChatMember | ctx.api.restrictChatMember}, so you can specify all chat permissions in {@link ChatPermissions} independently by default.
     *
     * @see {@link https://core.telegram.org/bots/api#restrictchatmember}
     * @param user_id Unique identifier of the target user
     * @param permissions An object for new user permissions
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async restrictChatMember(
        user_id: number,
        permissions: ChatPermissions,
        other?: Partial<ApiParameters<"restrictChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.restrictChatMember(
            ensureChatId("restrictChatMember", this, other),
            user_id,
            permissions,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.promoteChatMember | ctx.api.promoteChatMember}.
     *
     * Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Pass `false` for all boolean parameters to demote a user. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#promotechatmember}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async promoteAuthor(
        other?: Partial<ApiParameters<"promoteChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.promoteChatMember(
            ensureCurrentChatId("promoteChatMember", this, other),
            ensureUserId("promoteChatMember", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.promoteChatMember | ctx.api.promoteChatMember}.
     *
     * Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Pass `false` for all boolean parameters to demote a user. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#promotechatmember}
     * @param user_id Unique identifier of the target user
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async promoteChatMember(
        user_id: number,
        other?: Partial<ApiParameters<"promoteChatMember">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.promoteChatMember(
            ensureChatId("promoteChatMember", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatAdministratorCustomTitle | ctx.api.setChatAdministratorCustomTitle}.
     *
     * Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatadministratorcustomtitle}
     * @param custom_title New custom title for the administrator; 0-16 characters, emoji are not allowed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setAuthorCustomTitle(
        custom_title: string,
        other?: Partial<ApiParameters<"setChatAdministratorCustomTitle">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatAdministratorCustomTitle(
            ensureCurrentChatId("setChatAdministratorCustomTitle", this, other),
            ensureUserId("setChatAdministratorCustomTitle", this, other),
            custom_title,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatAdministratorCustomTitle | ctx.api.setChatAdministratorCustomTitle}.
     *
     * Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatadministratorcustomtitle}
     * @param user_id Unique identifier of the target user
     * @param custom_title New custom title for the administrator; 0-16 characters, emoji are not allowed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatAdministratorCustomTitle(
        user_id: number,
        custom_title: string,
        other?: Partial<ApiParameters<"setChatAdministratorCustomTitle">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatAdministratorCustomTitle(
            ensureChatId("setChatAdministratorCustomTitle", this, other),
            user_id,
            custom_title,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatMemberTag | ctx.api.setChatMemberTag}.
     *
     * Use this method to set a tag for a regular member in a group or a supergroup. The bot must be an administrator in the chat for this to work and must have the _can_manage_tags_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatmembertag}
     * @param tag New tag for the member; 0-16 characters, emoji are not allowed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setAuthorTag(
        tag: string | undefined,
        other?: Partial<ApiParameters<"setChatMemberTag">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatMemberTag(
            ensureCurrentChatId("setChatMemberTag", this, other),
            ensureUserId("setChatMemberTag", this, other),
            tag,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatMemberTag | ctx.api.setChatMemberTag}.
     *
     * Use this method to set a tag for a regular member in a group or a supergroup. The bot must be an administrator in the chat for this to work and must have the _can_manage_tags_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatmembertag}
     * @param user_id Unique identifier of the target user
     * @param tag New tag for the member; 0-16 characters, emoji are not allowed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatMemberTag(
        user_id: number,
        tag: string | undefined,
        other?: Partial<ApiParameters<"setChatMemberTag">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatMemberTag(
            ensureChatId("setChatMemberTag", this, other),
            user_id,
            tag,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.banChatSenderChat | ctx.api.banChatSenderChat}.
     *
     * Use this method to ban a channel chat in a supergroup or a channel. Until the chat is {@link unbanChatSenderChat | unbanned}, the owner of the banned chat won't be able to send messages on behalf of **any of their channels**. The bot must be an administrator in the supergroup or channel for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `sender_chat_id` from {@link msg | ctx.msg}{@link Message.sender_chat | .sender_chat}{@link Chat.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#banchatsenderchat}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async banChatAuthor(
        other?: Partial<ApiParameters<"banChatSenderChat">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.banChatSenderChat(
            ensureChatId("banChatSenderChat", this, other),
            ensureSenderChatId("banChatSenderChat", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.banChatSenderChat | ctx.api.banChatSenderChat}.
     *
     * Use this method to ban a channel chat in a supergroup or a channel. Until the chat is {@link unbanChatSenderChat | unbanned}, the owner of the banned chat won't be able to send messages on behalf of **any of their channels**. The bot must be an administrator in the supergroup or channel for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#banchatsenderchat}
     * @param sender_chat_id Unique identifier of the target sender chat
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async banChatSenderChat(
        sender_chat_id: number,
        other?: Partial<ApiParameters<"banChatSenderChat">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.banChatSenderChat(
            ensureChatId("banChatSenderChat", this, other),
            sender_chat_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unbanChatSenderChat | ctx.api.unbanChatSenderChat}.
     *
     * Use this method to unban a previously banned channel chat in a supergroup or channel. The bot must be an administrator for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `sender_chat_id` from {@link msg | ctx.msg}{@link Message.sender_chat | .sender_chat}{@link Chat.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#unbanchatsenderchat}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unbanChatAuthor(
        other?: Partial<ApiParameters<"unbanChatSenderChat">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unbanChatSenderChat(
            ensureChatId("unbanChatSenderChat", this, other),
            ensureSenderChatId("unbanChatSenderChat", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unbanChatSenderChat | ctx.api.unbanChatSenderChat}.
     *
     * Use this method to unban a previously banned channel chat in a supergroup or channel. The bot must be an administrator for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#unbanchatsenderchat}
     * @param sender_chat_id Unique identifier of the target sender chat
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unbanChatSenderChat(
        sender_chat_id: number,
        other?: Partial<ApiParameters<"unbanChatSenderChat">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unbanChatSenderChat(
            ensureChatId("unbanChatSenderChat", this, other),
            sender_chat_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatPermissions | ctx.api.setChatPermissions}.
     *
     * Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the _can_restrict_members_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * > grammY sets `use_independent_chat_permissions: true` for this method in {@link Api.setChatPermissions | ctx.api.setChatPermissions}, so you can specify all chat permissions in {@link ChatPermissions} independently by default.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatpermissions}
     * @param permissions An object for new default chat permissions
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatPermissions(
        permissions: ChatPermissions,
        other?: Partial<ApiParameters<"setChatPermissions">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatPermissions(
            ensureChatId("setChatPermissions", this, other),
            permissions,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.exportChatInviteLink | ctx.api.exportChatInviteLink}.
     *
     * Use this method to generate a new primary invite link for a chat; any previously generated primary link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the new invite link as `string` on success.
     *
     * > Note: Each administrator in a chat generates their own invite links. Bots can't use invite links generated by other administrators. If you want your bot to work with invite links, it will need to generate its own link using {@link exportChatInviteLink} or by calling the {@link getChat} method. If your bot needs to generate a new primary invite link replacing its previous one, use {@link exportChatInviteLink} again.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#exportchatinvitelink}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async exportChatInviteLink(
        other?: Partial<ApiParameters<"exportChatInviteLink">>,
        signal?: AbortSignal,
    ): Promise<string> {
        return await this.api.exportChatInviteLink(
            ensureChatId("exportChatInviteLink", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.createChatInviteLink | ctx.api.createChatInviteLink}.
     *
     * Use this method to create an additional invite link for a chat. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. The link can be revoked using the method {@link revokeChatInviteLink}. Returns the new invite link as a {@link ChatInviteLink} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#createchatinvitelink}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async createChatInviteLink(
        other?: Partial<ApiParameters<"createChatInviteLink">>,
        signal?: AbortSignal,
    ): Promise<ChatInviteLink> {
        return await this.api.createChatInviteLink(
            ensureChatId("createChatInviteLink", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editChatInviteLink | ctx.api.editChatInviteLink}.
     *
     * Use this method to edit a non-primary invite link created by the bot. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the edited invite link as a {@link ChatInviteLink} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#editchatinvitelink}
     * @param invite_link The invite link to edit
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editChatInviteLink(
        invite_link: string,
        other?: Partial<ApiParameters<"editChatInviteLink">>,
        signal?: AbortSignal,
    ): Promise<ChatInviteLink> {
        return await this.api.editChatInviteLink(
            ensureChatId("editChatInviteLink", this, other),
            invite_link,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.createChatSubscriptionInviteLink | ctx.api.createChatSubscriptionInviteLink}.
     *
     * Use this method to create a {@link https://telegram.org/blog/superchannels-star-reactions-subscriptions#star-subscriptions | subscription invite link} for a channel chat. The bot must have the _can_invite_users_ administrator right. The link can be edited using the method {@link editChatSubscriptionInviteLink} or revoked using the method {@link revokeChatInviteLink}. Returns the new invite link as a {@link ChatInviteLink} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#createchatsubscriptioninvitelink}
     * @param subscription_period The number of seconds the subscription will be active for before the next payment. Currently, it must always be 2592000 (30 days).
     * @param subscription_price The amount of Telegram Stars a user must pay initially and after each subsequent subscription period to be a member of the chat; 1-10000
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async createChatSubscriptionInviteLink(
        subscription_period: 2592000,
        subscription_price: number,
        other?: Partial<ApiParameters<"createChatSubscriptionInviteLink">>,
        signal?: AbortSignal,
    ): Promise<ChatInviteLink> {
        return await this.api.createChatSubscriptionInviteLink(
            ensureChatId("createChatSubscriptionInviteLink", this, other),
            subscription_period,
            subscription_price,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editChatSubscriptionInviteLink | ctx.api.editChatSubscriptionInviteLink}.
     *
     * Use this method to edit a subscription invite link created by the bot. The bot must have the _can_invite_users_ administrator right. Returns the edited invite link as a {@link ChatInviteLink} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#editchatsubscriptioninvitelink}
     * @param invite_link The invite link to edit
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editChatSubscriptionInviteLink(
        invite_link: string,
        other?: Partial<ApiParameters<"editChatSubscriptionInviteLink">>,
        signal?: AbortSignal,
    ): Promise<ChatInviteLink> {
        return await this.api.editChatSubscriptionInviteLink(
            ensureChatId("editChatSubscriptionInviteLink", this, other),
            invite_link,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.revokeChatInviteLink | ctx.api.revokeChatInviteLink}.
     *
     * Use this method to revoke an invite link created by the bot. If the primary link is revoked, a new link is automatically generated. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the revoked invite link as a {@link ChatInviteLink} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#revokechatinvitelink}
     * @param invite_link The invite link to revoke
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async revokeChatInviteLink(
        invite_link: string,
        other?: Partial<ApiParameters<"revokeChatInviteLink">>,
        signal?: AbortSignal,
    ): Promise<ChatInviteLink> {
        return await this.api.revokeChatInviteLink(
            ensureChatId("revokeChatInviteLink", this, other),
            invite_link,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.approveChatJoinRequest | ctx.api.approveChatJoinRequest}.
     *
     * Use this method to approve a chat join request. The bot must be an administrator in the chat for this to work and must have the _can_invite_users_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#approvechatjoinrequest}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async approveChatJoinRequest(
        other?: Partial<ApiParameters<"approveChatJoinRequest">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.approveChatJoinRequest(
            ensureCurrentChatId("approveChatJoinRequest", this, other),
            ensureUserId("approveChatJoinRequest", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.declineChatJoinRequest | ctx.api.declineChatJoinRequest}.
     *
     * Use this method to decline a chat join request. The bot must be an administrator in the chat for this to work and must have the _can_invite_users_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#declinechatjoinrequest}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async declineChatJoinRequest(
        other?: Partial<ApiParameters<"declineChatJoinRequest">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.declineChatJoinRequest(
            ensureCurrentChatId("declineChatJoinRequest", this, other),
            ensureUserId("declineChatJoinRequest", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerChatJoinRequestQuery | ctx.api.answerChatJoinRequestQuery}.
     *
     * Use this method to process a received chat join request query. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_join_request_query_id` from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.query_id | .query_id}
     *
     * @see {@link https://core.telegram.org/bots/api#answerchatjoinrequestquery}
     * @param result Result of the query. Must be either “approve” to allow the user to join the chat, “decline” to disallow the user to join the chat, or “queue” to leave the decision to other administrators.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerChatJoinRequestQuery(
        result: "approve" | "decline" | "queue",
        other?: Partial<ApiParameters<"answerChatJoinRequestQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.answerChatJoinRequestQuery(
            ensureChatJoinRequestQueryId(
                "answerChatJoinRequestQuery",
                this,
                other,
            ),
            result,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendChatJoinRequestWebApp | ctx.api.sendChatJoinRequestWebApp}.
     *
     * Use this method to process a received chat join request query by showing a Mini App to the user before deciding the outcome. Call {@link answerChatJoinRequestQuery} to resolve the join request query based on the user interaction with the Mini App. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_join_request_query_id` from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.query_id | .query_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendchatjoinrequestwebapp}
     * @param web_app_url An HTTPS URL of a Web App to be opened with additional data as specified in {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | Initializing Web Apps}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendChatJoinRequestWebApp(
        web_app_url: string,
        other?: Partial<ApiParameters<"sendChatJoinRequestWebApp">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.sendChatJoinRequestWebApp(
            ensureChatJoinRequestQueryId(
                "sendChatJoinRequestWebApp",
                this,
                other,
            ),
            web_app_url,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatPhoto | ctx.api.setChatPhoto}.
     *
     * Use this method to set a new profile photo for the chat. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatphoto}
     * @param photo New chat photo, uploaded using multipart/form-data
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatPhoto(
        photo: InputFile,
        other?: Partial<ApiParameters<"setChatPhoto">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatPhoto(
            ensureChatId("setChatPhoto", this, other),
            photo,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteChatPhoto | ctx.api.deleteChatPhoto}.
     *
     * Use this method to delete a chat photo. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletechatphoto}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteChatPhoto(
        other?: Partial<ApiParameters<"deleteChatPhoto">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteChatPhoto(
            ensureChatId("deleteChatPhoto", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatTitle | ctx.api.setChatTitle}.
     *
     * Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchattitle}
     * @param title New chat title, 1-128 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatTitle(
        title: string,
        other?: Partial<ApiParameters<"setChatTitle">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatTitle(
            ensureChatId("setChatTitle", this, other),
            title,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatDescription | ctx.api.setChatDescription}.
     *
     * Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatdescription}
     * @param description New chat description, 0-255 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatDescription(
        description: string | undefined,
        other?: Partial<ApiParameters<"setChatDescription">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatDescription(
            ensureChatId("setChatDescription", this, other),
            description,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.pinChatMessage | ctx.api.pinChatMessage}.
     *
     * Use this method to add a message to the list of pinned messages in a chat. In private chats and channel direct messages chats, all non-service messages can be pinned. Conversely, the bot must be an administrator with the 'can_pin_messages' right or the 'can_edit_messages' right to pin messages in groups and channels respectively. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#pinchatmessage}
     * @param message_id Identifier of a message to pin
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async pinChatMessage(
        message_id: number,
        other?: Partial<ApiParameters<"pinChatMessage">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.pinChatMessage(
            ensureChatId("pinChatMessage", this, other),
            message_id,
            fillConnection(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unpinChatMessage | ctx.api.unpinChatMessage}.
     *
     * Use this method to remove a message from the list of pinned messages in a chat. In private chats and channel direct messages chats, all messages can be unpinned. Conversely, the bot must be an administrator with the 'can_pin_messages' right or the 'can_edit_messages' right to unpin messages in groups and channels respectively. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#unpinchatmessage}
     * @param message_id Identifier of the message to unpin. Required if _business_connection_id_ is specified. If not specified, the most recent pinned message (by sending date) will be unpinned.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unpinChatMessage(
        message_id: number | undefined,
        other?: Partial<ApiParameters<"unpinChatMessage">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unpinChatMessage(
            ensureChatId("unpinChatMessage", this, other),
            message_id,
            fillConnection(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unpinAllChatMessages | ctx.api.unpinAllChatMessages}.
     *
     * Use this method to clear the list of pinned messages in a chat. In private chats and channel direct messages chats, no additional rights are required to unpin all pinned messages. Conversely, the bot must be an administrator with the 'can_pin_messages' right or the 'can_edit_messages' right to unpin all pinned messages in groups and channels respectively. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#unpinallchatmessages}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unpinAllChatMessages(
        other?: Partial<ApiParameters<"unpinAllChatMessages">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unpinAllChatMessages(
            ensureChatId("unpinAllChatMessages", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.leaveChat | ctx.api.leaveChat}.
     *
     * Use this method for your bot to leave a group, supergroup or channel. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#leavechat}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async leaveChat(
        other?: Partial<ApiParameters<"leaveChat">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.leaveChat(
            ensureChatId("leaveChat", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getChat | ctx.api.getChat}.
     *
     * Use this method to get up-to-date information about the chat. Returns a {@link ChatFullInfo} object on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#getchat}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getChat(
        other?: Partial<ApiParameters<"getChat">>,
        signal?: AbortSignal,
    ): Promise<ChatFullInfo> {
        return await this.api.getChat(
            ensureChatId("getChat", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getChatAdministrators | ctx.api.getChatAdministrators}.
     *
     * Use this method to get a list of administrators in a chat. Returns an Array of {@link ChatMember} objects.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#getchatadministrators}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getChatAdministrators(
        other?: Partial<ApiParameters<"getChatAdministrators">>,
        signal?: AbortSignal,
    ): Promise<Array<ChatMemberOwner | ChatMemberAdministrator>> {
        return await this.api.getChatAdministrators(
            ensureChatId("getChatAdministrators", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getChatMemberCount | ctx.api.getChatMemberCount}.
     *
     * Use this method to get the number of members in a chat. Returns `number` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#getchatmembercount}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getChatMemberCount(
        other?: Partial<ApiParameters<"getChatMemberCount">>,
        signal?: AbortSignal,
    ): Promise<number> {
        return await this.api.getChatMemberCount(
            ensureChatId("getChatMemberCount", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getChatMember | ctx.api.getChatMember}.
     *
     * Use this method to get information about a member of a chat. The method is only guaranteed to work for other users if the bot is an administrator in the chat. Returns a {@link ChatMember} object on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#getchatmember}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getAuthor(
        other?: Partial<ApiParameters<"getChatMember">>,
        signal?: AbortSignal,
    ): Promise<ChatMember> {
        return await this.api.getChatMember(
            ensureCurrentChatId("getChatMember", this, other),
            ensureUserId("getChatMember", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getChatMember | ctx.api.getChatMember}.
     *
     * Use this method to get information about a member of a chat. The method is only guaranteed to work for other users if the bot is an administrator in the chat. Returns a {@link ChatMember} object on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#getchatmember}
     * @param user_id Unique identifier of the target user
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getChatMember(
        user_id: number,
        other?: Partial<ApiParameters<"getChatMember">>,
        signal?: AbortSignal,
    ): Promise<ChatMember> {
        return await this.api.getChatMember(
            ensureChatId("getChatMember", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getUserPersonalChatMessages | ctx.api.getUserPersonalChatMessages}.
     *
     * Use this method to get the last messages from the personal chat (i.e., the chat currently added to their profile) of a given user. On success, an Array of {@link Message} objects is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#getuserpersonalchatmessages}
     * @param limit The maximum number of messages to return; 1-20
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getUserPersonalChatMessages(
        limit: number,
        other?: Partial<ApiParameters<"getUserPersonalChatMessages">>,
        signal?: AbortSignal,
    ): Promise<Message[]> {
        return await this.api.getUserPersonalChatMessages(
            ensureUserId("getUserPersonalChatMessages", this, other),
            limit,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setChatStickerSet | ctx.api.setChatStickerSet}.
     *
     * Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can_set_sticker_set_ optionally returned in {@link getChat} requests to check if the bot can use this method. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#setchatstickerset}
     * @param sticker_set_name Name of the sticker set to be set as the group sticker set
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setChatStickerSet(
        sticker_set_name: string,
        other?: Partial<ApiParameters<"setChatStickerSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setChatStickerSet(
            ensureChatId("setChatStickerSet", this, other),
            sticker_set_name,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteChatStickerSet | ctx.api.deleteChatStickerSet}.
     *
     * Use this method to delete a group sticker set from a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can_set_sticker_set_ optionally returned in {@link getChat} requests to check if the bot can use this method. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletechatstickerset}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteChatStickerSet(
        other?: Partial<ApiParameters<"deleteChatStickerSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteChatStickerSet(
            ensureChatId("deleteChatStickerSet", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.createForumTopic | ctx.api.createForumTopic}.
     *
     * Use this method to create a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. In the case of a private chat, a link to the topic can be created in the format `https://t.me/<bot_username>/<message_thread_id>`; the link opens the topic only for the user. Returns information about the created topic as a {@link ForumTopic} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#createforumtopic}
     * @param name Topic name, 1-128 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async createForumTopic(
        name: string,
        other?: Partial<ApiParameters<"createForumTopic">>,
        signal?: AbortSignal,
    ): Promise<ForumTopic> {
        return await this.api.createForumTopic(
            ensureChatId("createForumTopic", this, other),
            name,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editForumTopic | ctx.api.editForumTopic}.
     *
     * Use this method to edit the name and icon of a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right, unless it is the creator of the topic. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#editforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editForumTopic(
        other?: Partial<ApiParameters<"editForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editForumTopic(
            ensureChatId("editForumTopic", this, other),
            ensureMessageThreadId("editForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.closeForumTopic | ctx.api.closeForumTopic}.
     *
     * Use this method to close an open topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right, unless it is the creator of the topic. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#closeforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async closeForumTopic(
        other?: Partial<ApiParameters<"closeForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.closeForumTopic(
            ensureChatId("closeForumTopic", this, other),
            ensureMessageThreadId("closeForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.reopenForumTopic | ctx.api.reopenForumTopic}.
     *
     * Use this method to reopen a closed topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right, unless it is the creator of the topic. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#reopenforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async reopenForumTopic(
        other?: Partial<ApiParameters<"reopenForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.reopenForumTopic(
            ensureChatId("reopenForumTopic", this, other),
            ensureMessageThreadId("reopenForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteForumTopic | ctx.api.deleteForumTopic}.
     *
     * Use this method to delete a forum topic along with all its messages in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_delete_messages_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#deleteforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteForumTopic(
        other?: Partial<ApiParameters<"deleteForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteForumTopic(
            ensureChatId("deleteForumTopic", this, other),
            ensureMessageThreadId("deleteForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unpinAllForumTopicMessages | ctx.api.unpinAllForumTopicMessages}.
     *
     * Use this method to clear the list of pinned messages in a forum topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_pin_messages_ administrator right in the supergroup. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#unpinallforumtopicmessages}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unpinAllForumTopicMessages(
        other?: Partial<ApiParameters<"unpinAllForumTopicMessages">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unpinAllForumTopicMessages(
            ensureChatId("unpinAllForumTopicMessages", this, other),
            ensureMessageThreadId("unpinAllForumTopicMessages", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editGeneralForumTopic | ctx.api.editGeneralForumTopic}.
     *
     * Use this method to edit the name of the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#editgeneralforumtopic}
     * @param name New topic name, 1-128 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editGeneralForumTopic(
        name: string,
        other?: Partial<ApiParameters<"editGeneralForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editGeneralForumTopic(
            ensureChatId("editGeneralForumTopic", this, other),
            name,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.closeGeneralForumTopic | ctx.api.closeGeneralForumTopic}.
     *
     * Use this method to close an open 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#closegeneralforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async closeGeneralForumTopic(
        other?: Partial<ApiParameters<"closeGeneralForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.closeGeneralForumTopic(
            ensureChatId("closeGeneralForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.reopenGeneralForumTopic | ctx.api.reopenGeneralForumTopic}.
     *
     * Use this method to reopen a closed 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. The topic will be automatically unhidden if it was hidden. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#reopengeneralforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async reopenGeneralForumTopic(
        other?: Partial<ApiParameters<"reopenGeneralForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.reopenGeneralForumTopic(
            ensureChatId("reopenGeneralForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.hideGeneralForumTopic | ctx.api.hideGeneralForumTopic}.
     *
     * Use this method to hide the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. The topic will be automatically closed if it was open. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#hidegeneralforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async hideGeneralForumTopic(
        other?: Partial<ApiParameters<"hideGeneralForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.hideGeneralForumTopic(
            ensureChatId("hideGeneralForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unhideGeneralForumTopic | ctx.api.unhideGeneralForumTopic}.
     *
     * Use this method to unhide the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#unhidegeneralforumtopic}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unhideGeneralForumTopic(
        other?: Partial<ApiParameters<"unhideGeneralForumTopic">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unhideGeneralForumTopic(
            ensureChatId("unhideGeneralForumTopic", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.unpinAllGeneralForumTopicMessages | ctx.api.unpinAllGeneralForumTopicMessages}.
     *
     * Use this method to clear the list of pinned messages in a General forum topic. The bot must be an administrator in the chat for this to work and must have the _can_pin_messages_ administrator right in the supergroup. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#unpinallgeneralforumtopicmessages}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async unpinAllGeneralForumTopicMessages(
        other?: Partial<ApiParameters<"unpinAllGeneralForumTopicMessages">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.unpinAllGeneralForumTopicMessages(
            ensureChatId("unpinAllGeneralForumTopicMessages", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerCallbackQuery | ctx.api.answerCallbackQuery}.
     *
     * Use this method to send answers to callback queries sent from {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboards} or {@link RichMessage | rich messages}. The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, `true` is returned.
     *
     * > Alternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via {@link https://t.me/botfather | \@BotFather} and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `callback_query_id` from {@link callbackQuery | ctx.callbackQuery}{@link CallbackQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answercallbackquery}
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerCallbackQuery(
        textOrOther?: string | Partial<ApiParameters<"answerCallbackQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        const other = typeof textOrOther === "string"
            ? { text: textOrOther }
            : textOrOther;
        return await this.api.answerCallbackQuery(
            ensureCallbackQueryId("answerCallbackQuery", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerWidgetQuery | ctx.api.answerWidgetQuery}.
     *
     * Use this method to send an answer to a query from a widget. The query must be answered within 15 seconds. The answer is received only by the widget that sent the query and doesn't change data of the widget; use {@link editMessageWidgetData} or {@link editSharedWidgetData} to change it. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `widget_query_id` from {@link widgetQuery | ctx.widgetQuery}{@link WidgetQuery.id | .id} or {@link sharedWidgetQuery | ctx.sharedWidgetQuery}{@link SharedWidgetQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answerwidgetquery}
     * @param dataOrOther Data to be returned to the widget, 0-1024 bytes; or options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerWidgetQuery(
        dataOrOther?: string | Partial<ApiParameters<"answerWidgetQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        const other = typeof dataOrOther === "string"
            ? { data: dataOrOther }
            : dataOrOther;
        return await this.api.answerWidgetQuery(
            ensureWidgetQueryId("answerWidgetQuery", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerGuestQuery | ctx.api.answerGuestQuery}.
     *
     * Use this method to reply to a received guest message. On success, a {@link SentGuestMessage} object is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `guest_query_id` from {@link msg | ctx.msg}{@link Message.guest_query_id | .guest_query_id}
     *
     * @see {@link https://core.telegram.org/bots/api#answerguestquery}
     * @param result An object describing the message to be sent
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerGuestQuery(
        result: InlineQueryResult,
        other?: Partial<ApiParameters<"answerGuestQuery">>,
        signal?: AbortSignal,
    ): Promise<SentGuestMessage> {
        return await this.api.answerGuestQuery(
            ensureGuestQueryId("answerGuestQuery", this, other),
            result,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getUserChatBoosts | ctx.api.getUserChatBoosts}.
     *
     * Use this method to get the list of boosts added to a chat by a user. Requires administrator rights in the chat. Returns a {@link UserChatBoosts} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#getuserchatboosts}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getAuthorChatBoosts(
        other?: Partial<ApiParameters<"getUserChatBoosts">>,
        signal?: AbortSignal,
    ): Promise<UserChatBoosts> {
        return await this.api.getUserChatBoosts(
            ensureCurrentChatId("getUserChatBoosts", this, other),
            ensureUserId("getUserChatBoosts", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getUserChatBoosts | ctx.api.getUserChatBoosts}.
     *
     * Use this method to get the list of boosts added to a chat by a user. Requires administrator rights in the chat. Returns a {@link UserChatBoosts} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#getuserchatboosts}
     * @param user_id Unique identifier of the target user
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getUserChatBoosts(
        user_id: number,
        other?: Partial<ApiParameters<"getUserChatBoosts">>,
        signal?: AbortSignal,
    ): Promise<UserChatBoosts> {
        return await this.api.getUserChatBoosts(
            ensureChatId("getUserChatBoosts", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getBusinessConnection | ctx.api.getBusinessConnection}.
     *
     * Use this method to get information about the connection of the bot with a business account. Returns a {@link BusinessConnection} object on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#getbusinessconnection}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getBusinessConnection(
        other?: Partial<ApiParameters<"getBusinessConnection">>,
        signal?: AbortSignal,
    ): Promise<BusinessConnection> {
        return await this.api.getBusinessConnection(
            ensureBusinessConnectionId("getBusinessConnection", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getManagedBotToken | ctx.api.getManagedBotToken}.
     *
     * Use this method to get the token of a managed bot. Returns the token as `string` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link managedBotId | ctx.managedBotId}
     *
     * @see {@link https://core.telegram.org/bots/api#getmanagedbottoken}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getManagedBotToken(
        other?: Partial<ApiParameters<"getManagedBotToken">>,
        signal?: AbortSignal,
    ): Promise<string> {
        return await this.api.getManagedBotToken(
            ensureManagedBotId("getManagedBotToken", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.replaceManagedBotToken | ctx.api.replaceManagedBotToken}.
     *
     * Use this method to revoke the current token of a managed bot and generate a new one. Returns the new token as `string` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link managedBotId | ctx.managedBotId}
     *
     * @see {@link https://core.telegram.org/bots/api#replacemanagedbottoken}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async replaceManagedBotToken(
        other?: Partial<ApiParameters<"replaceManagedBotToken">>,
        signal?: AbortSignal,
    ): Promise<string> {
        return await this.api.replaceManagedBotToken(
            ensureManagedBotId("replaceManagedBotToken", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getManagedBotAccessSettings | ctx.api.getManagedBotAccessSettings}.
     *
     * Use this method to get the access settings of a managed bot. Returns a {@link BotAccessSettings} object on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link managedBotId | ctx.managedBotId}
     *
     * @see {@link https://core.telegram.org/bots/api#getmanagedbotaccesssettings}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getManagedBotAccessSettings(
        other?: Partial<ApiParameters<"getManagedBotAccessSettings">>,
        signal?: AbortSignal,
    ): Promise<BotAccessSettings> {
        return await this.api.getManagedBotAccessSettings(
            ensureManagedBotId("getManagedBotAccessSettings", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setManagedBotAccessSettingsRestricted | ctx.api.setManagedBotAccessSettingsRestricted}.
     *
     * Use this method to change the access settings of a managed bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link managedBotId | ctx.managedBotId}
     *
     * @see {@link https://core.telegram.org/bots/api#setmanagedbotaccesssettings}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setManagedBotAccessSettingsRestricted(
        other?: Partial<ApiParameters<"setManagedBotAccessSettings">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setManagedBotAccessSettingsRestricted(
            ensureManagedBotId("setManagedBotAccessSettings", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setManagedBotAccessSettingsUnrestricted | ctx.api.setManagedBotAccessSettingsUnrestricted}.
     *
     * Use this method to change the access settings of a managed bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link managedBotId | ctx.managedBotId}
     *
     * @see {@link https://core.telegram.org/bots/api#setmanagedbotaccesssettings}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setManagedBotAccessSettingsUnrestricted(
        other?: Partial<ApiParameters<"setManagedBotAccessSettings">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setManagedBotAccessSettingsUnrestricted(
            ensureManagedBotId("setManagedBotAccessSettings", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendGiftToUser | ctx.api.sendGiftToUser}.
     *
     * Sends a gift to the given user. The gift can't be converted to Telegram Stars by the receiver. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#sendgift}
     * @param gift_id Identifier of the gift; limited gifts can't be sent to channel chats
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendGiftToUser(
        gift_id: string,
        other?: Partial<ApiParameters<"sendGift">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.sendGiftToUser(
            ensureUserId("sendGift", this, other),
            gift_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendGiftToChat | ctx.api.sendGiftToChat}.
     *
     * Sends a gift to the given channel chat. The gift can't be converted to Telegram Stars by the receiver. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#sendgift}
     * @param gift_id Identifier of the gift; limited gifts can't be sent to channel chats
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendGiftToChat(
        gift_id: string,
        other?: Partial<ApiParameters<"sendGift">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.sendGiftToChat(
            ensureChatId("sendGift", this, other),
            gift_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.giftPremiumSubscription | ctx.api.giftPremiumSubscription}.
     *
     * Gifts a Telegram Premium subscription to the given user. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#giftpremiumsubscription}
     * @param month_count Number of months the Telegram Premium subscription will be active for the user; must be one of 3, 6, or 12
     * @param star_count Number of Telegram Stars to pay for the Telegram Premium subscription; must be 1000 for 3 months, 1500 for 6 months, and 2500 for 12 months
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async giftPremiumSubscription(
        month_count: 3 | 6 | 12,
        star_count: 1000 | 1500 | 2500,
        other?: Partial<ApiParameters<"giftPremiumSubscription">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.giftPremiumSubscription(
            ensureUserId("giftPremiumSubscription", this, other),
            month_count,
            star_count,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.verifyUser | ctx.api.verifyUser}.
     *
     * Verifies a user {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} which is represented by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#verifyuser}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async verifyUser(
        other?: Partial<ApiParameters<"verifyUser">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.verifyUser(
            ensureUserId("verifyUser", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.verifyChat | ctx.api.verifyChat}.
     *
     * Verifies a chat {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} which is represented by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#verifychat}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async verifyChat(
        other?: Partial<ApiParameters<"verifyChat">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.verifyChat(
            ensureChatId("verifyChat", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.removeUserVerification | ctx.api.removeUserVerification}.
     *
     * Removes verification from a user who is currently verified {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} represented by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#removeuserverification}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async removeUserVerification(
        other?: Partial<ApiParameters<"removeUserVerification">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.removeUserVerification(
            ensureUserId("removeUserVerification", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.removeChatVerification | ctx.api.removeChatVerification}.
     *
     * Removes verification from a chat that is currently verified {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} represented by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#removechatverification}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async removeChatVerification(
        other?: Partial<ApiParameters<"removeChatVerification">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.removeChatVerification(
            ensureChatId("removeChatVerification", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.readBusinessMessage | ctx.api.readBusinessMessage}.
     *
     * Marks an incoming message as read on behalf of a business account. Requires the _can_read_messages_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#readbusinessmessage}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async readBusinessMessage(
        other?: Partial<ApiParameters<"readBusinessMessage">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.readBusinessMessage(
            ensureBusinessConnectionId("readBusinessMessage", this, other),
            ensureChatId("readBusinessMessage", this, other),
            ensureMessageId("readBusinessMessage", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteBusinessMessages | ctx.api.deleteBusinessMessages}.
     *
     * Deletes messages on behalf of a business account. Requires the _can_delete_sent_messages_ business bot right to delete messages sent by the bot itself, or the _can_delete_all_messages_ business bot right to delete any message. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletebusinessmessages}
     * @param message_ids A list of 1-100 identifiers of messages to delete. All messages must be from the same chat. See {@link deleteMessage} for limitations on which messages can be deleted.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteBusinessMessages(
        message_ids: number[],
        other?: Partial<ApiParameters<"deleteBusinessMessages">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteBusinessMessages(
            ensureBusinessConnectionId("deleteBusinessMessages", this, other),
            message_ids,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setBusinessAccountName | ctx.api.setBusinessAccountName}.
     *
     * Changes the first and last name of a managed business account. Requires the _can_edit_name_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountname}
     * @param first_name The new value of the first name for the business account; 1-64 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setBusinessAccountName(
        first_name: string,
        other?: Partial<ApiParameters<"setBusinessAccountName">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setBusinessAccountName(
            ensureBusinessConnectionId("setBusinessAccountName", this, other),
            first_name,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setBusinessAccountUsername | ctx.api.setBusinessAccountUsername}.
     *
     * Changes the username of a managed business account. Requires the _can_edit_username_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountusername}
     * @param username The new value of the username for the business account; 0-32 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setBusinessAccountUsername(
        username: string | undefined,
        other?: Partial<ApiParameters<"setBusinessAccountUsername">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setBusinessAccountUsername(
            ensureBusinessConnectionId(
                "setBusinessAccountUsername",
                this,
                other,
            ),
            username,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setBusinessAccountBio | ctx.api.setBusinessAccountBio}.
     *
     * Changes the bio of a managed business account. Requires the _can_edit_bio_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountbio}
     * @param bio The new value of the bio for the business account; 0-140 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setBusinessAccountBio(
        bio: string | undefined,
        other?: Partial<ApiParameters<"setBusinessAccountBio">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setBusinessAccountBio(
            ensureBusinessConnectionId("setBusinessAccountBio", this, other),
            bio,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setBusinessAccountProfilePhoto | ctx.api.setBusinessAccountProfilePhoto}.
     *
     * Changes the profile photo of a managed business account. Requires the _can_edit_profile_photo_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountprofilephoto}
     * @param photo The new profile photo to set
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setBusinessAccountProfilePhoto(
        photo: InputProfilePhoto,
        other?: Partial<ApiParameters<"setBusinessAccountProfilePhoto">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setBusinessAccountProfilePhoto(
            ensureBusinessConnectionId(
                "setBusinessAccountProfilePhoto",
                this,
                other,
            ),
            photo,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.removeBusinessAccountProfilePhoto | ctx.api.removeBusinessAccountProfilePhoto}.
     *
     * Removes the current profile photo of a managed business account. Requires the _can_edit_profile_photo_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#removebusinessaccountprofilephoto}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async removeBusinessAccountProfilePhoto(
        other?: Partial<ApiParameters<"removeBusinessAccountProfilePhoto">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.removeBusinessAccountProfilePhoto(
            ensureBusinessConnectionId(
                "removeBusinessAccountProfilePhoto",
                this,
                other,
            ),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setBusinessAccountGiftSettings | ctx.api.setBusinessAccountGiftSettings}.
     *
     * Changes the privacy settings pertaining to incoming gifts in a managed business account. Requires the _can_change_gift_settings_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `show_gift_button: false` (use {@link setBusinessAccountGiftSettingsShowGiftButton} for `true`)
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountgiftsettings}
     * @param accepted_gift_types Types of gifts accepted by the business account
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setBusinessAccountGiftSettingsHideGiftButton(
        accepted_gift_types: AcceptedGiftTypes,
        other?: Partial<ApiParameters<"setBusinessAccountGiftSettings">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setBusinessAccountGiftSettings(
            ensureBusinessConnectionId(
                "setBusinessAccountGiftSettings",
                this,
                other,
            ),
            false, // show_gift_button
            accepted_gift_types,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setBusinessAccountGiftSettings | ctx.api.setBusinessAccountGiftSettings}.
     *
     * Changes the privacy settings pertaining to incoming gifts in a managed business account. Requires the _can_change_gift_settings_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `show_gift_button: true` (use {@link setBusinessAccountGiftSettingsHideGiftButton} for `false`)
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountgiftsettings}
     * @param accepted_gift_types Types of gifts accepted by the business account
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setBusinessAccountGiftSettingsShowGiftButton(
        accepted_gift_types: AcceptedGiftTypes,
        other?: Partial<ApiParameters<"setBusinessAccountGiftSettings">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setBusinessAccountGiftSettings(
            ensureBusinessConnectionId(
                "setBusinessAccountGiftSettings",
                this,
                other,
            ),
            true, // show_gift_button
            accepted_gift_types,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getBusinessAccountStarBalance | ctx.api.getBusinessAccountStarBalance}.
     *
     * Returns the amount of Telegram Stars owned by a managed business account. Requires the _can_view_gifts_and_stars_ business bot right. Returns {@link StarAmount} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#getbusinessaccountstarbalance}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getBusinessAccountStarBalance(
        other?: Partial<ApiParameters<"getBusinessAccountStarBalance">>,
        signal?: AbortSignal,
    ): Promise<StarAmount> {
        return await this.api.getBusinessAccountStarBalance(
            ensureBusinessConnectionId(
                "getBusinessAccountStarBalance",
                this,
                other,
            ),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.transferBusinessAccountStars | ctx.api.transferBusinessAccountStars}.
     *
     * Transfers Telegram Stars from the business account balance to the bot's balance. Requires the _can_transfer_stars_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#transferbusinessaccountstars}
     * @param star_count Number of Telegram Stars to transfer; 1-10000
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async transferBusinessAccountStars(
        star_count: number,
        other?: Partial<ApiParameters<"transferBusinessAccountStars">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.transferBusinessAccountStars(
            ensureBusinessConnectionId(
                "transferBusinessAccountStars",
                this,
                other,
            ),
            star_count,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getBusinessAccountGifts | ctx.api.getBusinessAccountGifts}.
     *
     * Returns the gifts received and owned by a managed business account. Requires the _can_view_gifts_and_stars_ business bot right. Returns {@link OwnedGifts} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#getbusinessaccountgifts}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getBusinessAccountGifts(
        other?: Partial<ApiParameters<"getBusinessAccountGifts">>,
        signal?: AbortSignal,
    ): Promise<OwnedGifts> {
        return await this.api.getBusinessAccountGifts(
            ensureBusinessConnectionId("getBusinessAccountGifts", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getUserGifts | ctx.api.getUserGifts}.
     *
     * Returns the gifts owned and hosted by a user. Returns {@link OwnedGifts} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#getusergifts}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getUserGifts(
        other?: Partial<ApiParameters<"getUserGifts">>,
        signal?: AbortSignal,
    ): Promise<OwnedGifts> {
        return await this.api.getUserGifts(
            ensureUserId("getUserGifts", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.getChatGifts | ctx.api.getChatGifts}.
     *
     * Returns the gifts owned by a chat. Returns {@link OwnedGifts} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#getchatgifts}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getChatGifts(
        other?: Partial<ApiParameters<"getChatGifts">>,
        signal?: AbortSignal,
    ): Promise<OwnedGifts> {
        return await this.api.getChatGifts(
            ensureChatId("getChatGifts", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.convertGiftToStars | ctx.api.convertGiftToStars}.
     *
     * Converts a given regular gift to Telegram Stars. Requires the _can_convert_gifts_to_stars_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#convertgifttostars}
     * @param owned_gift_id Unique identifier of the regular gift that should be converted to Telegram Stars
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async convertGiftToStars(
        owned_gift_id: string,
        other?: Partial<ApiParameters<"convertGiftToStars">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.convertGiftToStars(
            ensureBusinessConnectionId("convertGiftToStars", this, other),
            owned_gift_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.upgradeGift | ctx.api.upgradeGift}.
     *
     * Upgrades a given regular gift to a unique gift. Requires the _can_transfer_and_upgrade_gifts_ business bot right. Additionally requires the _can_transfer_stars_ business bot right if the upgrade is paid. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#upgradegift}
     * @param owned_gift_id Unique identifier of the regular gift that should be upgraded to a unique one
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async upgradeGift(
        owned_gift_id: string,
        other?: Partial<ApiParameters<"upgradeGift">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.upgradeGift(
            ensureBusinessConnectionId("upgradeGift", this, other),
            owned_gift_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.transferGift | ctx.api.transferGift}.
     *
     * Transfers an owned unique gift to another user. Requires the _can_transfer_and_upgrade_gifts_ business bot right. Requires the _can_transfer_stars_ business bot right if the transfer is paid. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#transfergift}
     * @param owned_gift_id Unique identifier of the unique gift that should be transferred
     * @param new_owner_chat_id Unique identifier of the chat which will own the gift. The chat must have been active in the last 24 hours.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async transferGift(
        owned_gift_id: string,
        new_owner_chat_id: number,
        other?: Partial<ApiParameters<"transferGift">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.transferGift(
            ensureBusinessConnectionId("transferGift", this, other),
            owned_gift_id,
            new_owner_chat_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteBusinessAccountGift | ctx.api.deleteBusinessAccountGift}.
     *
     * Deletes a regular gift owned by a managed business account without receiving Telegram Stars for it. Requires the _can_convert_gifts_to_stars_ business bot right. The gift can be deleted only if it isn't limited (the field _total_count_ of the {@link Gift} is omitted) and wasn't refunded. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletebusinessaccountgift}
     * @param owned_gift_id Unique identifier of the regular gift that should be deleted
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteBusinessAccountGift(
        owned_gift_id: string,
        other?: Partial<ApiParameters<"deleteBusinessAccountGift">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteBusinessAccountGift(
            ensureBusinessConnectionId(
                "deleteBusinessAccountGift",
                this,
                other,
            ),
            owned_gift_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.postStory | ctx.api.postStory}.
     *
     * Posts a story on behalf of a managed business account. Requires the _can_manage_stories_ business bot right. Returns {@link Story} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#poststory}
     * @param content Content of the story
     * @param active_period Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400`
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async postStory(
        content: InputStoryContent,
        active_period: 21600 | 43200 | 86400 | 172800,
        other?: Partial<ApiParameters<"postStory">>,
        signal?: AbortSignal,
    ): Promise<Story> {
        return await this.api.postStory(
            ensureBusinessConnectionId("postStory", this, other),
            content,
            active_period,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.repostStory | ctx.api.repostStory}.
     *
     * Reposts a story on behalf of a business account from another business account. Both business accounts must be managed by the same bot, and the story on the source account must have been posted (or reposted) by the bot. Requires the _can_manage_stories_ business bot right for both business accounts. Returns {@link Story} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `from_chat_id` from {@link msg | ctx.msg}{@link Message.story | .story}{@link Story.chat | .chat}{@link Chat.id | .id}, falling back to {@link chatId | ctx.chatId}
     * - `from_story_id` from {@link msg | ctx.msg}{@link Message.story | .story}{@link Story.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#repoststory}
     * @param active_period Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400`
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async repostStory(
        active_period: 21600 | 43200 | 86400 | 172800,
        other?: Partial<ApiParameters<"repostStory">>,
        signal?: AbortSignal,
    ): Promise<Story> {
        return await this.api.repostStory(
            ensureBusinessConnectionId("repostStory", this, other),
            ensureFromStoryChatId("repostStory", this, other),
            ensureFromStoryId("repostStory", this, other),
            active_period,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editStory | ctx.api.editStory}.
     *
     * Edits a story previously posted by the bot on behalf of a managed business account. Requires the _can_manage_stories_ business bot right. Returns {@link Story} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `story_id` from {@link msg | ctx.msg}{@link Message.story | .story}{@link Story.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#editstory}
     * @param content Content of the story
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editStory(
        content: InputStoryContent,
        other?: Partial<ApiParameters<"editStory">>,
        signal?: AbortSignal,
    ): Promise<Story> {
        return await this.api.editStory(
            ensureBusinessConnectionId("editStory", this, other),
            ensureStoryId("editStory", this, other),
            content,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteStory | ctx.api.deleteStory}.
     *
     * Deletes a story previously posted by the bot on behalf of a managed business account. Requires the _can_manage_stories_ business bot right. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `story_id` from {@link msg | ctx.msg}{@link Message.story | .story}{@link Story.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#deletestory}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteStory(
        other?: Partial<ApiParameters<"deleteStory">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteStory(
            ensureBusinessConnectionId("deleteStory", this, other),
            ensureStoryId("deleteStory", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.savePreparedInlineMessage | ctx.api.savePreparedInlineMessage}.
     *
     * Stores a message that can be sent by a user of a Mini App. Returns a {@link PreparedInlineMessage} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#savepreparedinlinemessage}
     * @param result An object describing the message to be sent
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async savePreparedInlineMessage(
        result: InlineQueryResult,
        other?: Partial<ApiParameters<"savePreparedInlineMessage">>,
        signal?: AbortSignal,
    ): Promise<PreparedInlineMessage> {
        return await this.api.savePreparedInlineMessage(
            ensureUserId("savePreparedInlineMessage", this, other),
            result,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.savePreparedKeyboardButton | ctx.api.savePreparedKeyboardButton}.
     *
     * Stores a keyboard button that can be used by a user within a Mini App. Returns a {@link PreparedKeyboardButton} object.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#savepreparedkeyboardbutton}
     * @param button An object describing the button to be saved. The button must be of the type _request_users_, _request_chat_, or _request_managed_bot_.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async savePreparedKeyboardButton(
        button:
            | KeyboardButton.WithRequestUsers
            | KeyboardButton.WithRequestChat
            | KeyboardButton.WithRequestManagedBot,
        other?: Partial<ApiParameters<"savePreparedKeyboardButton">>,
        signal?: AbortSignal,
    ): Promise<PreparedKeyboardButton> {
        return await this.api.savePreparedKeyboardButton(
            ensureUserId("savePreparedKeyboardButton", this, other),
            button,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editMessageText | ctx.api.editMessageText}.
     *
     * Use this method to edit text, rich and {@link https://core.telegram.org/bots/api#games | game} messages. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagetext}
     * @param text_or_rich_message New text of the message, 1-4096 characters after entity parsing; or new rich content of the message. Direct upload of new files isn't supported when an inline message is edited.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageText(
        text_or_rich_message: string | InputRichMessage,
        other?: Partial<ApiParameters<"editMessageText">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ?? this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.editMessageText(
                ensureChatId("editMessageText", this, other),
                ensureMessageId("editMessageText", this, other),
                text_or_rich_message,
                fillConnection(this, other),
                signal,
            );
        } else {
            return await this.api.editMessageTextInline(
                ilMsgId,
                text_or_rich_message,
                fillConnection(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.editMessageCaption | ctx.api.editMessageCaption}.
     *
     * Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagecaption}
     * @param caption New caption of the message, 0-1024 characters after entities parsing
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageCaption(
        caption: string | undefined,
        other?: Partial<ApiParameters<"editMessageCaption">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ?? this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.editMessageCaption(
                ensureChatId("editMessageCaption", this, other),
                ensureMessageId("editMessageCaption", this, other),
                caption,
                fillConnection(this, other),
                signal,
            );
        } else {
            return await this.api.editMessageCaptionInline(
                ilMsgId,
                caption,
                fillConnection(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.editMessageMedia | ctx.api.editMessageMedia}.
     *
     * Use this method to edit animation, audio, document, live photo, photo, or video messages, or to replace a text or a rich message with media. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo, a live photo, or a video otherwise. When an inline message is edited, a new file can't be uploaded; use a previously uploaded file via its file_id or specify a URL. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagemedia}
     * @param media An object for the new media content of the message
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageMedia(
        media: InputMedia,
        other?: Partial<ApiParameters<"editMessageMedia">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ??
            this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.editMessageMedia(
                ensureChatId("editMessageMedia", this, other),
                ensureMessageId("editMessageMedia", this, other),
                media,
                fillConnection(this, other),
                signal,
            );
        } else {
            return await this.api.editMessageMediaInline(
                ilMsgId,
                media,
                fillConnection(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.editMessageLiveLocation | ctx.api.editMessageLiveLocation}.
     *
     * Use this method to edit live location messages. A location can be edited until its _live_period_ expires or editing is explicitly disabled by a call to {@link stopMessageLiveLocation}. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagelivelocation}
     * @param latitude Latitude of new location
     * @param longitude Longitude of new location
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageLiveLocation(
        latitude: number,
        longitude: number,
        other?: Partial<ApiParameters<"editMessageLiveLocation">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ?? this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.editMessageLiveLocation(
                ensureChatId("editMessageLiveLocation", this, other),
                ensureMessageId("editMessageLiveLocation", this, other),
                latitude,
                longitude,
                fillConnection(this, other),
                signal,
            );
        } else {
            return await this.api.editMessageLiveLocationInline(
                ilMsgId,
                latitude,
                longitude,
                fillConnection(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.stopMessageLiveLocation | ctx.api.stopMessageLiveLocation}.
     *
     * Use this method to stop updating a live location message before _live_period_ expires. On success, if the message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#stopmessagelivelocation}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async stopMessageLiveLocation(
        other?: Partial<ApiParameters<"stopMessageLiveLocation">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ?? this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.stopMessageLiveLocation(
                ensureChatId("stopMessageLiveLocation", this, other),
                ensureMessageId("stopMessageLiveLocation", this, other),
                fillConnection(this, other),
                signal,
            );
        } else {
            return await this.api.stopMessageLiveLocationInline(
                ilMsgId,
                fillConnection(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.editMessageChecklist | ctx.api.editMessageChecklist}.
     *
     * Use this method to edit a checklist on behalf of a connected business account. On success, the edited {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagechecklist}
     * @param checklist An object for the new checklist
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageChecklist(
        checklist: InputChecklist,
        other?: Partial<ApiParameters<"editMessageChecklist">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.editMessageChecklist(
            ensureBusinessConnectionId("editMessageChecklist", this, other),
            ensureChatId("editMessageChecklist", this, other),
            ensureMessageId("editMessageChecklist", this, other),
            checklist,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editMessageWidgetData | ctx.api.editMessageWidgetData}.
     *
     * Use this method to edit data of a widget in a message sent by the bot or via the bot (for inline bots). Public data of a shared widget can be changed at most once per second. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagewidgetdata}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageWidgetData(
        other?: Partial<ApiParameters<"editMessageWidgetData">>,
        signal?: AbortSignal,
    ): Promise<true> {
        const ilMsgId = other?.inline_message_id ?? this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.editMessageWidgetData(
                ensureChatId("editMessageWidgetData", this, other),
                ensureMessageId("editMessageWidgetData", this, other),
                other,
                signal,
            );
        } else {
            return await this.api.editMessageWidgetDataInline(
                ilMsgId,
                other,
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.editSharedWidgetData | ctx.api.editSharedWidgetData}.
     *
     * Use this method to edit public data of a shared widget created by the bot. A shared widget can be edited at most once per second. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `widget_id` from {@link widgetQuery | ctx.widgetQuery}{@link WidgetQuery.widget_id | .widget_id}, {@link sharedWidgetQuery | ctx.sharedWidgetQuery}{@link SharedWidgetQuery.widget_id | .widget_id}, or {@link msg | ctx.msg}{@link Message.widget | .widget}{@link Widget.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#editsharedwidgetdata}
     * @param public_data New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editSharedWidgetData(
        public_data: string,
        other?: Partial<ApiParameters<"editSharedWidgetData">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editSharedWidgetData(
            ensureWidgetId("editSharedWidgetData", this, other),
            public_data,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editMessageReplyMarkup | ctx.api.editMessageReplyMarkup}.
     *
     * Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagereplymarkup}
     * @param reply_markup An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editMessageReplyMarkup(
        reply_markup: InlineKeyboardMarkup | undefined,
        other?: Partial<ApiParameters<"editMessageReplyMarkup">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ?? this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.editMessageReplyMarkup(
                ensureChatId("editMessageReplyMarkup", this, other),
                ensureMessageId("editMessageReplyMarkup", this, other),
                reply_markup,
                fillConnection(this, other),
                signal,
            );
        } else {
            return await this.api.editMessageReplyMarkupInline(
                ilMsgId,
                reply_markup,
                fillConnection(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.stopPoll | ctx.api.stopPoll}.
     *
     * Use this method to stop a poll which was sent by the bot. On success, the stopped {@link Poll} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     *
     * @see {@link https://core.telegram.org/bots/api#stoppoll}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async stopPoll(
        other?: Partial<ApiParameters<"stopPoll">>,
        signal?: AbortSignal,
    ): Promise<Poll> {
        return await this.api.stopPoll(
            ensureChatId("stopPoll", this, other),
            ensureMessageId("stopPoll", this, other),
            fillConnection(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editEphemeralMessageText | ctx.api.editEphemeralMessageText}.
     *
     * Use this method to edit an ephemeral text or rich message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `receiver_user_id` from {@link msg | ctx.msg}{@link Message.receiver_user | .receiver_user}{@link User.id | .id}
     * - `ephemeral_message_id` from {@link msg | ctx.msg}{@link Message.ephemeral_message_id | .ephemeral_message_id}
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagetext}
     * @param text_or_rich_message New text of the message, 1-4096 characters after entity parsing; or new rich content of the message
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editEphemeralMessageText(
        text_or_rich_message: string | InputRichMessage,
        other?: Partial<ApiParameters<"editEphemeralMessageText">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editEphemeralMessageText(
            ensureChatId("editEphemeralMessageText", this, other),
            ensureReceiverUserId("editEphemeralMessageText", this, other),
            ensureEphemeralMessageId("editEphemeralMessageText", this, other),
            text_or_rich_message,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editEphemeralMessageMedia | ctx.api.editEphemeralMessageMedia}.
     *
     * Use this method to edit the media of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `receiver_user_id` from {@link msg | ctx.msg}{@link Message.receiver_user | .receiver_user}{@link User.id | .id}
     * - `ephemeral_message_id` from {@link msg | ctx.msg}{@link Message.ephemeral_message_id | .ephemeral_message_id}
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagemedia}
     * @param media An object for the new media content of the message
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editEphemeralMessageMedia(
        media: InputMedia,
        other?: Partial<ApiParameters<"editEphemeralMessageMedia">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editEphemeralMessageMedia(
            ensureChatId("editEphemeralMessageMedia", this, other),
            ensureReceiverUserId("editEphemeralMessageMedia", this, other),
            ensureEphemeralMessageId("editEphemeralMessageMedia", this, other),
            media,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editEphemeralMessageCaption | ctx.api.editEphemeralMessageCaption}.
     *
     * Use this method to edit the caption of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `receiver_user_id` from {@link msg | ctx.msg}{@link Message.receiver_user | .receiver_user}{@link User.id | .id}
     * - `ephemeral_message_id` from {@link msg | ctx.msg}{@link Message.ephemeral_message_id | .ephemeral_message_id}
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagecaption}
     * @param caption New caption of the message, 0-1024 characters after entities parsing
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editEphemeralMessageCaption(
        caption: string | undefined,
        other?: Partial<ApiParameters<"editEphemeralMessageCaption">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editEphemeralMessageCaption(
            ensureChatId("editEphemeralMessageCaption", this, other),
            ensureReceiverUserId("editEphemeralMessageCaption", this, other),
            ensureEphemeralMessageId(
                "editEphemeralMessageCaption",
                this,
                other,
            ),
            caption,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editEphemeralMessageReplyMarkup | ctx.api.editEphemeralMessageReplyMarkup}.
     *
     * Use this method to edit only the reply markup of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `receiver_user_id` from {@link msg | ctx.msg}{@link Message.receiver_user | .receiver_user}{@link User.id | .id}
     * - `ephemeral_message_id` from {@link msg | ctx.msg}{@link Message.ephemeral_message_id | .ephemeral_message_id}
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagereplymarkup}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editEphemeralMessageReplyMarkup(
        other?: Partial<ApiParameters<"editEphemeralMessageReplyMarkup">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editEphemeralMessageReplyMarkup(
            ensureChatId("editEphemeralMessageReplyMarkup", this, other),
            ensureReceiverUserId(
                "editEphemeralMessageReplyMarkup",
                this,
                other,
            ),
            ensureEphemeralMessageId(
                "editEphemeralMessageReplyMarkup",
                this,
                other,
            ),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.approveSuggestedPost | ctx.api.approveSuggestedPost}.
     *
     * Use this method to approve a suggested post in a direct messages chat. The bot must have the 'can_post_messages' administrator right in the corresponding channel chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#approvesuggestedpost}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async approveSuggestedPost(
        other?: Partial<ApiParameters<"approveSuggestedPost">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.approveSuggestedPost(
            ensureChatId("approveSuggestedPost", this, other),
            ensureMessageId("approveSuggestedPost", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.declineSuggestedPost | ctx.api.declineSuggestedPost}.
     *
     * Use this method to decline a suggested post in a direct messages chat. The bot must have the 'can_manage_direct_messages' administrator right in the corresponding channel chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#declinesuggestedpost}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async declineSuggestedPost(
        other?: Partial<ApiParameters<"declineSuggestedPost">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.declineSuggestedPost(
            ensureChatId("declineSuggestedPost", this, other),
            ensureMessageId("declineSuggestedPost", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteMessage | ctx.api.deleteMessage}.
     *
     * Use this method to delete a message, including service messages, with the following limitations:
     *
     * - A message can only be deleted if it was sent less than 48 hours ago.
     * - Service messages about a supergroup, channel, or forum topic creation can't be deleted.
     * - A dice message in a private chat can only be deleted if it was sent more than 24 hours ago.
     * - Bots can delete outgoing messages in private chats, groups, and supergroups.
     * - Bots can delete incoming messages in private chats.
     * - Bots granted _can_post_messages_ permissions can delete outgoing messages in channels.
     * - If the bot is an administrator of a group, it can delete any message there.
     * - If the bot has the _can_delete_messages_ administrator right in a supergroup or a channel, it can delete any message there.
     * - If the bot has the _can_manage_direct_messages_ administrator right in a channel, it can delete any message in the corresponding direct messages chat.
     *
     * Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessage}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteMessage(
        other?: Partial<ApiParameters<"deleteMessage">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteMessage(
            ensureChatId("deleteMessage", this, other),
            ensureMessageId("deleteMessage", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteMessages | ctx.api.deleteMessages}.
     *
     * Use this method to delete multiple messages simultaneously. If some of the specified messages can't be found, they are skipped. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessages}
     * @param message_ids A list of 1-100 identifiers of messages to delete. See {@link deleteMessage} for limitations on which messages can be deleted.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteMessages(
        message_ids: number[],
        other?: Partial<ApiParameters<"deleteMessages">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteMessages(
            ensureChatId("deleteMessages", this, other),
            message_ids,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteEphemeralMessage | ctx.api.deleteEphemeralMessage}.
     *
     * Use this method to delete an ephemeral message. Note that it is not guaranteed that the user will receive the message deletion event, especially if they are offline. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `receiver_user_id` from {@link msg | ctx.msg}{@link Message.receiver_user | .receiver_user}{@link User.id | .id}
     * - `ephemeral_message_id` from {@link msg | ctx.msg}{@link Message.ephemeral_message_id | .ephemeral_message_id}
     *
     * @see {@link https://core.telegram.org/bots/api#deleteephemeralmessage}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteEphemeralMessage(
        other?: Partial<ApiParameters<"deleteEphemeralMessage">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteEphemeralMessage(
            ensureChatId("deleteEphemeralMessage", this, other),
            ensureReceiverUserId("deleteEphemeralMessage", this, other),
            ensureEphemeralMessageId("deleteEphemeralMessage", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteMessageReactionByUser | ctx.api.deleteMessageReactionByUser}.
     *
     * Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessagereaction}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteMessageReactionByAuthor(
        other?: Partial<ApiParameters<"deleteMessageReaction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteMessageReactionByUser(
            ensureChatId("deleteMessageReaction", this, other),
            ensureMessageId("deleteMessageReaction", this, other),
            ensureUserId("deleteMessageReaction", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteMessageReactionByUser | ctx.api.deleteMessageReactionByUser}.
     *
     * Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessagereaction}
     * @param user_id Identifier of the user whose reaction will be removed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteMessageReactionByUser(
        user_id: number,
        other?: Partial<ApiParameters<"deleteMessageReaction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteMessageReactionByUser(
            ensureChatId("deleteMessageReaction", this, other),
            ensureMessageId("deleteMessageReaction", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteMessageReactionByChat | ctx.api.deleteMessageReactionByChat}.
     *
     * Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     * - `actor_chat_id` from {@link messageReaction | ctx.messageReaction}{@link MessageReactionUpdated.actor_chat | .actor_chat}{@link Chat.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessagereaction}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteMessageReactionByChatAuthor(
        other?: Partial<ApiParameters<"deleteMessageReaction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteMessageReactionByChat(
            ensureChatId("deleteMessageReaction", this, other),
            ensureMessageId("deleteMessageReaction", this, other),
            ensureActorChatId("deleteMessageReaction", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteMessageReactionByChat | ctx.api.deleteMessageReactionByChat}.
     *
     * Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `message_id` from {@link msgId | ctx.msgId}
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessagereaction}
     * @param actor_chat_id Identifier of the chat whose reaction will be removed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteMessageReactionByChat(
        actor_chat_id: number,
        other?: Partial<ApiParameters<"deleteMessageReaction">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteMessageReactionByChat(
            ensureChatId("deleteMessageReaction", this, other),
            ensureMessageId("deleteMessageReaction", this, other),
            actor_chat_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteAllMessageReactionsByUser | ctx.api.deleteAllMessageReactionsByUser}.
     *
     * Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given user. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}, except for chat join requests, where the current chat from {@link chatJoinRequest | ctx.chatJoinRequest}{@link ChatJoinRequest.chat | .chat}{@link Chat.id | .id} is used instead of the newly opened DM with the user
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#deleteallmessagereactions}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteAllMessageReactionsByAuthor(
        other?: Partial<ApiParameters<"deleteAllMessageReactions">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteAllMessageReactionsByUser(
            ensureCurrentChatId("deleteAllMessageReactions", this, other),
            ensureUserId("deleteAllMessageReactions", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteAllMessageReactionsByUser | ctx.api.deleteAllMessageReactionsByUser}.
     *
     * Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given user. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#deleteallmessagereactions}
     * @param user_id Identifier of the user whose reactions will be removed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteAllMessageReactionsByUser(
        user_id: number,
        other?: Partial<ApiParameters<"deleteAllMessageReactions">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteAllMessageReactionsByUser(
            ensureChatId("deleteAllMessageReactions", this, other),
            user_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteAllMessageReactionsByChat | ctx.api.deleteAllMessageReactionsByChat}.
     *
     * Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     * - `actor_chat_id` from {@link messageReaction | ctx.messageReaction}{@link MessageReactionUpdated.actor_chat | .actor_chat}{@link Chat.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#deleteallmessagereactions}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteAllMessageReactionsByChatAuthor(
        other?: Partial<ApiParameters<"deleteAllMessageReactions">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteAllMessageReactionsByChat(
            ensureChatId("deleteAllMessageReactions", this, other),
            ensureActorChatId("deleteAllMessageReactions", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteAllMessageReactionsByChat | ctx.api.deleteAllMessageReactionsByChat}.
     *
     * Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * @see {@link https://core.telegram.org/bots/api#deleteallmessagereactions}
     * @param actor_chat_id Identifier of the chat whose reactions will be removed
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteAllMessageReactionsByChat(
        actor_chat_id: number,
        other?: Partial<ApiParameters<"deleteAllMessageReactions">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteAllMessageReactionsByChat(
            ensureChatId("deleteAllMessageReactions", this, other),
            actor_chat_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendSticker | ctx.api.sendSticker}.
     *
     * Use this method to send static .WEBP, {@link https://telegram.org/blog/animated-stickers | animated} .TGS, or {@link https://telegram.org/blog/video-stickers-better-reactions | video} .WEBM stickers. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendsticker}
     * @param sticker Sticker to send. Pass a file_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a .WEBP sticker from the Internet, or upload a new .WEBP, .TGS, or .WEBM sticker using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Video and animated stickers can't be sent via an HTTP URL.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendSticker(
        sticker: InputFile | string,
        other?: Partial<ApiParameters<"sendSticker">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendSticker(
                ensureChatId("sendSticker", this, other),
                sticker,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendStickerEphemeralForCallback(
                cbQueryId,
                sticker,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.getStickerSet | ctx.api.getStickerSet}.
     *
     * Use this method to get a sticker set. On success, a {@link StickerSet} object is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     *
     * @see {@link https://core.telegram.org/bots/api#getstickerset}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getStickerSet(
        other?: Partial<ApiParameters<"getStickerSet">>,
        signal?: AbortSignal,
    ): Promise<StickerSet> {
        return await this.api.getStickerSet(
            ensureStickerSetName("getStickerSet", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.uploadStickerFile | ctx.api.uploadStickerFile}.
     *
     * Use this method to upload a file with a sticker for later use in the {@link createNewStickerSet}, {@link addStickerToSet}, or {@link replaceStickerInSet} methods (the file can be used multiple times). Returns the uploaded {@link File} on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#uploadstickerfile}
     * @param sticker A file with the sticker in .WEBP, .PNG, .TGS, or .WEBM format. See {@link https://core.telegram.org/stickers | https://core.telegram.org/stickers} for technical requirements. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     * @param sticker_format Format of the sticker, must be one of “static”, “animated”, “video”
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async uploadStickerFile(
        sticker: InputFile,
        sticker_format: "static" | "animated" | "video",
        other?: Partial<ApiParameters<"uploadStickerFile">>,
        signal?: AbortSignal,
    ): Promise<File> {
        return await this.api.uploadStickerFile(
            ensureUserId("uploadStickerFile", this, other),
            sticker,
            sticker_format,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.createNewStickerSet | ctx.api.createNewStickerSet}.
     *
     * Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#createnewstickerset}
     * @param name Short name of sticker set, to be used in `t.me/addstickers/` URLs (e.g., _animals_). Can contain only English letters, digits and underscores. Must begin with a letter, can't contain consecutive underscores and must end in `"_by_<bot_username>"`. `<bot_username>` is case insensitive. 1-64 characters.
     * @param title Sticker set title, 1-64 characters
     * @param stickers A list of 1-50 initial stickers to be added to the sticker set
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async createNewStickerSet(
        name: string,
        title: string,
        stickers: InputSticker[],
        other?: Partial<ApiParameters<"createNewStickerSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.createNewStickerSet(
            ensureUserId("createNewStickerSet", this, other),
            name,
            title,
            stickers,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.addStickerToSet | ctx.api.addStickerToSet}.
     *
     * Use this method to add a new sticker to a set created by the bot. Emoji sticker sets can have up to 200 stickers. Other sticker sets can have up to 120 stickers. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     *
     * @see {@link https://core.telegram.org/bots/api#addstickertoset}
     * @param sticker An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set isn't changed.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async addStickerToSet(
        sticker: InputSticker,
        other?: Partial<ApiParameters<"addStickerToSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.addStickerToSet(
            ensureUserId("addStickerToSet", this, other),
            ensureStickerSetName("addStickerToSet", this, other),
            sticker,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setStickerPositionInSet | ctx.api.setStickerPositionInSet}.
     *
     * Use this method to move a sticker in a set created by the bot to a specific position. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `sticker` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.file_id | .file_id}
     *
     * @see {@link https://core.telegram.org/bots/api#setstickerpositioninset}
     * @param position New sticker position in the set, zero-based
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setStickerPositionInSet(
        position: number,
        other?: Partial<ApiParameters<"setStickerPositionInSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setStickerPositionInSet(
            ensureSticker("setStickerPositionInSet", this, other),
            position,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteStickerFromSet | ctx.api.deleteStickerFromSet}.
     *
     * Use this method to delete a sticker from a set created by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `sticker` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.file_id | .file_id}
     *
     * @see {@link https://core.telegram.org/bots/api#deletestickerfromset}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteStickerFromSet(
        other?: Partial<ApiParameters<"deleteStickerFromSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteStickerFromSet(
            ensureSticker("deleteStickerFromSet", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.replaceStickerInSet | ctx.api.replaceStickerInSet}.
     *
     * Use this method to replace an existing sticker in a sticker set with a new one. The method is equivalent to calling {@link deleteStickerFromSet}, then {@link addStickerToSet}, then {@link setStickerPositionInSet}. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     * - `old_sticker` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.file_id | .file_id}
     *
     * @see {@link https://core.telegram.org/bots/api#replacestickerinset}
     * @param sticker An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set remains unchanged.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async replaceStickerInSet(
        sticker: InputSticker,
        other?: Partial<ApiParameters<"replaceStickerInSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.replaceStickerInSet(
            ensureUserId("replaceStickerInSet", this, other),
            ensureStickerSetName("replaceStickerInSet", this, other),
            ensureOldSticker("replaceStickerInSet", this, other),
            sticker,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setStickerEmojiList | ctx.api.setStickerEmojiList}.
     *
     * Use this method to change the list of emoji assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `sticker` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.file_id | .file_id}
     *
     * @see {@link https://core.telegram.org/bots/api#setstickeremojilist}
     * @param emoji_list A list of 1-20 emoji associated with the sticker
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setStickerEmojiList(
        emoji_list: string[],
        other?: Partial<ApiParameters<"setStickerEmojiList">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setStickerEmojiList(
            ensureSticker("setStickerEmojiList", this, other),
            emoji_list,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setStickerKeywords | ctx.api.setStickerKeywords}.
     *
     * Use this method to change search keywords assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `sticker` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.file_id | .file_id}
     *
     * @see {@link https://core.telegram.org/bots/api#setstickerkeywords}
     * @param keywords A list of 0-20 search keywords for the sticker with a total length of up to 64 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setStickerKeywords(
        keywords: string[] | undefined,
        other?: Partial<ApiParameters<"setStickerKeywords">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setStickerKeywords(
            ensureSticker("setStickerKeywords", this, other),
            keywords,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setStickerMaskPosition | ctx.api.setStickerMaskPosition}.
     *
     * Use this method to change the {@link MaskPosition | mask position} of a mask sticker. The sticker must belong to a sticker set that was created by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `sticker` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.file_id | .file_id}
     *
     * @see {@link https://core.telegram.org/bots/api#setstickermaskposition}
     * @param mask_position An object with the position where the mask should be placed on faces. Omit the parameter to remove the mask position.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setStickerMaskPosition(
        mask_position: MaskPosition | undefined,
        other?: Partial<ApiParameters<"setStickerMaskPosition">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setStickerMaskPosition(
            ensureSticker("setStickerMaskPosition", this, other),
            mask_position,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setStickerSetTitle | ctx.api.setStickerSetTitle}.
     *
     * Use this method to set the title of a created sticker set. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     *
     * @see {@link https://core.telegram.org/bots/api#setstickersettitle}
     * @param title Sticker set title, 1-64 characters
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setStickerSetTitle(
        title: string,
        other?: Partial<ApiParameters<"setStickerSetTitle">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setStickerSetTitle(
            ensureStickerSetName("setStickerSetTitle", this, other),
            title,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setStickerSetThumbnail | ctx.api.setStickerSetThumbnail}.
     *
     * Use this method to set the thumbnail of a regular or mask sticker set. The format of the thumbnail file must match the format of the stickers in the set. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#setstickersetthumbnail}
     * @param thumbnail A **.WEBP** or **.PNG** image with the thumbnail, must be up to 128 kilobytes in size and have a width and height of exactly 100px, or a **.TGS** animation with a thumbnail up to 32 kilobytes in size (see {@link https://core.telegram.org/stickers#animation-requirements | https://core.telegram.org/stickers#animation-requirements} for animated sticker technical requirements), or a **.WEBM** video with the thumbnail up to 32 kilobytes in size; see {@link https://core.telegram.org/stickers#video-requirements | https://core.telegram.org/stickers#video-requirements} for video sticker technical requirements. Pass a _file_id_ as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Animated and video sticker set thumbnails can't be uploaded via HTTP URL. If omitted, then the thumbnail is dropped and the first sticker is used as the thumbnail.
     * @param format Format of the thumbnail, must be one of “static” for a **.WEBP** or **.PNG** image, “animated” for a **.TGS** animation, or “video” for a **.WEBM** video
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setStickerSetThumbnail(
        thumbnail: InputFile | string | undefined,
        format: "static" | "animated" | "video",
        other?: Partial<ApiParameters<"setStickerSetThumbnail">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setStickerSetThumbnail(
            ensureStickerSetName("setStickerSetThumbnail", this, other),
            ensureUserId("setStickerSetThumbnail", this, other),
            thumbnail,
            format,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setCustomEmojiStickerSetThumbnail | ctx.api.setCustomEmojiStickerSetThumbnail}.
     *
     * Use this method to set the thumbnail of a custom emoji sticker set. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     *
     * @see {@link https://core.telegram.org/bots/api#setcustomemojistickersetthumbnail}
     * @param custom_emoji_id Custom emoji identifier of a sticker from the sticker set; pass an empty string to drop the thumbnail and use the first sticker as the thumbnail
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setCustomEmojiStickerSetThumbnail(
        custom_emoji_id: string | undefined,
        other?: Partial<ApiParameters<"setCustomEmojiStickerSetThumbnail">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setCustomEmojiStickerSetThumbnail(
            ensureStickerSetName(
                "setCustomEmojiStickerSetThumbnail",
                this,
                other,
            ),
            custom_emoji_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.deleteStickerSet | ctx.api.deleteStickerSet}.
     *
     * Use this method to delete a sticker set that was created by the bot. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `name` from {@link msg | ctx.msg}{@link Message.sticker | .sticker}{@link Sticker.set_name | .set_name}
     *
     * @see {@link https://core.telegram.org/bots/api#deletestickerset}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async deleteStickerSet(
        other?: Partial<ApiParameters<"deleteStickerSet">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.deleteStickerSet(
            ensureStickerSetName("deleteStickerSet", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendRichMessage | ctx.api.sendRichMessage}.
     *
     * Use this method to send rich messages. If the message contains a block with a media element, then the bot must have the right to send the media to the chat. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendrichmessage}
     * @param rich_message The message to be sent
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendRichMessage(
        rich_message: InputRichMessage,
        other?: Partial<ApiParameters<"sendRichMessage">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        const cbQueryId = ephemeralCallbackQueryId(other);
        if (cbQueryId === undefined) {
            return await this.api.sendRichMessage(
                ensureChatId("sendRichMessage", this, other),
                rich_message,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        } else {
            return await this.api.sendRichMessageEphemeralForCallback(
                cbQueryId,
                rich_message,
                fillConnectionThreadTopic(this, other),
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.sendRichMessageDraft | ctx.api.sendRichMessageDraft}.
     *
     * Use this method to stream a partial rich message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call {@link sendRichMessage} with the complete message to persist it in the user's chat. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendrichmessagedraft}
     * @param draft_id Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation.
     * @param rich_message The partial message to be streamed. Direct upload of new files and explicit upload of files by a URL aren't supported.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendRichMessageDraft(
        draft_id: number,
        rich_message: InputRichMessage,
        other?: Partial<ApiParameters<"sendRichMessageDraft">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.sendRichMessageDraft(
            ensureChatId("sendRichMessageDraft", this, other),
            draft_id,
            rich_message,
            fillThread(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerInlineQuery | ctx.api.answerInlineQuery}.
     *
     * Use this method to send answers to an inline query. On success, `true` is returned.
     *
     * No more than **50** results per query are allowed.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `inline_query_id` from {@link inlineQuery | ctx.inlineQuery}{@link InlineQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answerinlinequery}
     * @param results An Array of results for the inline query
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerInlineQuery(
        results: InlineQueryResult[],
        other?: Partial<ApiParameters<"answerInlineQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.answerInlineQuery(
            ensureInlineQueryId("answerInlineQuery", this, other),
            results,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendInvoice | ctx.api.sendInvoice}.
     *
     * Use this method to send invoices. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     * - `direct_messages_topic_id` from {@link msg | ctx.msg}{@link Message.direct_messages_topic | .direct_messages_topic}{@link DirectMessagesTopic.topic_id | .topic_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendinvoice}
     * @param title Product name, 1-32 characters
     * @param description Product description, 1-255 characters
     * @param payload Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes.
     * @param currency Three-letter ISO 4217 currency code, see {@link https://core.telegram.org/bots/payments#supported-currencies | more on currencies}. Pass “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     * @param prices Price breakdown, a list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendInvoice(
        title: string,
        description: string,
        payload: string,
        currency: string,
        prices: LabeledPrice[],
        other?: Partial<ApiParameters<"sendInvoice">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendInvoice(
            ensureChatId("sendInvoice", this, other),
            title,
            description,
            payload,
            currency,
            prices,
            fillThreadTopic(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerShippingQueryOk | ctx.api.answerShippingQueryOk}.
     *
     * If you sent an invoice requesting a shipping address and the parameter _is_flexible_ was specified, the Bot API will send an {@link Update} with a _shipping_query_ field to the bot. Use this method to reply to shipping queries. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `shipping_query_id` from {@link shippingQuery | ctx.shippingQuery}{@link ShippingQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answershippingquery}
     * @param shipping_options An Array of available shipping options
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerShippingQueryOk(
        shipping_options: ShippingOption[],
        other?: Partial<ApiParameters<"answerShippingQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.answerShippingQueryOk(
            ensureShippingQueryId("answerShippingQuery", this, other),
            shipping_options,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerShippingQueryError | ctx.api.answerShippingQueryError}.
     *
     * If you sent an invoice requesting a shipping address and the parameter _is_flexible_ was specified, the Bot API will send an {@link Update} with a _shipping_query_ field to the bot. Use this method to reply to shipping queries. On success, `true` is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `shipping_query_id` from {@link shippingQuery | ctx.shippingQuery}{@link ShippingQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answershippingquery}
     * @param error_message Error message in human-readable form that explains why it is impossible to complete the order (e.g. “Sorry, delivery to your desired address is unavailable”). Telegram will display this message to the user.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerShippingQuery(
        error_message: string,
        other?: Partial<ApiParameters<"answerShippingQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.answerShippingQueryError(
            ensureShippingQueryId("answerShippingQuery", this, other),
            error_message,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerPreCheckoutQueryOk | ctx.api.answerPreCheckoutQueryOk}.
     *
     * Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an {@link Update} with the field _pre_checkout_query_. Use this method to respond to such pre-checkout queries. On success, `true` is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `pre_checkout_query_id` from {@link preCheckoutQuery | ctx.preCheckoutQuery}{@link PreCheckoutQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answerprecheckoutquery}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerPreCheckoutQueryOk(
        other?: Partial<ApiParameters<"answerPreCheckoutQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.answerPreCheckoutQueryOk(
            ensurePreCheckoutQueryId("answerPreCheckoutQuery", this, other),
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.answerPreCheckoutQueryError | ctx.api.answerPreCheckoutQueryError}.
     *
     * Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an {@link Update} with the field _pre_checkout_query_. Use this method to respond to such pre-checkout queries. On success, `true` is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `pre_checkout_query_id` from {@link preCheckoutQuery | ctx.preCheckoutQuery}{@link PreCheckoutQuery.id | .id}
     *
     * @see {@link https://core.telegram.org/bots/api#answerprecheckoutquery}
     * @param error_message Error message in human-readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async answerPreCheckoutQuery(
        error_message: string,
        other?: Partial<ApiParameters<"answerPreCheckoutQuery">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.answerPreCheckoutQueryError(
            ensurePreCheckoutQueryId("answerPreCheckoutQuery", this, other),
            error_message,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.refundStarPayment | ctx.api.refundStarPayment}.
     *
     * Refunds a successful payment in {@link https://t.me/BotNews/90 | Telegram Stars}. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#refundstarpayment}
     * @param telegram_payment_charge_id Telegram payment identifier
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async refundStarPayment(
        telegram_payment_charge_id: string,
        other?: Partial<ApiParameters<"refundStarPayment">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.refundStarPayment(
            ensureUserId("refundStarPayment", this, other),
            telegram_payment_charge_id,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.editUserStarSubscription | ctx.api.editUserStarSubscription}.
     *
     * Allows the bot to cancel or re-enable extension of a subscription paid in Telegram Stars. Returns `true` on success.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#edituserstarsubscription}
     * @param telegram_payment_charge_id Telegram payment identifier for the subscription
     * @param is_canceled Pass `true` to cancel extension of the user subscription; the subscription must be active up to the end of the current subscription period. Pass `false` to allow the user to re-enable a subscription that was previously canceled by the bot.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async editUserStarSubscription(
        telegram_payment_charge_id: string,
        is_canceled: boolean,
        other?: Partial<ApiParameters<"editUserStarSubscription">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.editUserStarSubscription(
            ensureUserId("editUserStarSubscription", this, other),
            telegram_payment_charge_id,
            is_canceled,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setPassportDataErrors | ctx.api.setPassportDataErrors}.
     *
     * Informs a user that some of the Telegram Passport elements they provided contain errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns `true` on success.
     *
     * Use this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     *
     * @see {@link https://core.telegram.org/bots/api#setpassportdataerrors}
     * @param errors An Array describing the errors
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setPassportDataErrors(
        errors: PassportElementError[],
        other?: Partial<ApiParameters<"setPassportDataErrors">>,
        signal?: AbortSignal,
    ): Promise<true> {
        return await this.api.setPassportDataErrors(
            ensureUserId("setPassportDataErrors", this, other),
            errors,
            other,
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.sendGame | ctx.api.sendGame}.
     *
     * Use this method to send a game. On success, the sent {@link Message} is returned.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `chat_id` from {@link chatId | ctx.chatId}
     *
     * In addition, the following parameters are pre-supplied optionally if they exist in the current update:
     *
     * - `business_connection_id` from {@link businessConnectionId | ctx.businessConnectionId}
     * - `message_thread_id` from {@link msg | ctx.msg}{@link Message.message_thread_id | .message_thread_id} (only if {@link msg | ctx.msg}{@link Message.is_topic_message | .is_topic_message} is set) or {@link stoppedMessageGeneration | ctx.stoppedMessageGeneration}{@link MessageGenerationStopped.message_thread_id | .message_thread_id}
     *
     * @see {@link https://core.telegram.org/bots/api#sendgame}
     * @param game_short_name Short name of the game, serves as the unique identifier for the game. Set up your games via {@link https://t.me/botfather | \@BotFather}.
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async sendGame(
        game_short_name: string,
        other?: Partial<ApiParameters<"sendGame">>,
        signal?: AbortSignal,
    ): Promise<Message> {
        return await this.api.sendGame(
            ensureChatId("sendGame", this, other),
            game_short_name,
            fillConnectionThread(this, other),
            signal,
        );
    }
    /**
     * Context-aware alias for {@link Api.setGameScore | ctx.api.setGameScore}.
     *
     * Use this method to set the score of the specified user in a game message. On success, if the message is not an inline message, the {@link Message} is returned; otherwise, `true` is returned. Returns an error if the new score is not greater than the user's current score in the chat and _force_ is `false`.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * @see {@link https://core.telegram.org/bots/api#setgamescore}
     * @param score New score, must be non-negative
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async setGameScore(
        score: number,
        other?: Partial<ApiParameters<"setGameScore">>,
        signal?: AbortSignal,
    ): Promise<true | Message> {
        const ilMsgId = other?.inline_message_id ??
            this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.setGameScore(
                ensureUserId("setGameScore", this, other),
                score,
                ensureChatId("setGameScore", this, other),
                ensureMessageId("setGameScore", this, other),
                other,
                signal,
            );
        } else {
            return await this.api.setGameScoreInline(
                ensureUserId("setGameScore", this, other),
                score,
                ilMsgId,
                other,
                signal,
            );
        }
    }
    /**
     * Context-aware alias for {@link Api.getGameHighScores | ctx.api.getGameHighScores}.
     *
     * Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. Returns an Array of {@link GameHighScore} objects.
     *
     * > This method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and their neighbors are not among them. Please note that this behavior is subject to change.
     *
     * The following parameters are pre-supplied based on the current update:
     *
     * - `user_id` from {@link fromId | ctx.fromId}
     * - `inline_message_id` from {@link inlineMessageId | ctx.inlineMessageId}
     * - `chat_id` from {@link chatId | ctx.chatId} (if no value for `inline_message_id` exists)
     * - `message_id` from {@link msgId | ctx.msgId} (if no value for `inline_message_id` exists)
     *
     * @see {@link https://core.telegram.org/bots/api#getgamehighscores}
     * @param other Options object with all optional parameters
     * @param signal Optional {@link AbortSignal} to cancel the request
     */
    async getGameHighScores(
        other?: Partial<ApiParameters<"getGameHighScores">>,
        signal?: AbortSignal,
    ): Promise<GameHighScore[]> {
        const ilMsgId = other?.inline_message_id ??
            this.inlineMessageId;
        if (
            ilMsgId === undefined ||
            (other?.chat_id !== undefined && other.message_id !== undefined)
        ) {
            return await this.api.getGameHighScores(
                ensureUserId("getGameHighScores", this, other),
                ensureChatId("getGameHighScores", this, other),
                ensureMessageId("getGameHighScores", this, other),
                other,
                signal,
            );
        } else {
            return await this.api.getGameHighScoresInline(
                ensureUserId("getGameHighScores", this, other),
                ilMsgId,
                other,
                signal,
            );
        }
    }
}

// === Filtered context types
export type MatchContextCore = { match: Present };
export type MatchContext<C extends Context> =
    & C
    & MatchContextCore;
export type CommandMatchContextCore = { match: Present; args: Present };
export type CommandMatchContext<C extends Context> =
    & C
    & CommandMatchContextCore;

export type HearsContextCore =
    & FilterQueryContextCore<":text" | ":caption">
    & MatchContextCore;
export type HearsContext<C extends Context> = MatchContext<
    FilterQueryContext<C, ":text" | ":caption">
>;

export type CommandContextCore =
    & FilterQueryContextCore<"::bot_command">
    & CommandMatchContextCore;
export type CommandContext<C extends Context> = CommandMatchContext<
    FilterQueryContext<C, "::bot_command">
>;

export type CallbackQueryContextCore =
    & FilterQueryContextCore<"callback_query:data">
    & MatchContextCore;
export type CallbackQueryContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "callback_query:data">
>;

export type WidgetQueryContextCore =
    & FilterQueryContextCore<"widget_query">
    & MatchContextCore;
export type WidgetQueryContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "widget_query">
>;

export type SharedWidgetQueryContextCore =
    & FilterQueryContextCore<"shared_widget_query">
    & MatchContextCore;
export type SharedWidgetQueryContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "shared_widget_query">
>;

export type GameQueryContextCore =
    & FilterQueryContextCore<"callback_query:game_short_name">
    & MatchContextCore;
export type GameQueryContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "callback_query:game_short_name">
>;

export type InlineQueryContextCore =
    & FilterQueryContextCore<"inline_query">
    & MatchContextCore;
export type InlineQueryContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "inline_query">
>;

export type ReactionContextCore = FilterQueryContextCore<"message_reaction">;
export type ReactionContext<C extends Context> = FilterQueryContext<
    C,
    "message_reaction"
>;
export type ChosenInlineResultContextCore =
    & FilterQueryContextCore<"chosen_inline_result">
    & MatchContextCore;
export type ChosenInlineResultContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "chosen_inline_result">
>;
export type PreCheckoutQueryContextCore =
    & FilterQueryContextCore<"pre_checkout_query">
    & MatchContextCore;
export type PreCheckoutQueryContext<
    C extends Context,
> = MatchContext<FilterQueryContext<C, "pre_checkout_query">>;

export type ShippingQueryContextCore =
    & FilterQueryContextCore<"shipping_query">
    & MatchContextCore;
export type ShippingQueryContext<C extends Context> = MatchContext<
    FilterQueryContext<C, "shipping_query">
>;

export type ChatTypeContextCore<T extends Chat["type"]> = T extends unknown ?
        & Record<"update", ChatTypeUpdate<T>> // ctx.update
        & ChatType<T> // ctx.chat
        & Record<"chatId", number> // ctx.chatId
        & ChatTypeRecord<"msg", T> // ctx.msg
        & AliasProps<ChatTypeUpdate<T>> // ctx.message etc
    : never;
export type ChatTypeContext<C extends Context, T extends Chat["type"]> =
    T extends unknown ? C & ChatTypeContextCore<T> : never;
type ChatTypeUpdate<T extends Chat["type"]> =
    & ChatTypeRecord<
        | "message"
        | "edited_message"
        | "channel_post"
        | "edited_channel_post"
        | "guest_message"
        | "message_reaction"
        | "message_reaction_count"
        | "widget_query"
        | "my_chat_member"
        | "chat_member"
        | "chat_join_request"
        | "chat_boost"
        | "removed_chat_boost",
        T
    >
    & Partial<Record<"callback_query", ChatTypeRecord<"message", T>>>
    & ConstrainUpdatesByChatType<T>;
type ConstrainUpdatesByChatType<T extends Chat["type"]> = Record<
    | ([T] extends ["channel"] ? "message" | "edited_message" | "guest_message"
        : "channel_post" | "edited_channel_post")
    | ([T] extends ["private"] ? never
        :
            | "business_message"
            | "edited_business_message"
            | "deleted_business_messages"
            | "stopped_message_generation"),
    undefined
>;

type ChatTypeRecord<K extends string, T extends Chat["type"]> = Partial<
    Record<K, ChatType<T>>
>;
interface ChatType<T extends Chat["type"]> {
    chat: { type: T };
}

// === Util functions
function ensureChatId<T extends number | string>(
    method: "send" | "edit" | keyof ApiMethods,
    ctx: { chatId?: number },
    other?: { chat_id?: T },
): T | number {
    const chatId = other?.chat_id ?? ctx.chatId;
    if (chatId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not belong to a chat, so there is no known value for the parameter 'chat_id' to identify the target chat`,
        );
    }
    return chatId;
}
/**
 * Returns the callback query if the message is an ephemeral reply to it. Such
 * messages are not addressed by a chat, because callback queries from inline
 * messages do not contain it.
 */
function ephemeralCallbackQueryId(
    other?: { ephemeral_message_parameters?: EphemeralMessageParameters },
): string | undefined {
    const params = other?.ephemeral_message_parameters;
    return params?.receiver_user_id === undefined
        ? params?.callback_query_id
        : undefined;
}
function ensureCurrentChatId<T extends number | string>(
    method: keyof ApiMethods,
    ctx: {
        chatId?: number;
        chatJoinRequest?: { chat: { id: number } };
    },
    other?: { chat_id?: T },
): T | number {
    const chatId = other?.chat_id ?? ctx.chatJoinRequest?.chat.id ?? ctx.chatId;
    if (chatId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not belong to a chat, so there is no known value for the parameter 'chat_id' to identify the target chat`,
        );
    }
    return chatId;
}
function ensureFromChatId<T extends number | string>(
    method: keyof ApiMethods,
    ctx: { chatId?: number },
    other?: { from_chat_id?: T },
): T | number {
    const fromChatId = other?.from_chat_id ?? ctx.chatId;
    if (fromChatId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not belong to a chat, so there is no known value for the parameter 'from_chat_id' to identify the origin chat`,
        );
    }
    return fromChatId;
}
function ensureFromStoryChatId(
    method: "repostStory",
    ctx: {
        chatId?: number;
        msg?: { story?: { chat: { id: number } } };
    },
    other?: { from_chat_id?: number },
) {
    const fromChatId = other?.from_chat_id ?? ctx.msg?.story?.chat.id ??
        ctx.chatId;
    if (fromChatId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a story message, so there is no known value for the parameter 'from_chat_id' to identify the chat which posted the story`,
        );
    }
    return fromChatId;
}
function ensureMessageId(
    method: "edit" | keyof ApiMethods,
    ctx: { msgId?: number },
    other?: { message_id?: number },
) {
    const messageId = other?.message_id ?? ctx.msgId;
    if (messageId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a message, so there is no known value for the parameter 'message_id' to identify the original message`,
        );
    }
    return messageId;
}
function ensureBusinessConnectionId(
    method: keyof ApiMethods,
    ctx: { businessConnectionId?: string },
    other?: { business_connection_id?: string },
) {
    const businessConnectionId = other?.business_connection_id ??
        ctx.businessConnectionId;
    if (businessConnectionId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a business connection, so there is no known value for the parameter 'business_connection_id'`,
        );
    }
    return businessConnectionId;
}
function ensureUserId(
    method: keyof ApiMethods,
    ctx: { fromId?: number },
    other?: { user_id?: number },
) {
    const userId = other?.user_id ?? ctx.fromId;
    if (userId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a user object, so there is no known value for the parameter 'user_id'`,
        );
    }
    return userId;
}
function ensureManagedBotId(
    method: keyof ApiMethods,
    ctx: { managedBotId?: number },
    other?: { user_id?: number },
) {
    const managedBotId = other?.user_id ?? ctx.managedBotId;
    if (managedBotId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a managed bot, so there is no known value for the parameter 'user_id'`,
        );
    }
    return managedBotId;
}
function ensureFileId(
    method: keyof ApiMethods,
    ctx: { msg?: Message },
    other?: { file_id?: string },
) {
    let m: Message | undefined;
    const fileId = other?.file_id ??
        ((m = ctx.msg) === undefined
            ? undefined
            : m.photo !== undefined
            ? m.photo[m.photo.length - 1]
            : m.animation ??
                m.audio ??
                m.document ??
                m.video ??
                m.video_note ??
                m.voice ??
                m.sticker)?.file_id;
    if (fileId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a file, so there is no known value for the parameter 'file_id'`,
        );
    }
    return fileId;
}
function ensureSenderChatId(
    method: keyof ApiMethods,
    ctx: { msg?: Message },
    other?: { sender_chat_id?: number },
) {
    const senderChatId = other?.sender_chat_id ?? ctx.msg?.sender_chat?.id;
    if (senderChatId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a sender chat, so there is no known value for the parameter 'sender_chat_id'`,
        );
    }
    return senderChatId;
}
function ensureActorChatId(
    method: keyof ApiMethods,
    ctx: { messageReaction?: { actor_chat?: Chat } },
    other?: { actor_chat_id?: number },
) {
    const actorChatId = other?.actor_chat_id ??
        ctx.messageReaction?.actor_chat?.id;
    if (actorChatId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain an actor chat, so there is no known value for the parameter 'actor_chat_id'`,
        );
    }
    return actorChatId;
}
function ensureMessageThreadId(
    method: keyof ApiMethods,
    ctx: {
        msg?: { message_thread_id?: number };
        stoppedMessageGeneration?: { message_thread_id?: number };
    },
    other?: { message_thread_id?: number },
) {
    const messageThreadId = other?.message_thread_id ??
        (ctx.msg ?? ctx.stoppedMessageGeneration)?.message_thread_id;
    if (messageThreadId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a message inside a thread, so there is no known value for the parameter 'message_thread_id'`,
        );
    }
    return messageThreadId;
}
function ensureCallbackQueryId(
    method: keyof ApiMethods,
    ctx: { callbackQuery?: { id?: string } },
    other?: { callback_query_id?: string },
) {
    const callbackQueryId = other?.callback_query_id ?? ctx.callbackQuery?.id;
    if (callbackQueryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a callback query, so there is no known value for the parameter 'callback_query_id'`,
        );
    }
    return callbackQueryId;
}
function ensureWidgetQueryId(
    method: keyof ApiMethods,
    ctx: { widgetQuery?: { id: string }; sharedWidgetQuery?: { id: string } },
    other?: { widget_query_id?: string },
) {
    const widgetQueryId = other?.widget_query_id ?? ctx.widgetQuery?.id ??
        ctx.sharedWidgetQuery?.id;
    if (widgetQueryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a widget query, so there is no known value for the parameter 'widget_query_id'`,
        );
    }
    return widgetQueryId;
}
function ensureWidgetId(
    method: keyof ApiMethods,
    ctx: {
        widgetQuery?: { widget_id?: string };
        sharedWidgetQuery?: { widget_id: string };
        msg?: { widget?: { id?: string } };
    },
    other?: { widget_id?: string },
) {
    const widgetId = other?.widget_id ?? ctx.widgetQuery?.widget_id ??
        ctx.sharedWidgetQuery?.widget_id ?? ctx.msg?.widget?.id;
    if (widgetId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a shared widget, so there is no known value for the parameter 'widget_id'`,
        );
    }
    return widgetId;
}
function ensureChatJoinRequestQueryId(
    method: "answerChatJoinRequestQuery" | "sendChatJoinRequestWebApp",
    ctx: { chatJoinRequest?: { query_id?: string } },
    other?: { chat_join_request_query_id?: string },
) {
    const queryId = other?.chat_join_request_query_id ??
        ctx.chatJoinRequest?.query_id;
    if (queryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a chat join request query, so there is no known value for the parameter 'chat_join_request_query_id'`,
        );
    }
    return queryId;
}
function ensureGuestQueryId(
    method: keyof ApiMethods,
    ctx: { msg?: { guest_query_id?: string } },
    other?: { guest_query_id?: string },
) {
    const guestQueryId = other?.guest_query_id ?? ctx.msg?.guest_query_id;
    if (guestQueryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a guest query, so there is no known value for the parameter 'guest_query_id'`,
        );
    }
    return guestQueryId;
}
function ensureReceiverUserId(
    method: keyof ApiMethods,
    ctx: { msg?: { receiver_user?: User } },
    other?: { receiver_user_id?: number },
) {
    const receiverUserId = other?.receiver_user_id ??
        ctx.msg?.receiver_user?.id;
    if (receiverUserId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a receiver user, so there is no known value for the parameter 'receiver_user_id'`,
        );
    }
    return receiverUserId;
}
function ensureEphemeralMessageId(
    method: keyof ApiMethods,
    ctx: { msg?: { ephemeral_message_id?: number } },
    other?: { ephemeral_message_id?: number },
) {
    const ephemeralMessageId = other?.ephemeral_message_id ??
        ctx.msg?.ephemeral_message_id;
    if (ephemeralMessageId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain an ephemeral message, so there is no known value for the parameter 'ephemeral_message_id'`,
        );
    }
    return ephemeralMessageId;
}
function ensureStoryId(
    method: keyof ApiMethods,
    ctx: { msg?: { story?: { id: number } } },
    other?: { story_id?: number },
) {
    const storyId = other?.story_id ?? ctx.msg?.story?.id;
    if (storyId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a story message, so there is no known value for the parameter 'story_id'`,
        );
    }
    return storyId;
}
function ensureFromStoryId(
    method: keyof ApiMethods,
    ctx: { msg?: { story?: { id: number } } },
    other?: { from_story_id?: number },
) {
    const fromStoryId = other?.from_story_id ?? ctx.msg?.story?.id;
    if (fromStoryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a story message, so there is no known value for the parameter 'from_story_id'`,
        );
    }
    return fromStoryId;
}
function ensureStickerSetName(
    method: keyof ApiMethods,
    ctx: { msg?: { sticker?: { set_name?: string } } },
    other?: { name?: string },
) {
    const name = other?.name ?? ctx.msg?.sticker?.set_name;
    if (name === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a sticker with a sticker set name, so there is no known value for the parameter 'name'`,
        );
    }
    return name;
}
function ensureSticker(
    method: keyof ApiMethods,
    ctx: { msg?: { sticker?: { file_id?: string } } },
    other?: { sticker?: string },
) {
    const sticker = other?.sticker ?? ctx.msg?.sticker?.file_id;
    if (sticker === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a sticker, so there is no known value for the parameter 'sticker'`,
        );
    }
    return sticker;
}
function ensureOldSticker(
    method: keyof ApiMethods,
    ctx: { msg?: { sticker?: { file_id?: string } } },
    other?: { old_sticker?: string },
) {
    const oldSticker = other?.old_sticker ?? ctx.msg?.sticker?.file_id;
    if (oldSticker === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a sticker, so there is no known value for the parameter 'old_sticker'`,
        );
    }
    return oldSticker;
}
function ensureInlineQueryId(
    method: keyof ApiMethods,
    ctx: { inlineQuery?: { id?: string } },
    other?: { inline_query_id?: string },
) {
    const inlineQueryId = other?.inline_query_id ?? ctx.inlineQuery?.id;
    if (inlineQueryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain an inline query, so there is no known value for the parameter 'inline_query_id'`,
        );
    }
    return inlineQueryId;
}
function ensureShippingQueryId(
    method: keyof ApiMethods,
    ctx: { shippingQuery?: { id?: string } },
    other?: { shipping_query_id?: string },
) {
    const shippingQueryId = other?.shipping_query_id ?? ctx.shippingQuery?.id;
    if (shippingQueryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a shipping query, so there is no known value for the parameter 'shipping_query_id'`,
        );
    }
    return shippingQueryId;
}
function ensurePreCheckoutQueryId(
    method: keyof ApiMethods,
    ctx: { preCheckoutQuery?: { id?: string } },
    other?: { pre_checkout_query_id?: string },
) {
    const preCheckoutQueryId = other?.pre_checkout_query_id ??
        ctx.preCheckoutQuery?.id;
    if (preCheckoutQueryId === undefined) {
        throw new Error(
            `Cannot call '${method}' because this update does not contain a pre-checkout query, so there is no known value for the parameter 'pre_checkout_query_id'`,
        );
    }
    return preCheckoutQueryId;
}

/** Finds the topic that new messages should be sent to */
function currentThread(ctx: Context) {
    const source = ctx.msg?.is_topic_message
        ? ctx.msg
        : ctx.stoppedMessageGeneration;
    return source?.message_thread_id === undefined
        ? {}
        : { message_thread_id: source.message_thread_id };
}
/** business_connection_id */
function fillConnection<T extends Record<string, unknown>>(
    ctx: Context,
    other?: T,
) {
    return {
        business_connection_id: ctx.businessConnectionId,
        ...other,
    };
}
/** message_thread_id */
function fillThread<T extends Record<string, unknown>>(
    ctx: Context,
    other?: T,
) {
    return {
        ...currentThread(ctx),
        ...other,
    };
}
/** business_connection_id, message_thread_id */
function fillConnectionThread<T extends Record<string, unknown>>(
    ctx: Context,
    other?: T,
) {
    return {
        business_connection_id: ctx.businessConnectionId,
        ...currentThread(ctx),
        ...other,
    };
}
/** message_thread_id, direct_messages_topic_id */
function fillThreadTopic<T extends Record<string, unknown>>(
    ctx: Context,
    other?: T,
) {
    return {
        ...currentThread(ctx),
        direct_messages_topic_id: ctx.msg?.direct_messages_topic?.topic_id,
        ...other,
    };
}
/** business_connection_id, message_thread_id, direct_messages_topic_id */
function fillConnectionThreadTopic<T extends Record<string, unknown>>(
    ctx: Context,
    other?: T,
) {
    return {
        business_connection_id: ctx.businessConnectionId,
        ...currentThread(ctx),
        direct_messages_topic_id: ctx.msg?.direct_messages_topic?.topic_id,
        ...other,
    };
}

function assignMatchResult(
    ctx: Context,
    result: MatchResult<Trigger>,
): boolean {
    if (result.hasMatch) ctx.match = result.match;
    return result.hasMatch;
}
function assignCommandMatchResult(
    ctx: Context,
    result: CommandMatchResult<string>,
): boolean {
    if (result.hasMatch) {
        ctx.match = result.match;
        ctx.args = result.args;
    }
    return result.hasMatch;
}

function noMatch(): Extract<
    MatchResult<never>,
    { hasMatch: false }
> {
    return {
        hasMatch: false,
        match: undefined,
        stringMatch: undefined,
        regexMatch: undefined,
    };
}
function noCommandMatch(): Extract<
    CommandMatchResult<never>,
    { hasMatch: false }
> {
    return {
        hasMatch: false,
        match: undefined,
        bareMatch: undefined,
        args: undefined,
    } as const;
}
function noReactionMatch(): Extract<
    ReactionMatchResult<never>,
    { hasMatch: false }
> {
    return {
        hasMatch: false,
        match: undefined,
    };
}

function commandSet(
    trigger?: MaybeArray<CommandTrigger>,
): Set<string> | undefined {
    if (trigger === undefined) return undefined;
    const commands = new Set(toArray(trigger));
    for (const command of commands) {
        if (command.startsWith("/")) {
            const better = command.substring(1);
            throw new Error(
                `Do not include '/' when registering command handlers (use '${better}' not '${command}')`,
            );
        }
    }
    return commands;
}
type ReactionSets = {
    emoji: Set<ReactionTypeEmoji["emoji"]>;
    customEmoji: Set<string>;
    paid: boolean;
};
function reactionSets(
    reactions?: MaybeArray<ReactionTrigger>,
): ReactionSets | undefined {
    if (reactions === undefined) return undefined;
    const normalized: ReactionType[] = typeof reactions === "string"
        ? [{ type: "emoji", emoji: reactions }]
        : toArray(reactions).map((emoji) =>
            typeof emoji === "string" ? { type: "emoji", emoji } : emoji
        );
    const emoji = new Set(
        normalized.filter((r) => r.type === "emoji")
            .map((r) => r.emoji),
    );
    const customEmoji = new Set(
        normalized.filter((r) => r.type === "custom_emoji")
            .map((r) => r.custom_emoji_id),
    );
    const paid = normalized.some((r) => r.type === "paid");
    return { emoji, customEmoji, paid };
}

function matchTriggers<T extends Trigger>(
    content: string,
    triggers: readonly T[],
): MatchResult<T>;
function matchTriggers(
    content: string,
    triggers: readonly Trigger[],
): MatchResult<Trigger> {
    for (const trigger of triggers) {
        if (typeof trigger === "string") {
            if (content !== trigger) continue;
            return {
                hasMatch: true,
                match: trigger,
                stringMatch: trigger,
                regexMatch: undefined,
            };
        } else {
            const match = content.match(trigger);
            if (match === null) continue;
            return {
                hasMatch: true,
                match,
                stringMatch: undefined,
                regexMatch: match,
            };
        }
    }
    return noMatch();
}

function matchCommandTriggers(
    ctx: FilterQueryContext<Context, "::bot_command">,
    commands: Set<string> | undefined,
): CommandMatchResult<string> {
    const cmd = extractCommandMatch(ctx, commands);
    if (cmd === undefined) return noCommandMatch();
    const { bare, full, args } = cmd;
    return { hasMatch: true, match: full, bareMatch: bare, args: args };
}
function isOwnUsername(me: BotFullInfo, username: string): boolean {
    const target = username.toLowerCase();
    return me.username?.toLowerCase() === target ||
        (me.active_usernames?.some((u) => u.toLowerCase() === target) ?? false);
}
function extractCommandMatch(
    ctx: FilterQueryContext<Context, "::bot_command">,
    commands: Set<string> | undefined,
): { bare: string; full: string; args: string } | undefined {
    const msg = ctx.message ?? ctx.channelPost;
    const txt = msg.text ?? msg.caption;
    const entities = msg.entities ?? msg.caption_entities;
    const entity = entities.find((entity) =>
        entity.offset === 0 && entity.type === "bot_command"
    );
    if (entity === undefined) return undefined;
    const length = entity.length;

    const full = txt.slice(1, length);
    const at = full.indexOf("@");
    const bare = at === -1 ? full : full.slice(0, at);
    const target = at === -1 ? undefined : full.slice(at + 1);
    const args = txt.slice(length).trimStart();
    const result = { full, bare, args };

    if (commands === undefined) {
        // match any command
        if (target === undefined) return result;
        if (!isOwnUsername(ctx.me, target)) return undefined;
        return result;
    } else {
        // match one of the given commands
        if (commands.has(full)) return result;
        if (target === undefined) return undefined;
        if (!commands.has(bare)) return undefined;
        if (!isOwnUsername(ctx.me, target)) return undefined;
        return result;
    }
}

function matchReactionTriggers(
    ctx: FilterQueryContext<Context, "message_reaction">,
    reactions: ReactionSets | undefined,
): ReactionMatchResult<ReactionTrigger> {
    const reaction = extractReactionMatch(ctx, reactions);
    if (reaction === undefined) return noReactionMatch();
    return { hasMatch: true, match: reaction };
}
function extractReactionMatch(
    ctx: FilterQueryContext<Context, "message_reaction">,
    reactions: ReactionSets | undefined,
): ReactionType | undefined {
    const { old_reaction, new_reaction } = ctx.messageReaction;
    // try to find a wanted reaction that is new and not old
    for (const reaction of new_reaction) {
        // first check if the reaction existed previously
        let isOld = false;
        if (reaction.type === "emoji") {
            for (const old of old_reaction) {
                if (old.type !== "emoji") continue;
                if (old.emoji === reaction.emoji) {
                    isOld = true;
                    break;
                }
            }
        } else if (reaction.type === "custom_emoji") {
            for (const old of old_reaction) {
                if (old.type !== "custom_emoji") continue;
                if (old.custom_emoji_id === reaction.custom_emoji_id) {
                    isOld = true;
                    break;
                }
            }
        } else if (reaction.type === "paid") {
            for (const old of old_reaction) {
                if (old.type !== "paid") continue;
                isOld = true;
                break;
            }
        } else {
            // always regard unsupported reaction types as new
        }
        // disregard reaction if it is not new
        if (isOld) continue;
        // always return true if all reactions are wanted
        if (reactions === undefined) return reaction;
        const { emoji, customEmoji, paid } = reactions;
        // check if the new reaction is wanted and short-circuit
        if (reaction.type === "emoji") {
            if (emoji.has(reaction.emoji)) return reaction;
        } else if (reaction.type === "custom_emoji") {
            if (customEmoji.has(reaction.custom_emoji_id)) return reaction;
        } else if (reaction.type === "paid") {
            if (paid) return reaction;
        }
        // new reaction not wanted or unsupported, check next one
    }
    return undefined;
}

function toArray<E>(e: MaybeArray<E>): E[] {
    return Array.isArray(e) ? e : [e];
}
