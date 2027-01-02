/* oxlint-disable typescript/no-explicit-any */
import type { Context } from "./context.ts";
import type {
    MaybeArray,
    Message,
    MessageEntity,
    Present,
    Update,
    WidgetQueryType,
} from "./types.ts";

// === DERIVE O(1) FILTER FUNCTIONS FROM QUERIES ===
export type FilterFunction<C extends Context, D extends C> = (
    ctx: C,
) => ctx is D;

const filterQueryCache = new Map<string, (ctx: Context) => boolean>();

/**
 * > This is an advanced function of grammY.
 *
 * Takes a filter query and turns it into a predicate function that can check in
 * constant time whether a given context object satisfies the query. The created
 * predicate can be passed to `bot.filter` and will narrow down the context
 * accordingly.
 *
 * This function is used internally by `bot.on` but exposed for advanced usage
 * like the following.
 * ```ts
 * // Listens for updates except forwards of messages or channel posts
 * bot.drop(matchFilter(':forward_origin'), ctx => { ... })
 * ```
 *
 * Check out the
 * [documentation](https://grammy.dev/ref/core/composer#on)
 * of `bot.on` for examples. In addition, the
 * [website](https://grammy.dev/guide/filter-queries) contains more
 * information about how filter queries work in grammY.
 *
 * @param filter A filter query or an array of filter queries
 */
export function matchFilter<C extends Context, Q extends FilterQuery>(
    filter: Q | Q[],
): FilterFunction<C, FilterQueryContext<C, Q>> {
    const queries = Array.isArray(filter) ? filter : [filter];
    const key = queries.join(",");
    const predicate =
        filterQueryCache.get(key) ??
        (() => {
            const parsed = parse(queries);
            const pred = compile(parsed);
            filterQueryCache.set(key, pred);
            return pred;
        })();
    return (ctx: C): ctx is FilterQueryContext<C, Q> => predicate(ctx);
}

export function parse(filter: FilterQuery | FilterQuery[]): string[][] {
    return Array.isArray(filter)
        ? filter.map((q) => q.split(":"))
        : [filter.split(":")];
}

function compile(parsed: string[][]): (ctx: Context) => boolean {
    const preprocessed = parsed.flatMap((q) => check(q, preprocess(q)));
    const ltree = treeify(preprocessed);
    const predicate = arborist(ltree); // arborists check trees
    return (ctx) => !!predicate(ctx.update, ctx);
}

export function preprocess(filter: string[]): string[][] {
    const valid: any = UPDATE_KEYS;
    const expanded = [filter]
        // expand L1
        .flatMap((q) => {
            const [l1, l2, l3] = q;
            // only expand if shortcut is given
            if (!(l1 in L1_SHORTCUTS)) return [q];
            // only expand for at least one non-empty part
            if (!l1 && !l2 && !l3) return [q];
            // perform actual expansion
            const targets = L1_SHORTCUTS[l1 as L1Shortcuts];
            const expanded = targets.map((s) => [s, l2, l3]);
            // assume that bare L1 expansions are always correct
            if (l2 === undefined) return expanded;
            // only filter out invalid expansions if we don't do this later
            if (l2 in L2_SHORTCUTS && (l2 || l3)) return expanded;
            // filter out invalid expansions, e.g. `channel_post:new_chat_member` for empty L1
            return expanded.filter(([s]) => !!valid[s]?.[l2]);
        })
        // expand L2
        .flatMap((q) => {
            const [l1, l2, l3] = q;
            // only expand if shortcut is given
            if (!(l2 in L2_SHORTCUTS)) return [q];
            // only expand for at least one non-empty part
            if (!l2 && !l3) return [q];
            // perform actual expansion
            const targets = L2_SHORTCUTS[l2 as L2Shortcuts];
            const expanded = targets.map((s) => [l1, s, l3]);
            // assume that bare L2 expansions are always correct
            if (l3 === undefined) return expanded;
            // filter out invalid expansions
            return expanded.filter(([, s]) => !!valid[l1]?.[s]?.[l3]);
        });
    if (expanded.length === 0) {
        throw new Error(
            `Shortcuts in '${filter.join(
                ":",
            )}' do not expand to any valid filter query`,
        );
    }
    return expanded;
}

function check(original: string[], preprocessed: string[][]): string[][] {
    if (preprocessed.length === 0) throw new Error("Empty filter query given");
    const errors = preprocessed.map(checkOne).filter((r) => r !== true);
    if (errors.length === 0) return preprocessed;
    else if (errors.length === 1) throw new Error(errors[0]);
    else {
        throw new Error(
            `Invalid filter query '${original.join(
                ":",
            )}'. There are ${errors.length} errors after expanding the contained shortcuts: ${errors.join(
                "; ",
            )}`,
        );
    }
}
function checkOne(filter: string[]): string | true {
    const [l1, l2, l3, ...n] = filter;
    if (l1 === undefined) return "Empty filter query given";
    if (!(l1 in UPDATE_KEYS)) {
        const permitted = Object.keys(UPDATE_KEYS);
        return `Invalid L1 filter '${l1}' given in '${filter.join(":")}'. \
Permitted values are: ${permitted.map((k) => `'${k}'`).join(", ")}.`;
    }
    if (l2 === undefined) return true;
    const l1Obj: any = UPDATE_KEYS[l1 as keyof S];
    if (!(l2 in l1Obj)) {
        const permitted = Object.keys(l1Obj);
        return `Invalid L2 filter '${l2}' given in '${filter.join(":")}'. \
Permitted values are: ${permitted.map((k) => `'${k}'`).join(", ")}.`;
    }
    if (l3 === undefined) return true;
    const l2Obj = l1Obj[l2];
    if (!(l3 in l2Obj)) {
        const permitted = Object.keys(l2Obj);
        return `Invalid L3 filter '${l3}' given in '${filter.join(":")}'. ${
            permitted.length === 0
                ? `No further filtering is possible after '${l1}:${l2}'.`
                : `Permitted values are: ${permitted
                      .map((k) => `'${k}'`)
                      .join(", ")}.`
        }`;
    }
    if (n.length === 0) return true;
    return `Cannot filter further than three levels, ':${n.join(
        ":",
    )}' is invalid!`;
}
interface LTree {
    [l1: string]: { [l2: string]: Set<string> };
}
function treeify(paths: string[][]): LTree {
    const tree: LTree = {};
    for (const [l1, l2, l3] of paths) {
        const subtree = (tree[l1] ??= {});
        if (l2 !== undefined) {
            const set = (subtree[l2] ??= new Set());
            if (l3 !== undefined) set.add(l3);
        }
    }
    return tree;
}

type Pred = (obj: any, ctx: Context) => boolean;
function or(left: Pred, right: Pred): Pred {
    return (obj, ctx) => left(obj, ctx) || right(obj, ctx);
}
function concat(get: Pred, test: Pred): Pred {
    return (obj, ctx) => {
        const nextObj = get(obj, ctx);
        return nextObj && test(nextObj, ctx);
    };
}
function arborist(tree: LTree): Pred {
    const l1Predicates = Object.entries(tree).map(([l1, subtree]) => {
        const l1Pred: Pred = (obj) => obj[l1];
        const l2Predicates = Object.entries(subtree).map(([l2, set]) => {
            const l2Pred: Pred = (obj) => obj[l2];
            const l3Predicates = Array.from(set).map((l3) => {
                const l3Pred: Pred =
                    l3 === "me" // special handling for `me` shortcut
                        ? (obj, ctx) => {
                              const me = ctx.me.id;
                              return testMaybeArray(obj, (u) => u.id === me);
                          }
                        : (obj) =>
                              testMaybeArray(
                                  obj,
                                  (e) => e[l3] || e.type === l3 || e === l3,
                              );
                return l3Pred;
            });
            return l3Predicates.length === 0
                ? l2Pred
                : concat(l2Pred, l3Predicates.reduce(or));
        });
        return l2Predicates.length === 0
            ? l1Pred
            : concat(l1Pred, l2Predicates.reduce(or));
    });
    if (l1Predicates.length === 0) {
        throw new Error("Cannot create filter function for empty query");
    }
    return l1Predicates.reduce(or);
}

function testMaybeArray<T>(t: MaybeArray<T>, pred: (t: T) => boolean): boolean {
    const p = (x: T) => x != null && pred(x);
    return Array.isArray(t) ? t.some(p) : p(t);
}

// === DEFINE VALID FILTER KEYS ===
type NestedObj = Record<string, Record<string, Record<string, never>>>; // for type validation only
// L3
const ENTITY_KEYS = {
    mention: {},
    hashtag: {},
    cashtag: {},
    bot_command: {},
    url: {},
    email: {},
    phone_number: {},
    bank_card_number: {},
    ton_address: {},
    bold: {},
    italic: {},
    underline: {},
    strikethrough: {},
    spoiler: {},
    blockquote: {},
    expandable_blockquote: {},
    code: {},
    pre: {},
    text_link: {},
    text_mention: {},
    custom_emoji: {},
    date_time: {},
} as const satisfies Record<MessageEntity["type"], NestedObj>;
const USER_KEYS = {
    me: {},
    is_bot: {},
    is_premium: {},
    added_to_attachment_menu: {},
} as const;
const FORWARD_ORIGIN_KEYS = {
    user: {},
    hidden_user: {},
    chat: {},
    channel: {},
} as const;
const STICKER_KEYS = {
    is_animated: {},
    is_video: {},
    premium_animation: {},
} as const;
const REACTION_KEYS = { emoji: {}, custom_emoji: {}, paid: {} } as const;
const GIFT_INFO_KEYS = {
    is_upgrade_separate: {},
    can_be_upgraded: {},
    is_private: {},
};
const BUSINESS_BOT_RIGHTS_KEYS = {
    can_reply: {},
    can_read_messages: {},
    can_delete_sent_messages: {},
    can_delete_all_messages: {},
    can_edit_name: {},
    can_edit_bio: {},
    can_edit_profile_photo: {},
    can_edit_username: {},
    can_change_gift_settings: {},
    can_view_gifts_and_stars: {},
    can_convert_gifts_to_stars: {},
    can_transfer_and_upgrade_gifts: {},
    can_transfer_stars: {},
    can_manage_stories: {},
} as const;

// L2
const COMMON_MESSAGE_KEYS = {
    guest_query_id: {},
    business_connection_id: {},
    forward_origin: FORWARD_ORIGIN_KEYS,
    is_topic_message: {},
    is_automatic_forward: {},
    has_protected_content: {},
    is_from_offline: {},

    paid_star_count: {},
    text: {},
    entities: ENTITY_KEYS,
    link_preview_options: {
        url: {},
        prefer_small_media: {},
        prefer_large_media: {},
        show_above_text: {},
    },
    effect_id: {},
    rich_message: {},
    animation: {},
    audio: {},
    document: {},
    live_photo: {},
    paid_media: {},
    photo: {},
    sticker: STICKER_KEYS,
    story: {},
    video: {},
    video_note: {},
    voice: {},
    widget: { id: {}, public_data: {}, chat_data: {} },
    caption: {},
    caption_entities: ENTITY_KEYS,
    has_media_spoiler: {},
    contact: {},
    dice: {},
    game: {},
    poll: {},
    venue: {},
    location: {},

    new_chat_title: {},
    new_chat_photo: {},
    delete_chat_photo: {},
    message_auto_delete_timer_changed: {},
    pinned_message: {},
    invoice: {},
    ton_wallet_transfer: {},
    gift: GIFT_INFO_KEYS,
    unique_gift: { transfer_star_count: {}, text: {}, is_private: {} },
    gift_upgrade_sent: GIFT_INFO_KEYS,
    proximity_alert_triggered: {},
    chat_background_set: {},
    giveaway_created: {},
    giveaway: { only_new_members: {}, has_public_winners: {} },
    giveaway_winners: { only_new_members: {}, was_refunded: {} },
    giveaway_completed: {},
    paid_message_price_changed: {},
    paid_messages_waived: {},
    video_chat_scheduled: {},
    video_chat_started: {},
    video_chat_ended: {},
    video_chat_participants_invited: {},
    web_app_data: {},
} as const;
const MESSAGE_KEYS = {
    ...COMMON_MESSAGE_KEYS,

    direct_messages_topic: {},
    sender_boost_count: {},
    suggested_post_info: {},
    checklist: { others_can_add_tasks: {}, others_can_mark_tasks_as_done: {} },

    new_chat_members: USER_KEYS,
    left_chat_member: USER_KEYS,
    chat_owner_left: { new_owner: {} },
    chat_owner_changed: {},
    group_chat_created: {},
    supergroup_chat_created: {},
    migrate_to_chat_id: {},
    migrate_from_chat_id: {},
    successful_payment: {},
    refunded_payment: {},
    users_shared: {},
    chat_shared: {},
    connected_website: {},
    write_access_allowed: {
        from_request: {},
        web_app_name: {},
        from_attachment_menu: {},
        inviter: {},
    },
    passport_data: {},
    boost_added: {},
    checklist_tasks_done: {},
    checklist_tasks_added: {},
    community_chat_added: {},
    community_chat_removed: {},
    community_chat_joined: {},
    forum_topic_created: { is_name_implicit: {} },
    forum_topic_edited: { name: {}, icon_custom_emoji_id: {} },
    forum_topic_closed: {},
    forum_topic_reopened: {},
    general_forum_topic_hidden: {},
    general_forum_topic_unhidden: {},
    managed_bot_created: {},
    poll_option_added: {},
    poll_option_deleted: {},
    suggested_post_approved: {},
    suggested_post_approval_failed: {},
    suggested_post_declined: {},
    suggested_post_paid: {},
    suggested_post_refunded: {},
} as const satisfies Partial<Record<keyof Message, NestedObj>>;
const CHANNEL_POST_KEYS = {
    ...COMMON_MESSAGE_KEYS,
    is_paid_post: {},
    channel_chat_created: {},
    direct_message_price_changed: {},
} as const satisfies Partial<Record<keyof Message, NestedObj>>;
const BUSINESS_CONNECTION_KEYS = {
    rights: BUSINESS_BOT_RIGHTS_KEYS,
    is_enabled: {},
} as const;
const MESSAGE_REACTION_KEYS = {
    user: USER_KEYS,
    actor_chat: {},
    old_reaction: REACTION_KEYS,
    new_reaction: REACTION_KEYS,
} as const;
const CALLBACK_QUERY_KEYS = { data: {}, game_short_name: {} } as const;
const WIDGET_QUERY_TYPE_KEYS = {
    data: {},
    sign_data: {},
    sent_transaction: {},
} as const satisfies Record<WidgetQueryType["type"], NestedObj>;
const WIDGET_QUERY_KEYS = {
    type: WIDGET_QUERY_TYPE_KEYS,
    widget_id: {},
} as const;
const SHARED_WIDGET_QUERY_KEYS = { type: WIDGET_QUERY_TYPE_KEYS } as const;
const CHAT_MEMBER_UPDATED_KEYS = {
    from: USER_KEYS,
    invite_link: {},
    via_join_request: {},
    via_chat_folder_invite_link: {},
} as const;
const CHAT_JOIN_REQUEST_KEYS = { invite_link: {}, query_id: {} } as const;
const INLINE_QUERY_KEYS = {
    chat_type: {
        sender: {},
        private: {},
        group: {},
        supergroup: {},
        channel: {},
    },
    location: {},
} as const;
const CHOSEN_INLINE_RESULT_KEYS = { location: {} } as const;
const POLL_KEYS = {
    type: { regular: {}, quiz: {} },
    open_period: {},
    close_date: {},
};
const POLL_ANSWER_KEYS = { voter_chat: {}, user: USER_KEYS } as const;
const SUBSCRIPTION_KEYS = {
    state: { canceled: {}, active: {}, failed: {} },
} as const;

// L1
const UPDATE_KEYS = {
    message: MESSAGE_KEYS,
    edited_message: MESSAGE_KEYS,
    channel_post: CHANNEL_POST_KEYS,
    edited_channel_post: CHANNEL_POST_KEYS,
    business_connection: BUSINESS_CONNECTION_KEYS,
    business_message: MESSAGE_KEYS,
    edited_business_message: MESSAGE_KEYS,
    deleted_business_messages: {},
    guest_message: MESSAGE_KEYS,
    stopped_message_generation: {},
    message_reaction: MESSAGE_REACTION_KEYS,
    message_reaction_count: {},
    inline_query: INLINE_QUERY_KEYS,
    chosen_inline_result: CHOSEN_INLINE_RESULT_KEYS,
    callback_query: CALLBACK_QUERY_KEYS,
    widget_query: WIDGET_QUERY_KEYS,
    shared_widget_query: SHARED_WIDGET_QUERY_KEYS,
    shipping_query: {},
    pre_checkout_query: {},
    purchased_paid_media: {},
    poll: POLL_KEYS,
    poll_answer: POLL_ANSWER_KEYS,
    my_chat_member: CHAT_MEMBER_UPDATED_KEYS,
    chat_member: CHAT_MEMBER_UPDATED_KEYS,
    chat_join_request: CHAT_JOIN_REQUEST_KEYS,
    chat_boost: {},
    removed_chat_boost: {},
    managed_bot: {},
    subscription: SUBSCRIPTION_KEYS,
} as const satisfies Record<Exclude<keyof Update, "update_id">, NestedObj>;

// === FILTER QUERY STRINGS ===
// Suggestion building base structure
type S = typeof UPDATE_KEYS;

// E.g. 'message' suggestions
type L1S = KeyOf<S>;
// E.g. 'message:entities' suggestions
type L2S<L1 extends L1S = L1S> = L1 extends unknown
    ? `${L1}:${KeyOf<S[L1]>}`
    : never;
// E.g. 'message:entities:url' suggestions
type L3S<L1 extends L1S = L1S> = L1 extends unknown ? L3S_<L1> : never;
type L3S_<
    L1 extends L1S,
    L2 extends KeyOf<S[L1]> = KeyOf<S[L1]>,
> = L2 extends unknown ? `${L1}:${L2}:${KeyOf<S[L1][L2]>}` : never;
// Suggestions for all three combined
type L123 = L1S | L2S | L3S;
// E.g. 'message::url' generation
type InjectShortcuts<Q extends L123 = L123> =
    Q extends `${infer L1}:${infer L2}:${infer L3}`
        ? `${CollapseL1<L1, L1Shortcuts>}:${CollapseL2<L2, L2Shortcuts>}:${L3}`
        : Q extends `${infer L1}:${infer L2}`
          ? `${CollapseL1<L1, L1Shortcuts>}:${CollapseL2<L2>}`
          : CollapseL1<Q>;
// Add L1 shortcuts
type CollapseL1<
    Q extends string,
    L extends L1Shortcuts = Exclude<L1Shortcuts, "">,
> =
    | Q
    | (L extends string
          ? Q extends (typeof L1_SHORTCUTS)[L][number]
              ? L
              : never
          : never);
// Add L2 shortcuts
type CollapseL2<
    Q extends string,
    L extends L2Shortcuts = Exclude<L2Shortcuts, "">,
> =
    | Q
    | (L extends string
          ? Q extends (typeof L2_SHORTCUTS)[L][number]
              ? L
              : never
          : never);
// All queries
type ComputeFilterQueryList = InjectShortcuts;

/**
 * Represents a filter query that can be passed to `bot.on`. There are three
 * different kinds of filter queries: Level 1, Level 2, and Level 3. Check out
 * the [website](https://grammy.dev/guide/filter-queries) to read about how
 * filter queries work in grammY, and how to use them.
 *
 * Here are three brief examples:
 * ```ts
 * // Listen for messages of any type (Level 1)
 * bot.on('message', ctx => { ... })
 * // Listen for audio messages only (Level 2)
 * bot.on('message:audio', ctx => { ... })
 * // Listen for text messages that have a URL entity (Level 3)
 * bot.on('message:entities:url', ctx => { ... })
 * ```
 */
export type FilterQuery = ComputeFilterQueryList;

// === QUERY TYPE INFERENCE ENTRYPOINT ===
// Note: L3 filters are not represented in types

/**
 * Computes the _piercer_ of a query: an object that, when intersected with an
 * update, marks all properties as required that the query guarantees to exist.
 * It expects that shortcuts are expanded already.
 *
 * ```ts
 * type P = RunQuery<"message" | "channel_post">
 * //     = L1Discriminator<"message" | "channel_post", "message" | "channel_post">
 * //     = | { message: L2Discriminator<"message", never>; channel_post?: undefined }
 * //       | { channel_post: L2Discriminator<"channel_post", never>; message?: undefined }
 * //     = | { message: { from: Present }; channel_post?: undefined }
 * //       | { channel_post: { sender_chat: Present }; message?: undefined }
 * ```
 *
 * The types below explain each of these steps.
 */
type RunQuery<Q extends string> = L1Discriminator<Q, L1Parts<Q>>;

/**
 * Finds out which update keys a query is about.
 *
 * ```ts
 * type P = L1Parts<"message:entities" | "message:photo">
 * //     = "message"
 * ```
 */
type L1Parts<Q extends string> = Q extends `${infer L1}:${string}` ? L1 : Q;

/**
 * Creates one variant per update key because an update only ever contains one
 * of them. The other queried keys are marked as absent. This allows narrowing
 * via `ctx.message ?? ctx.channelPost`.
 *
 * ```ts
 * type P = L1Discriminator<"message" | "channel_post", "message" | "channel_post">
 * //     = | { message: L2Discriminator<"message", never>; channel_post?: undefined }
 * //       | { channel_post: L2Discriminator<"channel_post", never>; message?: undefined }
 * //     = | { message: { from: Present }; channel_post?: undefined }
 * //       | { channel_post: { sender_chat: Present }; message?: undefined }
 * ```
 *
 * Update keys outside of the query are not mentioned to keep type checks fast.
 */
type L1Discriminator<
    Q extends string,
    L1 extends string,
    All extends string = L1,
> = L1 extends unknown
    ? Record<L1, L2Discriminator<L1, L2Parts<Q, L1>>> & Absent<Exclude<All, L1>>
    : never;

/**
 * Finds out which keys a query checks inside the update key `L1`. This is
 * `never` if `L1` itself is queried, because then none of them are guaranteed.
 *
 * ```ts
 * type P = L2Parts<"message:entities:url" | "message:photo", "message">
 * //     = "entities" | "photo"
 * type N = L2Parts<"message" | "message:photo", "message">
 * //     = never
 * ```
 */
type L2Parts<Q extends string, L1 extends string> = L1 extends Q
    ? never
    : Q extends `${L1}:${infer L2}:${string}`
      ? L2
      : Q extends `${L1}:${infer L2}`
        ? L2
        : never;

/**
 * Describes the object behind the update key `L1`. In contrast to update keys,
 * several of the keys in `L2` can be present at the same time.
 *
 * ```ts
 * type P = L2Discriminator<"message", never>
 * //     = { from: Present }
 * ```
 *
 * If there are keys in `L2`, they are added to the implied ones.
 *
 * ```ts
 * type P = L2Discriminator<"message", "entities" | "photo">
 * //     = { from: Present } & L2Variants<"entities" | "photo", MessageEquivalents>
 * //     = { from: Present } & MatchState<
 * //         "entities" | "photo",
 * //         ImpliedStates<"entities" | "photo", MessageEquivalents>,
 * //         "photo"
 * //       >
 * //     = { from: Present } & MatchState<
 * //         "entities" | "photo",
 * //         ImpliedState<"entities" | "photo", "entities", "text">,
 * //         "photo"
 * //       >
 * //     = { from: Present } & MatchState<
 * //         "entities" | "photo",
 * //         | { text?: undefined; entities?: undefined }
 * //         | { text: Present; entities?: undefined }
 * //         | { text: Present; entities: Present },
 * //         "photo"
 * //       >
 * //     = | { from: Present; text?: undefined; entities?: undefined; photo: Present }
 * //       | { from: Present; text: Present; entities?: undefined; photo: Present }
 * //       | { from: Present; text: Present; entities: Present; photo: Present }
 * //       | { from: Present; text: Present; entities: Present; photo?: undefined }
 * ```
 */
type L2Discriminator<L1 extends string, L2 extends string> =
    // L2 fields implied by L1
    Record<
        L1 extends KeyOf<L1Equivalents> ? L1Equivalents[L1] : never,
        Present
    > &
        // L2 fields queried, or implied by queried L2 fields
        ([L2] extends [never]
            ? unknown
            : L2Variants<
                  L2,
                  L1 extends KeyOf<L2Equivalents> ? L2Equivalents[L1] : []
              >);

// === L2 VARIANTS ===
// Two properties of TypeScript dictate how the variants have to look:
// - Checking a key only narrows a union if a variant declares it as `undefined`.
// - `ctx.message ?? ctx.channelPost` drops variants that are covered by others.
// So every key must be absent in a variant that no other variant covers.

/**
 * Creates variants which contain at least one of the queried keys `Q`, and which
 * respect that some keys imply others according to the rules `R`. Keys that are
 * affected by rules need all their states listed. This would be too expensive
 * for all other keys, so they are only added where a match is still missing.
 *
 * ```ts
 * type P = L2Variants<"entities" | "photo", MessageEquivalents>
 * //     = MatchState<
 * //         "entities" | "photo",
 * //         ImpliedStates<"entities" | "photo", MessageEquivalents>,
 * //         "photo"
 * //       >
 * //     = MatchState<
 * //         "entities" | "photo",
 * //         ImpliedState<"entities" | "photo", "entities", "text">,
 * //         "photo"
 * //       >
 * //     = MatchState<
 * //         "entities" | "photo",
 * //         | { text?: undefined; entities?: undefined }
 * //         | { text: Present; entities?: undefined }
 * //         | { text: Present; entities: Present },
 * //         "photo"
 * //       >
 * //     = | { text?: undefined; entities?: undefined; photo: Present }
 * //       | { text: Present; entities?: undefined; photo: Present }
 * //       | { text: Present; entities: Present; photo: Present }
 * //       | { text: Present; entities: Present; photo?: undefined }
 * ```
 */
type L2Variants<Q extends string, R extends Rule[]> = MatchState<
    Q,
    ImpliedStates<Q, R>,
    Exclude<Q, ConnectedKeys<Q, R[number]>>
>;

/**
 * Finds the keys whose states are determined by rules, so that only the other
 * keys have to be added to them.
 *
 * ```ts
 * type P = ConnectedKeys<"entities" | "photo", MessageEquivalents[number]>
 * //     = "entities" | "text"
 * ```
 */
type ConnectedKeys<Q extends string, R extends Rule> = R extends unknown
    ? R[0] extends Q
        ? R[number]
        : never
    : never;

/**
 * Goes through the rules `R` and combines the ones that start at a queried key,
 * so that every resulting state respects all of them at once.
 *
 * ```ts
 * type P = ImpliedStates<"entities" | "photo", MessageEquivalents>
 * //     = ImpliedState<"entities" | "photo", "entities", "text">
 * //     = | { text?: undefined; entities?: undefined }
 * //       | { text: Present; entities?: undefined }
 * //       | { text: Present; entities: Present }
 * ```
 */
type ImpliedStates<Q extends string, R extends Rule[]> = R extends [
    [infer S extends string, infer T extends string],
    ...infer Rest extends Rule[],
]
    ? (S extends Q ? ImpliedState<Q, S, T> : unknown) & ImpliedStates<Q, Rest>
    : unknown;

/**
 * Lists the states which are possible if `S` implies `T`.
 *
 * ```ts
 * type P = ImpliedState<"entities" | "photo", "entities", "text">
 * //     = | Absent<"entities" | "text">
 * //       | (Record<"text", Present> & Either<"entities">)
 * //     = | { text?: undefined; entities?: undefined }
 * //       | { text: Present; entities?: undefined }
 * //       | { text: Present; entities: Present }
 * ```
 *
 * If `T` is queried, its presence is a match regardless of `S`. Leaving `S` open
 * in this case prevents that broad queries exceed the maximum union size.
 */
type ImpliedState<Q extends string, S extends string, T extends string> =
    | Absent<S | T>
    | (Record<T, Present> & (T extends Q ? unknown : Either<S>));

/**
 * Turns states into matches of the query `Q`. States without a queried key must
 * contain one of the remaining keys `K`.
 *
 * ```ts
 * type P = MatchState<
 *     "entities" | "photo",
 *     ImpliedState<"entities" | "photo", "entities", "text">,
 *     "photo"
 * >
 * //     = MatchState<
 * //         "entities" | "photo",
 * //         | { text?: undefined; entities?: undefined }
 * //         | { text: Present; entities?: undefined }
 * //         | { text: Present; entities: Present },
 * //         "photo"
 * //       >
 * //     = | ({ text?: undefined; entities?: undefined } & AtLeastOne<"photo">)
 * //       | ({ text: Present; entities?: undefined } & AtLeastOne<"photo">)
 * //       | ({ text: Present; entities: Present } & Either<"photo">)
 * //     = | { text?: undefined; entities?: undefined; photo: Present }
 * //       | { text: Present; entities?: undefined; photo: Present }
 * //       | { text: Present; entities: Present; photo: Present }
 * //       | { text: Present; entities: Present; photo?: undefined }
 * ```
 *
 * The state with `entities` is a match already. It is still split up by `photo`
 * because no other variant would declare this key as absent. If `K` has several
 * keys, `AtLeastOne` takes care of that.
 */
type MatchState<
    Q extends string,
    State,
    K extends string,
    F extends string = PickKey<K>,
> =
    State extends AnyPresent<Q>
        ? State & ([Exclude<K, F>] extends [never] ? Either<F> : unknown)
        : State & AtLeastOne<K, F>;

/**
 * Requires one of the keys `K` without listing all their combinations. Only two
 * arbitrary keys `F` and `G` are combined. This suffices to declare every key as
 * absent in some variant.
 *
 * ```ts
 * type P = AtLeastOne<"photo" | "sticker" | "video" | "voice", "photo", "sticker">
 * //     = | (
 * //           & AnyPresent<"photo" | "sticker">
 * //           & Either<"photo">
 * //           & Either<"sticker">
 * //           & Absent<"video" | "voice">
 * //         )
 * //       | AnyPresent<"video" | "voice">
 * //     = | { photo: Present; sticker?: undefined; video?: undefined; voice?: undefined }
 * //       | { photo?: undefined; sticker: Present; video?: undefined; voice?: undefined }
 * //       | { photo: Present; sticker: Present; video?: undefined; voice?: undefined }
 * //       | { video: Present }
 * //       | { voice: Present }
 * ```
 */
type AtLeastOne<
    K extends string,
    F extends string = PickKey<K>,
    G extends string = PickKey<Exclude<K, F>>,
    R extends string = Exclude<K, F | G>,
> = (AnyPresent<F | G> & Either<F> & Either<G> & Absent<R>) | AnyPresent<R>;

// === FIELD IMPLICATION RULES ===

/** States that the first key never occurs without the second key. */
type Rule = [source: string, target: string];

/** Fields that always exist for an update key, no matter what else is queried. */
type L1Equivalents = {
    message: "from";
    edited_message: "from" | "edit_date";
    channel_post: "sender_chat";
    edited_channel_post: "sender_chat" | "edit_date";
    business_message: "from";
    edited_business_message: "from" | "edit_date";
};

/** Assigns implication rules to the update keys that they apply to. */
type L2Equivalents = {
    message: MessageEquivalents;
    edited_message: MessageEquivalents;
    channel_post: MessageEquivalents;
    edited_channel_post: MessageEquivalents;
    business_message: MessageEquivalents;
    edited_business_message: MessageEquivalents;
    guest_message: MessageEquivalents;
};

/**
 * Message fields that never occur without another field. Rules cannot be chained,
 * i.e. an implied field must not imply yet another field.
 */
type MessageEquivalents = [
    ["live_photo", "photo"],
    ["animation", "document"],
    ["entities", "text"],
    ["caption_entities", "caption"],
    ["is_topic_message", "message_thread_id"],
];

// === CONTEXT NARROWING ===

/**
 * This type infers which properties will be present on the given context object
 * provided it matches the given filter query. If the filter query is a union
 * type, the produced context object will be a union of possible combinations,
 * hence allowing you to narrow down manually which of the properties are
 * present.
 *
 * In some sense, this type computes `matchFilter` on the type level.
 */
export type FilterQueryContext<
    C extends Context,
    Q extends FilterQuery,
> = PerformQuery<C, RunQuery<ExpandShortcuts<Q>>>;
/** Same as `FilterQueryContext`, but without adding custom context properties. */
export type FilterQueryContextCore<Q extends FilterQuery> = PerformQueryCore<
    RunQuery<ExpandShortcuts<Q>>
>;

/**
 * Applies each variant of the piercer `U` separately. This keeps the context a
 * union that can be narrowed down further.
 */
type PerformQuery<C extends Context, U extends object> = U extends unknown
    ? FilteredContext<C, Update & U>
    : never;
type PerformQueryCore<U extends object> = U extends unknown
    ? FilteredContextCore<Update & U>
    : never;

/** Installs a narrowed update on a custom context type. */
type FilteredContext<C extends Context, U extends Update> = C &
    FilteredContextCore<U>;

// generate a structure with all aliases for a narrowed update
type FilteredContextCore<U extends Update> = Record<"update", U> & Shortcuts<U>;

// helper type to infer shortcuts on context object based on present properties,
// must be in sync with shortcut impl!
interface Shortcuts<U extends Update> {
    message: [U["message"]] extends [object] ? U["message"] : undefined;
    editedMessage: [U["edited_message"]] extends [object]
        ? U["edited_message"]
        : undefined;
    channelPost: [U["channel_post"]] extends [object]
        ? U["channel_post"]
        : undefined;
    editedChannelPost: [U["edited_channel_post"]] extends [object]
        ? U["edited_channel_post"]
        : undefined;
    businessConnection: [U["business_connection"]] extends [object]
        ? U["business_connection"]
        : undefined;
    businessMessage: [U["business_message"]] extends [object]
        ? U["business_message"]
        : undefined;
    editedBusinessMessage: [U["edited_business_message"]] extends [object]
        ? U["edited_business_message"]
        : undefined;
    deletedBusinessMessages: [U["deleted_business_messages"]] extends [object]
        ? U["deleted_business_messages"]
        : undefined;
    guestMessage: [U["guest_message"]] extends [object]
        ? U["guest_message"]
        : undefined;
    stoppedMessageGeneration: [U["stopped_message_generation"]] extends [object]
        ? U["stopped_message_generation"]
        : undefined;
    messageReaction: [U["message_reaction"]] extends [object]
        ? U["message_reaction"]
        : undefined;
    messageReactionCount: [U["message_reaction_count"]] extends [object]
        ? U["message_reaction_count"]
        : undefined;
    inlineQuery: [U["inline_query"]] extends [object]
        ? U["inline_query"]
        : undefined;
    chosenInlineResult: [U["chosen_inline_result"]] extends [object]
        ? U["chosen_inline_result"]
        : undefined;
    callbackQuery: [U["callback_query"]] extends [object]
        ? U["callback_query"]
        : undefined;
    widgetQuery: [U["widget_query"]] extends [object]
        ? U["widget_query"]
        : undefined;
    sharedWidgetQuery: [U["shared_widget_query"]] extends [object]
        ? U["shared_widget_query"]
        : undefined;
    shippingQuery: [U["shipping_query"]] extends [object]
        ? U["shipping_query"]
        : undefined;
    preCheckoutQuery: [U["pre_checkout_query"]] extends [object]
        ? U["pre_checkout_query"]
        : undefined;
    poll: [U["poll"]] extends [object] ? U["poll"] : undefined;
    pollAnswer: [U["poll_answer"]] extends [object]
        ? U["poll_answer"]
        : undefined;
    myChatMember: [U["my_chat_member"]] extends [object]
        ? U["my_chat_member"]
        : undefined;
    chatMember: [U["chat_member"]] extends [object]
        ? U["chat_member"]
        : undefined;
    managedBot: [U["managed_bot"]] extends [object]
        ? U["managed_bot"]
        : undefined;
    chatJoinRequest: [U["chat_join_request"]] extends [object]
        ? U["chat_join_request"]
        : undefined;
    chatBoost: [U["chat_boost"]] extends [object] ? U["chat_boost"] : undefined;
    removedChatBoost: [U["removed_chat_boost"]] extends [object]
        ? U["removed_chat_boost"]
        : undefined;
    purchasedPaidMedia: [U["purchased_paid_media"]] extends [object]
        ? U["purchased_paid_media"]
        : undefined;
    subscription: [U["subscription"]] extends [object]
        ? U["subscription"]
        : undefined;

    msg: [U["message"]] extends [object]
        ? U["message"]
        : [U["edited_message"]] extends [object]
          ? U["edited_message"]
          : [U["channel_post"]] extends [object]
            ? U["channel_post"]
            : [U["edited_channel_post"]] extends [object]
              ? U["edited_channel_post"]
              : [U["business_message"]] extends [object]
                ? U["business_message"]
                : [U["edited_business_message"]] extends [object]
                  ? U["edited_business_message"]
                  : [U["guest_message"]] extends [object]
                    ? U["guest_message"]
                    : [U["callback_query"]] extends [object]
                      ? U["callback_query"]["message"]
                      : undefined;
    txt: [Shortcuts<U>["msg"]] extends [{ text: string } | { caption: string }]
        ? string
        : [Shortcuts<U>["msg"]] extends [undefined]
          ? undefined
          : string | undefined;
    msgId: [U["callback_query"]] extends [object]
        ? number | undefined
        : [Shortcuts<U>["msg"]] extends [object]
          ? number
          : [U["widget_query"]] extends [object]
            ? number | undefined
            : [U["message_reaction"]] extends [object]
              ? number
              : [U["message_reaction_count"]] extends [object]
                ? number
                : undefined;
    // inlineMessageId: disregarded here because always optional on all types
    chat: [U["callback_query"]] extends [object]
        ? NonNullable<U["callback_query"]["message"]>["chat"] | undefined
        : [Shortcuts<U>["msg"]] extends [object]
          ? Shortcuts<U>["msg"]["chat"]
          : [U["widget_query"]] extends [object]
            ? U["widget_query"]["chat"]
            : [U["deleted_business_messages"]] extends [object]
              ? U["deleted_business_messages"]["chat"]
              : [U["stopped_message_generation"]] extends [object]
                ? U["stopped_message_generation"]["chat"]
                : [U["message_reaction"]] extends [object]
                  ? U["message_reaction"]["chat"]
                  : [U["message_reaction_count"]] extends [object]
                    ? U["message_reaction_count"]["chat"]
                    : [U["my_chat_member"]] extends [object]
                      ? U["my_chat_member"]["chat"]
                      : [U["chat_member"]] extends [object]
                        ? U["chat_member"]["chat"]
                        : [U["chat_join_request"]] extends [object]
                          ? U["chat_join_request"]["chat"]
                          : [U["chat_boost"]] extends [object]
                            ? U["chat_boost"]["chat"]
                            : [U["removed_chat_boost"]] extends [object]
                              ? U["removed_chat_boost"]["chat"]
                              : undefined;
    chatId: [U["chat_join_request"]] extends [object]
        ? number
        : [U["callback_query"]] extends [object]
          ? number | undefined
          : [U["widget_query"]] extends [object]
            ? number | undefined
            : [Shortcuts<U>["chat"]] extends [object]
              ? number
              : [U["business_connection"]] extends [object]
                ? number
                : undefined;
    from: [U["business_connection"]] extends [object]
        ? U["business_connection"]["user"]
        : [U["message_reaction"]] extends [object]
          ? U["message_reaction"]["user"]
          : [U["managed_bot"]] extends [object]
            ? U["managed_bot"]["user"]
            : [U["chat_boost"]] extends [object]
              ? U["chat_boost"]["boost"]["source"]["user"]
              : [U["removed_chat_boost"]] extends [object]
                ? U["removed_chat_boost"]["source"]["user"]
                : [U["subscription"]] extends [object]
                  ? U["subscription"]["user"]
                  : [U["poll_answer"]] extends [object]
                    ? U["poll_answer"]["user"]
                    : [U["callback_query"]] extends [object]
                      ? U["callback_query"]["from"]
                      : [U["widget_query"]] extends [object]
                        ? U["widget_query"]["from"]
                        : [U["shared_widget_query"]] extends [object]
                          ? U["shared_widget_query"]["from"]
                          : [Shortcuts<U>["msg"]] extends [object]
                            ? Shortcuts<U>["msg"]["from"]
                            : [U["inline_query"]] extends [object]
                              ? U["inline_query"]["from"]
                              : [U["chosen_inline_result"]] extends [object]
                                ? U["chosen_inline_result"]["from"]
                                : [U["shipping_query"]] extends [object]
                                  ? U["shipping_query"]["from"]
                                  : [U["pre_checkout_query"]] extends [object]
                                    ? U["pre_checkout_query"]["from"]
                                    : [U["my_chat_member"]] extends [object]
                                      ? U["my_chat_member"]["from"]
                                      : [U["chat_member"]] extends [object]
                                        ? U["chat_member"]["from"]
                                        : [U["chat_join_request"]] extends [
                                                object,
                                            ]
                                          ? U["chat_join_request"]["from"]
                                          : [
                                                  U["purchased_paid_media"],
                                              ] extends [object]
                                            ? U["purchased_paid_media"]["from"]
                                            : undefined;
    fromId: [Shortcuts<U>["from"]] extends [object]
        ? number
        : [Shortcuts<U>["from"]] extends [undefined]
          ? undefined
          : number | undefined;
    managedBotId: [U["managed_bot"]] extends [object]
        ? number
        : [Shortcuts<U>["msg"]] extends [{ managed_bot_created: object }]
          ? number
          : [Shortcuts<U>["msg"]] extends [undefined]
            ? undefined
            : number | undefined;
    businessConnectionId: [U["callback_query"]] extends [object]
        ? string | undefined
        : [Shortcuts<U>["msg"]] extends [{ business_connection_id: string }]
          ? string
          : [Shortcuts<U>["msg"]] extends [object]
            ? string | undefined
            : [U["business_connection"]] extends [object]
              ? string
              : [U["deleted_business_messages"]] extends [object]
                ? string
                : undefined;
}

// === QUERY SHORTCUTS ===
const L1_SHORTCUTS = {
    "": ["message", "channel_post"],
    msg: ["message", "channel_post"],
    edit: ["edited_message", "edited_channel_post"],
} as const;
const L2_SHORTCUTS = {
    "": ["entities", "caption_entities"],
    media: ["photo", "live_photo", "video"],
    file: [
        "photo",
        "live_photo",
        "animation",
        "audio",
        "document",
        "video",
        "video_note",
        "voice",
        "sticker",
    ],
} as const;
type L1Shortcuts = KeyOf<typeof L1_SHORTCUTS>;
type L2Shortcuts = KeyOf<typeof L2_SHORTCUTS>;

type ExpandShortcuts<Q extends string> =
    Q extends `${infer L1}:${infer L2}:${infer L3}`
        ? `${ExpandL1<L1>}:${ExpandL2<L2>}:${L3}`
        : Q extends `${infer L1}:${infer L2}`
          ? `${ExpandL1<L1>}:${ExpandL2<L2>}`
          : ExpandL1<Q>;
type ExpandL1<S extends string> = S extends L1Shortcuts
    ? (typeof L1_SHORTCUTS)[S][number]
    : S;
type ExpandL2<S extends string> = S extends L2Shortcuts
    ? (typeof L2_SHORTCUTS)[S][number]
    : S;

// === GENERIC TYPE HELPERS ===

/** Emulates `keyofStringsOnly`. */
type KeyOf<T> = string & keyof T;

/** Marks keys as absent to let TypeScript discriminate variants by them. */
type Absent<K extends string> = Partial<Record<K, undefined>>;

/** Requires one of the keys `K` and leaves the others open. */
type AnyPresent<K extends string> = { [P in K]: Record<P, Present> }[K];

/** Splits a variant in two so that checking for the key `K` can narrow it. */
type Either<K extends string> = [K] extends [never]
    ? unknown
    : Record<K, Present> | Absent<K>;

/**
 * Picks an arbitrary key to split up a union that has no defined order. To do
 * so, it turns `K` into a function with one overload per key. TypeScript infers
 * from only one of them.
 *
 * Results must not depend on which key is picked.
 */
type PickKey<K extends string> = (
    K extends unknown ? (x: () => K) => void : never
) extends (x: infer I) => void
    ? I extends () => infer P
        ? P & K
        : never
    : never;
