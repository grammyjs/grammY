import { basename } from "node:path";
// === HELPER TYPES ===
/**
 * Object with no keys
 */
export type Empty = Record<string, never>;
/**
 * Anything except null or undefined
 */
export type Present = NonNullable<unknown>;
/**
 * A value or a promise of a value
 */
export type MaybePromise<T> = T | Promise<T>;
/**
 * A value or an array of such values
 */
export type MaybeArray<T> = T | T[];
/**
 * A two-letter ISO 639-1 language code.
 *
 * @see {@link https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes}
 * @see {@link https://www.loc.gov/standards/iso639-2/php/code_list.php}
 */
export type LanguageCode =
    | ""
    | typeof LanguageCodes[keyof typeof LanguageCodes];

// === HELPER RUNTIME CODE ===
/** More readable aliases for {@link LanguageCode} values */
export const LanguageCodes = {
    /** ISO 639-1 language code for Abkhazian */
    Abkhazian: "ab",
    /** ISO 639-1 language code for Afar */
    Afar: "aa",
    /** ISO 639-1 language code for Afrikaans */
    Afrikaans: "af",
    /** ISO 639-1 language code for Akan */
    Akan: "ak",
    /** ISO 639-1 language code for Albanian */
    Albanian: "sq",
    /** ISO 639-1 language code for Amharic */
    Amharic: "am",
    /** ISO 639-1 language code for Arabic */
    Arabic: "ar",
    /** ISO 639-1 language code for Aragonese */
    Aragonese: "an",
    /** ISO 639-1 language code for Armenian */
    Armenian: "hy",
    /** ISO 639-1 language code for Assamese */
    Assamese: "as",
    /** ISO 639-1 language code for Avaric */
    Avaric: "av",
    /** ISO 639-1 language code for Avestan */
    Avestan: "ae",
    /** ISO 639-1 language code for Aymara */
    Aymara: "ay",
    /** ISO 639-1 language code for Azerbaijani */
    Azerbaijani: "az",
    /** ISO 639-1 language code for Bambara */
    Bambara: "bm",
    /** ISO 639-1 language code for Bashkir */
    Bashkir: "ba",
    /** ISO 639-1 language code for Basque */
    Basque: "eu",
    /** ISO 639-1 language code for Belarusian */
    Belarusian: "be",
    /** ISO 639-1 language code for Bengali */
    Bengali: "bn",
    /** ISO 639-1 language code for Bislama */
    Bislama: "bi",
    /** ISO 639-1 language code for Bosnian */
    Bosnian: "bs",
    /** ISO 639-1 language code for Breton */
    Breton: "br",
    /** ISO 639-1 language code for Bulgarian */
    Bulgarian: "bg",
    /** ISO 639-1 language code for Burmese */
    Burmese: "my",
    /** ISO 639-1 language code for Catalan */
    Catalan: "ca",
    /** ISO 639-1 language code for Chamorro */
    Chamorro: "ch",
    /** ISO 639-1 language code for Chechen */
    Chechen: "ce",
    /** ISO 639-1 language code for Chichewa */
    Chichewa: "ny",
    /** ISO 639-1 language code for Chinese */
    Chinese: "zh",
    /** ISO 639-1 language code for Church Slavonic */
    ChurchSlavonic: "cu",
    /** ISO 639-1 language code for Chuvash */
    Chuvash: "cv",
    /** ISO 639-1 language code for Cornish */
    Cornish: "kw",
    /** ISO 639-1 language code for Corsican */
    Corsican: "co",
    /** ISO 639-1 language code for Cree */
    Cree: "cr",
    /** ISO 639-1 language code for Croatian */
    Croatian: "hr",
    /** ISO 639-1 language code for Czech */
    Czech: "cs",
    /** ISO 639-1 language code for Danish */
    Danish: "da",
    /** ISO 639-1 language code for Divehi */
    Divehi: "dv",
    /** ISO 639-1 language code for Dutch */
    Dutch: "nl",
    /** ISO 639-1 language code for Dzongkha */
    Dzongkha: "dz",
    /** ISO 639-1 language code for English */
    English: "en",
    /** ISO 639-1 language code for Esperanto */
    Esperanto: "eo",
    /** ISO 639-1 language code for Estonian */
    Estonian: "et",
    /** ISO 639-1 language code for Ewe */
    Ewe: "ee",
    /** ISO 639-1 language code for Faroese */
    Faroese: "fo",
    /** ISO 639-1 language code for Fijian */
    Fijian: "fj",
    /** ISO 639-1 language code for Finnish */
    Finnish: "fi",
    /** ISO 639-1 language code for French */
    French: "fr",
    /** ISO 639-1 language code for Western Frisian */
    WesternFrisian: "fy",
    /** ISO 639-1 language code for Fulah */
    Fulah: "ff",
    /** ISO 639-1 language code for Gaelic */
    Gaelic: "gd",
    /** ISO 639-1 language code for Galician */
    Galician: "gl",
    /** ISO 639-1 language code for Ganda */
    Ganda: "lg",
    /** ISO 639-1 language code for Georgian */
    Georgian: "ka",
    /** ISO 639-1 language code for German */
    German: "de",
    /** ISO 639-1 language code for Greek */
    Greek: "el",
    /** ISO 639-1 language code for Kalaallisut */
    Kalaallisut: "kl",
    /** ISO 639-1 language code for Guarani */
    Guarani: "gn",
    /** ISO 639-1 language code for Gujarati */
    Gujarati: "gu",
    /** ISO 639-1 language code for Haitian */
    Haitian: "ht",
    /** ISO 639-1 language code for Hausa */
    Hausa: "ha",
    /** ISO 639-1 language code for Hebrew */
    Hebrew: "he",
    /** ISO 639-1 language code for Herero */
    Herero: "hz",
    /** ISO 639-1 language code for Hindi */
    Hindi: "hi",
    /** ISO 639-1 language code for Hiri Motu */
    HiriMotu: "ho",
    /** ISO 639-1 language code for Hungarian */
    Hungarian: "hu",
    /** ISO 639-1 language code for Icelandic */
    Icelandic: "is",
    /** ISO 639-1 language code for Ido */
    Ido: "io",
    /** ISO 639-1 language code for Igbo */
    Igbo: "ig",
    /** ISO 639-1 language code for Indonesian */
    Indonesian: "id",
    /** ISO 639-1 language code for Interlingua */
    Interlingua: "ia",
    /** ISO 639-1 language code for Interlingue */
    Interlingue: "ie",
    /** ISO 639-1 language code for Inuktitut */
    Inuktitut: "iu",
    /** ISO 639-1 language code for Inupiaq */
    Inupiaq: "ik",
    /** ISO 639-1 language code for Irish */
    Irish: "ga",
    /** ISO 639-1 language code for Italian */
    Italian: "it",
    /** ISO 639-1 language code for Japanese */
    Japanese: "ja",
    /** ISO 639-1 language code for Javanese */
    Javanese: "jv",
    /** ISO 639-1 language code for Kannada */
    Kannada: "kn",
    /** ISO 639-1 language code for Kanuri */
    Kanuri: "kr",
    /** ISO 639-1 language code for Kashmiri */
    Kashmiri: "ks",
    /** ISO 639-1 language code for Kazakh */
    Kazakh: "kk",
    /** ISO 639-1 language code for Central Khmer */
    CentralKhmer: "km",
    /** ISO 639-1 language code for Kikuyu */
    Kikuyu: "ki",
    /** ISO 639-1 language code for Kinyarwanda */
    Kinyarwanda: "rw",
    /** ISO 639-1 language code for Kirghiz */
    Kirghiz: "ky",
    /** ISO 639-1 language code for Komi */
    Komi: "kv",
    /** ISO 639-1 language code for Kongo */
    Kongo: "kg",
    /** ISO 639-1 language code for Korean */
    Korean: "ko",
    /** ISO 639-1 language code for Kuanyama */
    Kuanyama: "kj",
    /** ISO 639-1 language code for Kurdish */
    Kurdish: "ku",
    /** ISO 639-1 language code for Lao */
    Lao: "lo",
    /** ISO 639-1 language code for Latin */
    Latin: "la",
    /** ISO 639-1 language code for Latvian */
    Latvian: "lv",
    /** ISO 639-1 language code for Limburgan */
    Limburgan: "li",
    /** ISO 639-1 language code for Lingala */
    Lingala: "ln",
    /** ISO 639-1 language code for Lithuanian */
    Lithuanian: "lt",
    /** ISO 639-1 language code for Luba-Katanga */
    LubaKatanga: "lu",
    /** ISO 639-1 language code for Luxembourgish */
    Luxembourgish: "lb",
    /** ISO 639-1 language code for Macedonian */
    Macedonian: "mk",
    /** ISO 639-1 language code for Malagasy */
    Malagasy: "mg",
    /** ISO 639-1 language code for Malay */
    Malay: "ms",
    /** ISO 639-1 language code for Malayalam */
    Malayalam: "ml",
    /** ISO 639-1 language code for Maltese */
    Maltese: "mt",
    /** ISO 639-1 language code for Manx */
    Manx: "gv",
    /** ISO 639-1 language code for Maori */
    Maori: "mi",
    /** ISO 639-1 language code for Marathi */
    Marathi: "mr",
    /** ISO 639-1 language code for Marshallese */
    Marshallese: "mh",
    /** ISO 639-1 language code for Mongolian */
    Mongolian: "mn",
    /** ISO 639-1 language code for Nauru */
    Nauru: "na",
    /** ISO 639-1 language code for Navajo */
    Navajo: "nv",
    /** ISO 639-1 language code for North Ndebele */
    NorthNdebele: "nd",
    /** ISO 639-1 language code for South Ndebele */
    SouthNdebele: "nr",
    /** ISO 639-1 language code for Ndonga */
    Ndonga: "ng",
    /** ISO 639-1 language code for Nepali */
    Nepali: "ne",
    /** ISO 639-1 language code for Norwegian */
    Norwegian: "no",
    /** ISO 639-1 language code for Norwegian Bokmål */
    NorwegianBokmål: "nb",
    /** ISO 639-1 language code for Norwegian Nynorsk */
    NorwegianNynorsk: "nn",
    /** ISO 639-1 language code for SichuanYi */
    SichuanYi: "ii",
    /** ISO 639-1 language code for Occitan */
    Occitan: "oc",
    /** ISO 639-1 language code for Ojibwa */
    Ojibwa: "oj",
    /** ISO 639-1 language code for Oriya */
    Oriya: "or",
    /** ISO 639-1 language code for Oromo */
    Oromo: "om",
    /** ISO 639-1 language code for Ossetian */
    Ossetian: "os",
    /** ISO 639-1 language code for Pali */
    Pali: "pi",
    /** ISO 639-1 language code for Pashto */
    Pashto: "ps",
    /** ISO 639-1 language code for Persian */
    Persian: "fa",
    /** ISO 639-1 language code for Polish */
    Polish: "pl",
    /** ISO 639-1 language code for Portuguese */
    Portuguese: "pt",
    /** ISO 639-1 language code for Punjabi */
    Punjabi: "pa",
    /** ISO 639-1 language code for Quechua */
    Quechua: "qu",
    /** ISO 639-1 language code for Romanian */
    Romanian: "ro",
    /** ISO 639-1 language code for Romansh */
    Romansh: "rm",
    /** ISO 639-1 language code for Rundi */
    Rundi: "rn",
    /** ISO 639-1 language code for Russian */
    Russian: "ru",
    /** ISO 639-1 language code for Northern Sami */
    NorthernSami: "se",
    /** ISO 639-1 language code for Samoan */
    Samoan: "sm",
    /** ISO 639-1 language code for Sango */
    Sango: "sg",
    /** ISO 639-1 language code for Sanskrit */
    Sanskrit: "sa",
    /** ISO 639-1 language code for Sardinian */
    Sardinian: "sc",
    /** ISO 639-1 language code for Serbian */
    Serbian: "sr",
    /** ISO 639-1 language code for Shona */
    Shona: "sn",
    /** ISO 639-1 language code for Sindhi */
    Sindhi: "sd",
    /** ISO 639-1 language code for Sinhala */
    Sinhala: "si",
    /** ISO 639-1 language code for Slovak */
    Slovak: "sk",
    /** ISO 639-1 language code for Slovenian */
    Slovenian: "sl",
    /** ISO 639-1 language code for Somali */
    Somali: "so",
    /** ISO 639-1 language code for Southern Sotho */
    SouthernSotho: "st",
    /** ISO 639-1 language code for Spanish */
    Spanish: "es",
    /** ISO 639-1 language code for Sundanese */
    Sundanese: "su",
    /** ISO 639-1 language code for Swahili */
    Swahili: "sw",
    /** ISO 639-1 language code for Swati */
    Swati: "ss",
    /** ISO 639-1 language code for Swedish */
    Swedish: "sv",
    /** ISO 639-1 language code for Tagalog */
    Tagalog: "tl",
    /** ISO 639-1 language code for Tahitian */
    Tahitian: "ty",
    /** ISO 639-1 language code for Tajik */
    Tajik: "tg",
    /** ISO 639-1 language code for Tamil */
    Tamil: "ta",
    /** ISO 639-1 language code for Tatar */
    Tatar: "tt",
    /** ISO 639-1 language code for Telugu */
    Telugu: "te",
    /** ISO 639-1 language code for Thai */
    Thai: "th",
    /** ISO 639-1 language code for Tibetan */
    Tibetan: "bo",
    /** ISO 639-1 language code for Tigrinya */
    Tigrinya: "ti",
    /** ISO 639-1 language code for Tonga */
    Tonga: "to",
    /** ISO 639-1 language code for Tsonga */
    Tsonga: "ts",
    /** ISO 639-1 language code for Tswana */
    Tswana: "tn",
    /** ISO 639-1 language code for Turkish */
    Turkish: "tr",
    /** ISO 639-1 language code for Turkmen */
    Turkmen: "tk",
    /** ISO 639-1 language code for Twi */
    Twi: "tw",
    /** ISO 639-1 language code for Uighur */
    Uighur: "ug",
    /** ISO 639-1 language code for Ukrainian */
    Ukrainian: "uk",
    /** ISO 639-1 language code for Urdu */
    Urdu: "ur",
    /** ISO 639-1 language code for Uzbek */
    Uzbek: "uz",
    /** ISO 639-1 language code for Venda */
    Venda: "ve",
    /** ISO 639-1 language code for Vietnamese */
    Vietnamese: "vi",
    /** ISO 639-1 language code for Volapük */
    Volapük: "vo",
    /** ISO 639-1 language code for Walloon */
    Walloon: "wa",
    /** ISO 639-1 language code for Welsh */
    Welsh: "cy",
    /** ISO 639-1 language code for Wolof */
    Wolof: "wo",
    /** ISO 639-1 language code for Xhosa */
    Xhosa: "xh",
    /** ISO 639-1 language code for Yiddish */
    Yiddish: "yi",
    /** ISO 639-1 language code for Yoruba */
    Yoruba: "yo",
    /** ISO 639-1 language code for Zhuang */
    Zhuang: "za",
    /** ISO 639-1 language code for Zulu */
    Zulu: "zu",
} as const;
const hasOwn = Object.hasOwn as (o: object, v: "text") => o is { text: string };
function preprocess(data: ConstructorParameters<typeof InputFile>[0]) {
    if (data instanceof URL) {
        return { url: data };
    }
    if ("base64" in data) {
        return Uint8Array.fromBase64(data.base64, { alphabet: "base64" });
    }
    if ("base64url" in data) {
        return Uint8Array.fromBase64(data.base64url, { alphabet: "base64url" });
    }
    if ("hex" in data) {
        return Uint8Array.fromHex(data.hex);
    }
    if (hasOwn(data, "text")) {
        return new TextEncoder().encode(data.text);
    }
    return data;
}
declare const Deno: {
    open(path: string): Promise<{ readable: AsyncIterable<Uint8Array> }>;
} | undefined;
const isDeno = typeof Deno !== "undefined";
declare const Bun: { file(path: string): Blob } | undefined;
const isBun = typeof Bun !== "undefined";
let createReadStream: typeof import("node:fs").createReadStream | undefined;
async function readFile(path: string): Promise<AsyncIterable<Uint8Array>> {
    if (isDeno) {
        const file = await Deno.open(path);
        return file.readable;
    }
    if (isBun) {
        const file = Bun.file(path);
        return file.stream();
    }
    createReadStream ??=
        globalThis.process.getBuiltinModule("node:fs").createReadStream;
    return createReadStream(path);
}
async function fetchFile(url: URL | string, init?: RequestInit) {
    const response = await fetch(url, init);
    if (!response.ok || response.body === null) {
        await response.body?.cancel();
        throw new ResponseError(response);
    }
    return response.body;
}
/** Error class for failed fetch requests during file uploads */
export class ResponseError extends Error {
    /** Status code of the failed fetch request */
    readonly error_code: number;
    /** Used to construct a new error when a fetch request fails */
    constructor(readonly response: Response) {
        let message = response.body ? response.statusText : "No response body";
        if (response.url) message += ` from ${response.url}`;
        super(message);
        this.name = ResponseError.name;
        this.error_code = response.status;
    }
}
function guessFilename(file: ReturnType<typeof preprocess>) {
    if ("name" in file && file.name) { // (Bun)File
        return basename(file.name);
    }
    if ("path" in file) {
        return basename(file.path);
    }
    if ("url" in file && file.url) {
        const url = new URL(file.url);
        return basename(url.pathname) || url.hostname;
    }
}
// === MAKING REQUESTS ===
/**
 * Structure of an HTTP response body from the Bot API.
 *
 * The response contains a JSON object, which always has a Boolean field 'ok' and may have an optional String field 'description' with a human-readable description of the result. If 'ok' equals `true`, the request was successful and the result of the query can be found in the 'result' field. In case of an unsuccessful request, 'ok' equals `false` and the error is explained in the 'description'. An Integer 'error_code' field is also returned, but its contents are subject to change in the future. Some errors may also have an optional field 'parameters' of the type {@link ResponseParameters}, which can help to automatically handle the error.
 */
export type ApiResponse<T> = ApiError | ApiSuccess<T>;
/**
 * Structure of an HTTP response body from the Bot API for a failed request
 */
export interface ApiError {
    /**
     * Indicates that the request has failed
     */
    ok: false;
    /**
     * Error code of the failing request, subject to change
     */
    error_code: number;
    /**
     * A human-readable explanation of the error
     */
    description: string;
    /**
     * Parameters which can help to automatically handle the error
     */
    parameters?: ResponseParameters;
}
/**
 * Structure of an HTTP response body from the Bot API for a successful request
 */
export interface ApiSuccess<T> {
    /**
     * Indicates that the request has succeeded
     */
    ok: true;
    /**
     * Result of the query
     */
    result: T;
}
// === GETTING UPDATES ===
/**
 * This {@link https://core.telegram.org/bots/api#available-types | object} represents an incoming update.
 *
 * At most **one** of the optional fields can be present in any given update.
 *
 * @see {@link https://core.telegram.org/bots/api#update}
 */
export interface Update {
    /**
     * The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This identifier becomes especially handy if you're using {@link ApiMethods.setWebhook | webhooks}, since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then the identifier of the next update will be chosen randomly instead of sequentially.
     */
    update_id: number;
    /**
     * New incoming message of any kind - text, photo, sticker, etc.
     */
    message?: Message & {
        chat: { type: "private" | "group" | "supergroup" };
        from: Present;
    };
    /**
     * New version of a message that is known to the bot and was edited. This update may at times be triggered by changes to message fields that are either unavailable or not actively used by your bot.
     */
    edited_message?: Message & {
        chat: { type: "private" | "group" | "supergroup" };
        from: Present;
        edit_date: Present;
    };
    /**
     * New incoming channel post of any kind - text, photo, sticker, etc.
     */
    channel_post?: Message & {
        chat: { type: "channel" };
    };
    /**
     * New version of a channel post that is known to the bot and was edited. This update may at times be triggered by changes to message fields that are either unavailable or not actively used by your bot.
     */
    edited_channel_post?: Message & {
        chat: { type: "channel" };
        edit_date: Present;
    };
    /**
     * The bot was connected to or disconnected from a business account, or a user edited an existing connection with the bot
     */
    business_connection?: BusinessConnection;
    /**
     * New message from a connected business account
     */
    business_message?: Message & {
        chat: { type: "private" };
    };
    /**
     * New version of a message from a connected business account
     */
    edited_business_message?: Message & {
        chat: { type: "private" };
        edit_date: Present;
    };
    /**
     * Messages were deleted from a connected business account
     */
    deleted_business_messages?: BusinessMessagesDeleted;
    /**
     * New guest message. The bot can use the field _Message.guest_query_id_ and the method {@link ApiMethods.answerGuestQuery | answerGuestQuery} to send a message in response.
     */
    guest_message?: Message & {
        chat: { type: "private" | "group" | "supergroup" };
        from: Present;
        guest_query_id: Present;
    };
    /**
     * A reaction to a message was changed by a user. The bot must be an administrator in the chat and must explicitly specify `"message_reaction"` in the list of _allowed_updates_ to receive these updates. The update isn't received for reactions set by bots.
     */
    message_reaction?: MessageReactionUpdated;
    /**
     * Reactions to a message with anonymous reactions were changed. The bot must be an administrator in the chat and must explicitly specify `"message_reaction_count"` in the list of _allowed_updates_ to receive these updates. The updates are grouped and can be sent with a delay of up to a few minutes.
     */
    message_reaction_count?: MessageReactionCountUpdated;
    /**
     * New incoming {@link https://core.telegram.org/bots/api#inline-mode | inline} query
     */
    inline_query?: InlineQuery;
    /**
     * The result of an {@link https://core.telegram.org/bots/api#inline-mode | inline} query that was chosen by a user and sent to their chat partner. Please see our documentation on the {@link https://core.telegram.org/bots/inline#collecting-feedback | feedback collecting} for details on how to enable these updates for your bot. The updates can also be enabled using the parameter _inline_feedback_share_denominator_ of the method {@link ApiMethods.setMySettings | setMySettings}.
     */
    chosen_inline_result?: ChosenInlineResult;
    /**
     * New incoming callback query
     */
    callback_query?: CallbackQuery;
    /**
     * New incoming query from a widget in a message sent by the bot or via the bot
     */
    widget_query?: WidgetQuery;
    /**
     * New incoming query from a forwarded message with a shared widget
     */
    shared_widget_query?: SharedWidgetQuery;
    /**
     * New incoming shipping query. Only for invoices with flexible price.
     */
    shipping_query?: ShippingQuery;
    /**
     * New incoming pre-checkout query. Contains full information about checkout.
     */
    pre_checkout_query?: PreCheckoutQuery;
    /**
     * A user purchased paid media with a non-empty payload sent by the bot in a non-channel chat
     */
    purchased_paid_media?: PaidMediaPurchased;
    /**
     * New poll state. Bots receive only updates about manually stopped polls and polls which are sent by the bot.
     */
    poll?: Poll;
    /**
     * A user changed their answer in a non-anonymous poll. Bots receive new votes only in polls that were sent by the bot itself.
     */
    poll_answer?: PollAnswer;
    /**
     * The bot's chat member status was updated in a chat. For private chats, this update is received only when the bot is blocked or unblocked by the user.
     */
    my_chat_member?: ChatMemberUpdated;
    /**
     * A chat member's status was updated in a chat. The bot must be an administrator in the chat and must explicitly specify `"chat_member"` in the list of _allowed_updates_ to receive these updates.
     */
    chat_member?: ChatMemberUpdated;
    /**
     * A request to join the chat has been sent. The bot must have the _can_invite_users_ administrator right in the chat to receive these updates.
     */
    chat_join_request?: ChatJoinRequest;
    /**
     * A chat boost was added or changed. The bot must be an administrator in the chat to receive these updates.
     */
    chat_boost?: ChatBoostUpdated;
    /**
     * A boost was removed from a chat. The bot must be an administrator in the chat to receive these updates.
     */
    removed_chat_boost?: ChatBoostRemoved;
    /**
     * A new bot was created to be managed by the bot, or the token or owner of a managed bot was changed
     */
    managed_bot?: ManagedBotUpdated;
    /**
     * User payment subscription has changed
     */
    subscription?: BotSubscriptionUpdated;
    /**
     * A user asked the bot to stop the generation of a message
     */
    stopped_message_generation?: MessageGenerationStopped;
}
/**
 * Wrapper type to bundle all methods of the Telegram Bot API.
 */
export interface ApiMethods {
    /**
     * Use this method to receive incoming updates using long polling ({@link https://en.wikipedia.org/wiki/Push_technology#Long_polling | wiki}). Returns an Array of {@link Update} objects.
     *
     * > **Notes**
     * >
     * > 1. This method will not work if an outgoing webhook is set up.
     * > 2. In order to avoid getting duplicate updates, recalculate _offset_ after each server response.
     *
     * @see {@link https://core.telegram.org/bots/api#getupdates}
     */
    getUpdates(args: {
        /**
         * Identifier of the first update to be returned. Must be greater by one than the highest among the identifiers of previously received updates. By default, updates starting with the earliest unconfirmed update are returned. An update is considered confirmed as soon as {@link ApiMethods.getUpdates | getUpdates} is called with an _offset_ higher than its _update_id_. The negative offset can be specified to retrieve updates starting from _-offset_ update from the end of the updates queue. All previous updates will be forgotten.
         */
        offset?: number;
        /**
         * Limits the number of updates to be retrieved. Values between 1-100 are accepted. Defaults to 100.
         */
        limit?: number;
        /**
         * Timeout in seconds for long polling. Defaults to 0, i.e. usual short polling. Should be positive; short polling should be used for testing purposes only.
         */
        timeout?: number;
        /**
         * A list of the update types you want your bot to receive. For example, specify `["message", "edited_channel_post", "callback_query"]` to only receive updates of these types. See {@link Update} for a complete list of available update types. Specify an empty list to receive all update types except _chat_member_, _message_reaction_, and _message_reaction_count_ (default). If not specified, the previous setting will be used.
         *
         * Please note that this parameter doesn't affect updates created before the call to getUpdates, so unwanted updates may be received for a short period of time.
         */
        allowed_updates?: Array<Exclude<keyof Update, "update_id">>;
    }): Update[];
}
export interface ApiMethods {
    /**
     * Use this method to specify a URL and receive incoming updates via an outgoing webhook. Whenever there is an update for the bot, we will send an HTTPS POST request to the specified URL, containing a JSON-serialized {@link Update}. In case of an unsuccessful request (a request with response {@link https://en.wikipedia.org/wiki/List_of_HTTP_status_codes | HTTP status code} different from `2XY`), we will repeat the request and give up after a reasonable number of attempts. Returns `true` on success.
     *
     * If you'd like to make sure that the webhook was set by you, you can specify secret data in the parameter _secret_token_. If specified, the request will contain a header “X-Telegram-Bot-Api-Secret-Token” with the secret token as content.
     *
     * > **Notes**
     * >
     * > 1. You will not be able to receive updates using {@link ApiMethods.getUpdates | getUpdates} for as long as an outgoing webhook is set up.
     * > 2. To use a self-signed certificate, you need to upload your {@link https://core.telegram.org/bots/self-signed | public key certificate} using the _certificate_ parameter. Please upload it as InputFile; sending a String will not work.
     * > 3. Ports currently supported _for webhooks_: **443, 80, 88, 8443**.
     * >
     * > If you're having any trouble setting up webhooks, please check out this {@link https://core.telegram.org/bots/webhooks | amazing guide to webhooks}.
     *
     * @see {@link https://core.telegram.org/bots/api#setwebhook}
     */
    setWebhook(args: {
        /**
         * HTTPS URL to send updates to. Use an empty string to remove webhook integration.
         */
        url: string;
        /**
         * Upload your public key certificate so that the root certificate in use can be checked. See our {@link https://core.telegram.org/bots/self-signed | self-signed guide} for details.
         */
        certificate?: InputFile;
        /**
         * The fixed IP address which will be used to send webhook requests instead of the IP address resolved through DNS
         */
        ip_address?: string;
        /**
         * The maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery, 1-100. Defaults to _40_. Use lower values to limit the load on your bot's server, and higher values to increase your bot's throughput.
         */
        max_connections?: number;
        /**
         * A list of the update types you want your bot to receive. For example, specify `["message", "edited_channel_post", "callback_query"]` to only receive updates of these types. See {@link Update} for a complete list of available update types. Specify an empty list to receive all update types except _chat_member_, _message_reaction_, and _message_reaction_count_ (default). If not specified, the previous setting will be used.
         *
         * Please note that this parameter doesn't affect updates created before the call to setWebhook, so unwanted updates may be received for a short period of time.
         */
        allowed_updates?: Array<Exclude<keyof Update, "update_id">>;
        /**
         * Pass `true` to drop all pending updates
         */
        drop_pending_updates?: boolean;
        /**
         * A secret token to be sent in a header “X-Telegram-Bot-Api-Secret-Token” in every webhook request, 1-256 characters. Only characters `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed. The header is useful to ensure that the request comes from a webhook set by you.
         */
        secret_token?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to remove webhook integration if you decide to switch back to {@link ApiMethods.getUpdates | getUpdates}. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletewebhook}
     */
    deleteWebhook(args: {
        /**
         * Pass `true` to drop all pending updates
         */
        drop_pending_updates?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current webhook status. Requires no parameters. On success, returns a {@link WebhookInfo} object. If the bot is using {@link ApiMethods.getUpdates | getUpdates}, it will return an object with the _url_ field empty.
     *
     * @see {@link https://core.telegram.org/bots/api#getwebhookinfo}
     */
    getWebhookInfo(args: Empty): WebhookInfo;
}
/**
 * Describes the current status of a webhook.
 *
 * @see {@link https://core.telegram.org/bots/api#webhookinfo}
 */
export interface WebhookInfo {
    /**
     * Webhook URL, may be empty if webhook is not set up
     */
    url: string;
    /**
     * `true`, if a custom certificate was provided for webhook certificate checks
     */
    has_custom_certificate: boolean;
    /**
     * Number of updates awaiting delivery
     */
    pending_update_count: number;
    /**
     * Currently used webhook IP address
     */
    ip_address?: string;
    /**
     * Unix time for the most recent error that happened when trying to deliver an update via webhook
     */
    last_error_date?: number;
    /**
     * Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook
     */
    last_error_message?: string;
    /**
     * Unix time of the most recent error that happened when trying to synchronize available updates with Telegram datacenters
     */
    last_synchronization_error_date?: number;
    /**
     * The maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery
     */
    max_connections?: number;
    /**
     * A list of update types the bot is subscribed to. Defaults to all update types except _chat_member_, _message_reaction_, and _message_reaction_count_.
     */
    allowed_updates?: Array<Exclude<keyof Update, "update_id">>;
}
// === AVAILABLE TYPES ===
/**
 * This object contains full information about the bot itself.
 *
 * @see {@link https://core.telegram.org/bots/api#botfullinfo}
 */
export interface BotFullInfo {
    /**
     * Unique identifier for this bot.
     */
    id: number;
    /**
     * Always `true`
     */
    is_bot: true;
    /**
     * Bot's first name
     */
    first_name: string;
    /**
     * Bot's username
     */
    username?: string;
    /**
     * If non-empty, the list of all {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames | active usernames} of the bot
     */
    active_usernames?: string[];
    /**
     * `true`, if the bot can be added to groups
     */
    can_join_groups: boolean;
    /**
     * `true`, if {@link https://core.telegram.org/bots/features#privacy-mode | privacy mode} is disabled for the bot
     */
    can_read_all_group_messages: boolean;
    /**
     * `true`, if the bot supports guest queries from chats it is not a member of
     */
    supports_guest_queries: boolean;
    /**
     * `true`, if the bot supports inline queries
     */
    supports_inline_queries: boolean;
    /**
     * Placeholder for inline queries, which is shown in the input field after the bot's username; omitted if the default placeholder is used
     */
    inline_query_placeholder?: string;
    /**
     * `true`, if the bot requests the location of the user with every inline query
     */
    needs_inline_query_location: boolean;
    /**
     * `true`, if the bot can be connected to a user account to manage it
     */
    can_connect_to_business: boolean;
    /**
     * `true`, if the bot has a main Web App
     */
    has_main_web_app: boolean;
    /**
     * `true`, if the bot has forum topic mode enabled in private chats
     */
    has_topics_enabled: boolean;
    /**
     * `true`, if the bot allows users to create and delete topics in private chats
     */
    allows_users_to_create_topics: boolean;
    /**
     * `true`, if topics in private chats with the bot are shown in a sidebar
     */
    has_topic_sidebar: boolean;
    /**
     * `true`, if other bots can be created to be controlled by the bot
     */
    can_manage_bots: boolean;
    /**
     * `true`, if the bot supports join request queries and can be assigned to process them
     */
    supports_join_request_queries: boolean;
}
/**
 * This object represents a Telegram user or bot.
 *
 * @see {@link https://core.telegram.org/bots/api#user}
 */
export interface User {
    /**
     * Unique identifier for this user or bot.
     */
    id: number;
    /**
     * `true`, if this user is a bot
     */
    is_bot: boolean;
    /**
     * User's or bot's first name
     */
    first_name: string;
    /**
     * User's or bot's last name
     */
    last_name?: string;
    /**
     * User's or bot's username
     */
    username?: string;
    /**
     * {@link https://en.wikipedia.org/wiki/IETF_language_tag | IETF language tag} of the user's language
     */
    language_code?: string;
    /**
     * `true`, if this user is a Telegram Premium user
     */
    is_premium?: true;
    /**
     * `true`, if this user added the bot to the attachment menu
     */
    added_to_attachment_menu?: true;
}
/**
 * This object represents a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chat}
 */
export type Chat =
    | Chat.Private
    | Chat.Group
    | Chat.Supergroup
    | Chat.Channel;
export declare namespace Chat {
    /**
     * This object represents a private chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chat}
     */
    export interface Private {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "private";
        /**
         * Title, for supergroups, channels and group chats
         */
        title?: undefined;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: string;
        /**
         * First name of the other party in a private chat
         */
        first_name: string;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: string;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: undefined;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: undefined;
    }
    /**
     * This object represents a group chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chat}
     */
    export interface Group {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "group";
        /**
         * Title, for supergroups, channels and group chats
         */
        title: string;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: undefined;
        /**
         * First name of the other party in a private chat
         */
        first_name?: undefined;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: undefined;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: undefined;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: undefined;
    }
    /**
     * This object represents a supergroup chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chat}
     */
    export interface Supergroup {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "supergroup";
        /**
         * Title, for supergroups, channels and group chats
         */
        title: string;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: string;
        /**
         * First name of the other party in a private chat
         */
        first_name?: undefined;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: undefined;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: true;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: true;
    }
    /**
     * This object represents a channel chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chat}
     */
    export interface Channel {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "channel";
        /**
         * Title, for supergroups, channels and group chats
         */
        title: string;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: string;
        /**
         * First name of the other party in a private chat
         */
        first_name?: undefined;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: undefined;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: undefined;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: undefined;
    }
}
/**
 * This object contains full information about a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatfullinfo}
 */
export type ChatFullInfo =
    | ChatFullInfo.PrivateChat
    | ChatFullInfo.GroupChat
    | ChatFullInfo.SupergroupChat
    | ChatFullInfo.ChannelChat;
export declare namespace ChatFullInfo {
    /**
     * This object contains full information about a private chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chatfullinfo}
     */
    export interface PrivateChat {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "private";
        /**
         * Title, for supergroups, channels and group chats
         */
        title?: undefined;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: string;
        /**
         * First name of the other party in a private chat
         */
        first_name: string;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: string;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: undefined;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: undefined;
        /**
         * Identifier of the accent color for the chat name and backgrounds of the chat photo, reply header, and link preview. See {@link AccentColorId | accent colors} for more details.
         */
        accent_color_id: AccentColorId;
        /**
         * The maximum number of reactions that can be set on a message in the chat
         */
        max_reaction_count: number;
        /**
         * Chat photo
         */
        photo?: ChatPhoto;
        /**
         * If non-empty, the list of all {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames | active chat usernames}; for private chats, supergroups and channels
         */
        active_usernames?: string[];
        /**
         * For private chats, the date of birth of the user
         */
        birthdate?: Birthdate;
        /**
         * For private chats with business accounts, the intro of the business
         */
        business_intro?: BusinessIntro;
        /**
         * For private chats with business accounts, the location of the business
         */
        business_location?: BusinessLocation;
        /**
         * For private chats with business accounts, the opening hours of the business
         */
        business_opening_hours?: BusinessOpeningHours;
        /**
         * For private chats, the personal channel of the user
         */
        personal_chat?: Chat;
        /**
         * Information about the corresponding channel chat; for direct messages chats only
         */
        parent_chat?: undefined;
        /**
         * List of available reactions allowed in the chat. If omitted, then all {@link ReactionTypeEmoji | emoji reactions} are allowed.
         */
        available_reactions?: ReactionType[];
        /**
         * Custom emoji identifier of the emoji chosen by the chat for the reply header and link preview background
         */
        background_custom_emoji_id?: string;
        /**
         * Identifier of the accent color for the chat's profile background. See {@link ProfileAccentColorId | profile accent colors} for more details.
         */
        profile_accent_color_id?: ProfileAccentColorId;
        /**
         * Custom emoji identifier of the emoji chosen by the chat for its profile background
         */
        profile_background_custom_emoji_id?: string;
        /**
         * Custom emoji identifier of the emoji status of the chat or the other party in a private chat
         */
        emoji_status_custom_emoji_id?: string;
        /**
         * Expiration date of the emoji status of the chat or the other party in a private chat, in Unix time, if any
         */
        emoji_status_expiration_date?: number;
        /**
         * Bio of the other party in a private chat
         */
        bio?: string;
        /**
         * `true`, if the privacy settings of the other party in the private chat allow using `tg://user?id=<user_id>` links only in chats with the user
         */
        has_private_forwards?: true;
        /**
         * `true`, if the privacy settings of the other party restrict sending voice and video note messages in the private chat
         */
        has_restricted_voice_and_video_messages?: true;
        /**
         * `true`, if users need to join the supergroup before they can send messages
         */
        join_to_send_messages?: undefined;
        /**
         * `true`, if all users directly joining the supergroup without using an invite link need to be approved by supergroup administrators
         */
        join_by_request?: undefined;
        /**
         * Description, for groups, supergroups and channel chats
         */
        description?: undefined;
        /**
         * Primary invite link, for groups, supergroups and channel chats
         */
        invite_link?: undefined;
        /**
         * The most recent pinned message (by sending date)
         */
        pinned_message?: Message;
        /**
         * Default chat member permissions, for groups and supergroups
         */
        permissions?: undefined;
        /**
         * Information about types of gifts that are accepted by the chat or by the corresponding user for private chats
         */
        accepted_gift_types: AcceptedGiftTypes;
        /**
         * `true`, if paid media messages can be sent or forwarded to the channel chat. The field is available only for channel chats.
         */
        can_send_paid_media?: undefined;
        /**
         * For supergroups, the minimum allowed delay between consecutive messages sent by each unprivileged user; in seconds
         */
        slow_mode_delay?: undefined;
        /**
         * For supergroups, the minimum number of boosts that a non-administrator user needs to add in order to ignore slow mode and chat permissions
         */
        unrestrict_boost_count?: undefined;
        /**
         * The time after which all messages sent to the chat will be automatically deleted; in seconds
         */
        message_auto_delete_time?: number;
        /**
         * `true`, if aggressive anti-spam checks are enabled in the supergroup. The field is only available to chat administrators.
         */
        has_aggressive_anti_spam_enabled?: undefined;
        /**
         * `true`, if non-administrators can only get the list of bots and administrators in the chat
         */
        has_hidden_members?: undefined;
        /**
         * `true`, if messages from the chat can't be forwarded to other chats
         */
        has_protected_content?: true;
        /**
         * `true`, if new chat members will have access to old messages; available only to chat administrators
         */
        has_visible_history?: undefined;
        /**
         * For supergroups, name of the group sticker set
         */
        sticker_set_name?: undefined;
        /**
         * `true`, if the bot can change the group sticker set
         */
        can_set_sticker_set?: undefined;
        /**
         * For supergroups, the name of the group's custom emoji sticker set. Custom emoji from this set can be used by all users and bots in the group.
         */
        custom_emoji_sticker_set_name?: undefined;
        /**
         * Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats.
         */
        linked_chat_id?: undefined;
        /**
         * For supergroups, the location to which the supergroup is connected
         */
        location?: undefined;
        /**
         * For private chats, the rating of the user if any
         */
        rating?: UserRating;
        /**
         * For private chats, the first audio added to the profile of the user
         */
        first_profile_audio?: Audio;
        /**
         * The color scheme based on a unique gift that must be used for the chat's name, message replies and link previews
         */
        unique_gift_colors?: UniqueGiftColors;
        /**
         * The number of Telegram Stars a general user has to pay to send a message to the chat
         */
        paid_message_star_count?: number;
        /**
         * The bot that processes join request queries in the chat. The field is only available to chat administrators.
         */
        guard_bot?: undefined;
        /**
         * The {@link Community} to which the chat belongs
         */
        community?: Community;
        /**
         * For private chats, the TON wallet card of the user, which is shown on their profile page
         */
        ton_wallet_card?: TonWalletCard;
        /**
         * For private chats, supergroups and channels, the theme of the screen for sharing a link to the user or the chat; omitted if the default theme is used
         */
        share_theme?: ChatShareTheme;
    }
    /**
     * This object contains full information about a group chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chatfullinfo}
     */
    export interface GroupChat {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "group";
        /**
         * Title, for supergroups, channels and group chats
         */
        title: string;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: undefined;
        /**
         * First name of the other party in a private chat
         */
        first_name?: undefined;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: undefined;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: undefined;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: undefined;
        /**
         * Identifier of the accent color for the chat name and backgrounds of the chat photo, reply header, and link preview. See {@link AccentColorId | accent colors} for more details.
         */
        accent_color_id: AccentColorId;
        /**
         * The maximum number of reactions that can be set on a message in the chat
         */
        max_reaction_count: number;
        /**
         * Chat photo
         */
        photo?: ChatPhoto;
        /**
         * If non-empty, the list of all {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames | active chat usernames}; for private chats, supergroups and channels
         */
        active_usernames?: undefined;
        /**
         * For private chats, the date of birth of the user
         */
        birthdate?: undefined;
        /**
         * For private chats with business accounts, the intro of the business
         */
        business_intro?: undefined;
        /**
         * For private chats with business accounts, the location of the business
         */
        business_location?: undefined;
        /**
         * For private chats with business accounts, the opening hours of the business
         */
        business_opening_hours?: undefined;
        /**
         * For private chats, the personal channel of the user
         */
        personal_chat?: undefined;
        /**
         * Information about the corresponding channel chat; for direct messages chats only
         */
        parent_chat?: undefined;
        /**
         * List of available reactions allowed in the chat. If omitted, then all {@link ReactionTypeEmoji | emoji reactions} are allowed.
         */
        available_reactions?: ReactionType[];
        /**
         * Custom emoji identifier of the emoji chosen by the chat for the reply header and link preview background
         */
        background_custom_emoji_id?: string;
        /**
         * Identifier of the accent color for the chat's profile background. See {@link ProfileAccentColorId | profile accent colors} for more details.
         */
        profile_accent_color_id?: ProfileAccentColorId;
        /**
         * Custom emoji identifier of the emoji chosen by the chat for its profile background
         */
        profile_background_custom_emoji_id?: string;
        /**
         * Custom emoji identifier of the emoji status of the chat or the other party in a private chat
         */
        emoji_status_custom_emoji_id?: string;
        /**
         * Expiration date of the emoji status of the chat or the other party in a private chat, in Unix time, if any
         */
        emoji_status_expiration_date?: number;
        /**
         * Bio of the other party in a private chat
         */
        bio?: undefined;
        /**
         * `true`, if the privacy settings of the other party in the private chat allow using `tg://user?id=<user_id>` links only in chats with the user
         */
        has_private_forwards?: undefined;
        /**
         * `true`, if the privacy settings of the other party restrict sending voice and video note messages in the private chat
         */
        has_restricted_voice_and_video_messages?: undefined;
        /**
         * `true`, if users need to join the supergroup before they can send messages
         */
        join_to_send_messages?: undefined;
        /**
         * `true`, if all users directly joining the supergroup without using an invite link need to be approved by supergroup administrators
         */
        join_by_request?: undefined;
        /**
         * Description, for groups, supergroups and channel chats
         */
        description?: string;
        /**
         * Primary invite link, for groups, supergroups and channel chats
         */
        invite_link?: string;
        /**
         * The most recent pinned message (by sending date)
         */
        pinned_message?: Message;
        /**
         * Default chat member permissions, for groups and supergroups
         */
        permissions?: ChatPermissions;
        /**
         * Information about types of gifts that are accepted by the chat or by the corresponding user for private chats
         */
        accepted_gift_types: AcceptedGiftTypes;
        /**
         * `true`, if paid media messages can be sent or forwarded to the channel chat. The field is available only for channel chats.
         */
        can_send_paid_media?: undefined;
        /**
         * For supergroups, the minimum allowed delay between consecutive messages sent by each unprivileged user; in seconds
         */
        slow_mode_delay?: undefined;
        /**
         * For supergroups, the minimum number of boosts that a non-administrator user needs to add in order to ignore slow mode and chat permissions
         */
        unrestrict_boost_count?: undefined;
        /**
         * The time after which all messages sent to the chat will be automatically deleted; in seconds
         */
        message_auto_delete_time?: number;
        /**
         * `true`, if aggressive anti-spam checks are enabled in the supergroup. The field is only available to chat administrators.
         */
        has_aggressive_anti_spam_enabled?: undefined;
        /**
         * `true`, if non-administrators can only get the list of bots and administrators in the chat
         */
        has_hidden_members?: true;
        /**
         * `true`, if messages from the chat can't be forwarded to other chats
         */
        has_protected_content?: true;
        /**
         * `true`, if new chat members will have access to old messages; available only to chat administrators
         */
        has_visible_history?: true;
        /**
         * For supergroups, name of the group sticker set
         */
        sticker_set_name?: undefined;
        /**
         * `true`, if the bot can change the group sticker set
         */
        can_set_sticker_set?: true;
        /**
         * For supergroups, the name of the group's custom emoji sticker set. Custom emoji from this set can be used by all users and bots in the group.
         */
        custom_emoji_sticker_set_name?: undefined;
        /**
         * Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats.
         */
        linked_chat_id?: undefined;
        /**
         * For supergroups, the location to which the supergroup is connected
         */
        location?: undefined;
        /**
         * For private chats, the rating of the user if any
         */
        rating?: undefined;
        /**
         * For private chats, the first audio added to the profile of the user
         */
        first_profile_audio?: undefined;
        /**
         * The color scheme based on a unique gift that must be used for the chat's name, message replies and link previews
         */
        unique_gift_colors?: UniqueGiftColors;
        /**
         * The number of Telegram Stars a general user has to pay to send a message to the chat
         */
        paid_message_star_count?: number;
        /**
         * The bot that processes join request queries in the chat. The field is only available to chat administrators.
         */
        guard_bot?: undefined;
        /**
         * The {@link Community} to which the chat belongs
         */
        community?: Community;
        /**
         * For private chats, the TON wallet card of the user, which is shown on their profile page
         */
        ton_wallet_card?: undefined;
        /**
         * For private chats, supergroups and channels, the theme of the screen for sharing a link to the user or the chat; omitted if the default theme is used
         */
        share_theme?: undefined;
    }
    /**
     * This object contains full information about a supergroup chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chatfullinfo}
     */
    export interface SupergroupChat {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "supergroup";
        /**
         * Title, for supergroups, channels and group chats
         */
        title: string;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: string;
        /**
         * First name of the other party in a private chat
         */
        first_name?: undefined;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: undefined;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: true;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: true;
        /**
         * Identifier of the accent color for the chat name and backgrounds of the chat photo, reply header, and link preview. See {@link AccentColorId | accent colors} for more details.
         */
        accent_color_id: AccentColorId;
        /**
         * The maximum number of reactions that can be set on a message in the chat
         */
        max_reaction_count: number;
        /**
         * Chat photo
         */
        photo?: ChatPhoto;
        /**
         * If non-empty, the list of all {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames | active chat usernames}; for private chats, supergroups and channels
         */
        active_usernames?: string[];
        /**
         * For private chats, the date of birth of the user
         */
        birthdate?: undefined;
        /**
         * For private chats with business accounts, the intro of the business
         */
        business_intro?: undefined;
        /**
         * For private chats with business accounts, the location of the business
         */
        business_location?: undefined;
        /**
         * For private chats with business accounts, the opening hours of the business
         */
        business_opening_hours?: undefined;
        /**
         * For private chats, the personal channel of the user
         */
        personal_chat?: undefined;
        /**
         * Information about the corresponding channel chat; for direct messages chats only
         */
        parent_chat?: Chat.Channel;
        /**
         * List of available reactions allowed in the chat. If omitted, then all {@link ReactionTypeEmoji | emoji reactions} are allowed.
         */
        available_reactions?: ReactionType[];
        /**
         * Custom emoji identifier of the emoji chosen by the chat for the reply header and link preview background
         */
        background_custom_emoji_id?: string;
        /**
         * Identifier of the accent color for the chat's profile background. See {@link ProfileAccentColorId | profile accent colors} for more details.
         */
        profile_accent_color_id?: ProfileAccentColorId;
        /**
         * Custom emoji identifier of the emoji chosen by the chat for its profile background
         */
        profile_background_custom_emoji_id?: string;
        /**
         * Custom emoji identifier of the emoji status of the chat or the other party in a private chat
         */
        emoji_status_custom_emoji_id?: string;
        /**
         * Expiration date of the emoji status of the chat or the other party in a private chat, in Unix time, if any
         */
        emoji_status_expiration_date?: number;
        /**
         * Bio of the other party in a private chat
         */
        bio?: undefined;
        /**
         * `true`, if the privacy settings of the other party in the private chat allow using `tg://user?id=<user_id>` links only in chats with the user
         */
        has_private_forwards?: undefined;
        /**
         * `true`, if the privacy settings of the other party restrict sending voice and video note messages in the private chat
         */
        has_restricted_voice_and_video_messages?: undefined;
        /**
         * `true`, if users need to join the supergroup before they can send messages
         */
        join_to_send_messages?: true;
        /**
         * `true`, if all users directly joining the supergroup without using an invite link need to be approved by supergroup administrators
         */
        join_by_request?: true;
        /**
         * Description, for groups, supergroups and channel chats
         */
        description?: string;
        /**
         * Primary invite link, for groups, supergroups and channel chats
         */
        invite_link?: string;
        /**
         * The most recent pinned message (by sending date)
         */
        pinned_message?: Message;
        /**
         * Default chat member permissions, for groups and supergroups
         */
        permissions?: ChatPermissions;
        /**
         * Information about types of gifts that are accepted by the chat or by the corresponding user for private chats
         */
        accepted_gift_types: AcceptedGiftTypes;
        /**
         * `true`, if paid media messages can be sent or forwarded to the channel chat. The field is available only for channel chats.
         */
        can_send_paid_media?: undefined;
        /**
         * For supergroups, the minimum allowed delay between consecutive messages sent by each unprivileged user; in seconds
         */
        slow_mode_delay?: number;
        /**
         * For supergroups, the minimum number of boosts that a non-administrator user needs to add in order to ignore slow mode and chat permissions
         */
        unrestrict_boost_count?: number;
        /**
         * The time after which all messages sent to the chat will be automatically deleted; in seconds
         */
        message_auto_delete_time?: number;
        /**
         * `true`, if aggressive anti-spam checks are enabled in the supergroup. The field is only available to chat administrators.
         */
        has_aggressive_anti_spam_enabled?: true;
        /**
         * `true`, if non-administrators can only get the list of bots and administrators in the chat
         */
        has_hidden_members?: true;
        /**
         * `true`, if messages from the chat can't be forwarded to other chats
         */
        has_protected_content?: true;
        /**
         * `true`, if new chat members will have access to old messages; available only to chat administrators
         */
        has_visible_history?: true;
        /**
         * For supergroups, name of the group sticker set
         */
        sticker_set_name?: string;
        /**
         * `true`, if the bot can change the group sticker set
         */
        can_set_sticker_set?: true;
        /**
         * For supergroups, the name of the group's custom emoji sticker set. Custom emoji from this set can be used by all users and bots in the group.
         */
        custom_emoji_sticker_set_name?: string;
        /**
         * Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats.
         */
        linked_chat_id?: number;
        /**
         * For supergroups, the location to which the supergroup is connected
         */
        location?: ChatLocation;
        /**
         * For private chats, the rating of the user if any
         */
        rating?: undefined;
        /**
         * For private chats, the first audio added to the profile of the user
         */
        first_profile_audio?: undefined;
        /**
         * The color scheme based on a unique gift that must be used for the chat's name, message replies and link previews
         */
        unique_gift_colors?: UniqueGiftColors;
        /**
         * The number of Telegram Stars a general user has to pay to send a message to the chat
         */
        paid_message_star_count?: number;
        /**
         * The bot that processes join request queries in the chat. The field is only available to chat administrators.
         */
        guard_bot?: User;
        /**
         * The {@link Community} to which the chat belongs
         */
        community?: Community;
        /**
         * For private chats, the TON wallet card of the user, which is shown on their profile page
         */
        ton_wallet_card?: undefined;
        /**
         * For private chats, supergroups and channels, the theme of the screen for sharing a link to the user or the chat; omitted if the default theme is used
         */
        share_theme?: ChatShareTheme;
    }
    /**
     * This object contains full information about a channel chat.
     *
     * @see {@link https://core.telegram.org/bots/api#chatfullinfo}
     */
    export interface ChannelChat {
        /**
         * Unique identifier for this chat.
         */
        id: number;
        /**
         * Type of the chat, can be either “private”, “group”, “supergroup” or “channel”
         */
        type: "channel";
        /**
         * Title, for supergroups, channels and group chats
         */
        title: string;
        /**
         * Username, for private chats, supergroups and channels if available
         */
        username?: string;
        /**
         * First name of the other party in a private chat
         */
        first_name?: undefined;
        /**
         * Last name of the other party in a private chat
         */
        last_name?: undefined;
        /**
         * `true`, if the supergroup chat is a forum (has {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#topics-in-groups | topics} enabled)
         */
        is_forum?: undefined;
        /**
         * `true`, if the chat is the direct messages chat of a channel
         */
        is_direct_messages?: undefined;
        /**
         * Identifier of the accent color for the chat name and backgrounds of the chat photo, reply header, and link preview. See {@link AccentColorId | accent colors} for more details.
         */
        accent_color_id: AccentColorId;
        /**
         * The maximum number of reactions that can be set on a message in the chat
         */
        max_reaction_count: number;
        /**
         * Chat photo
         */
        photo?: ChatPhoto;
        /**
         * If non-empty, the list of all {@link https://telegram.org/blog/topics-in-groups-collectible-usernames#collectible-usernames | active chat usernames}; for private chats, supergroups and channels
         */
        active_usernames?: string[];
        /**
         * For private chats, the date of birth of the user
         */
        birthdate?: undefined;
        /**
         * For private chats with business accounts, the intro of the business
         */
        business_intro?: undefined;
        /**
         * For private chats with business accounts, the location of the business
         */
        business_location?: undefined;
        /**
         * For private chats with business accounts, the opening hours of the business
         */
        business_opening_hours?: undefined;
        /**
         * For private chats, the personal channel of the user
         */
        personal_chat?: undefined;
        /**
         * Information about the corresponding channel chat; for direct messages chats only
         */
        parent_chat?: undefined;
        /**
         * List of available reactions allowed in the chat. If omitted, then all {@link ReactionTypeEmoji | emoji reactions} are allowed.
         */
        available_reactions?: ReactionType[];
        /**
         * Custom emoji identifier of the emoji chosen by the chat for the reply header and link preview background
         */
        background_custom_emoji_id?: string;
        /**
         * Identifier of the accent color for the chat's profile background. See {@link ProfileAccentColorId | profile accent colors} for more details.
         */
        profile_accent_color_id?: ProfileAccentColorId;
        /**
         * Custom emoji identifier of the emoji chosen by the chat for its profile background
         */
        profile_background_custom_emoji_id?: string;
        /**
         * Custom emoji identifier of the emoji status of the chat or the other party in a private chat
         */
        emoji_status_custom_emoji_id?: string;
        /**
         * Expiration date of the emoji status of the chat or the other party in a private chat, in Unix time, if any
         */
        emoji_status_expiration_date?: number;
        /**
         * Bio of the other party in a private chat
         */
        bio?: undefined;
        /**
         * `true`, if the privacy settings of the other party in the private chat allow using `tg://user?id=<user_id>` links only in chats with the user
         */
        has_private_forwards?: undefined;
        /**
         * `true`, if the privacy settings of the other party restrict sending voice and video note messages in the private chat
         */
        has_restricted_voice_and_video_messages?: undefined;
        /**
         * `true`, if users need to join the supergroup before they can send messages
         */
        join_to_send_messages?: undefined;
        /**
         * `true`, if all users directly joining the supergroup without using an invite link need to be approved by supergroup administrators
         */
        join_by_request?: undefined;
        /**
         * Description, for groups, supergroups and channel chats
         */
        description?: string;
        /**
         * Primary invite link, for groups, supergroups and channel chats
         */
        invite_link?: string;
        /**
         * The most recent pinned message (by sending date)
         */
        pinned_message?: Message;
        /**
         * Default chat member permissions, for groups and supergroups
         */
        permissions?: undefined;
        /**
         * Information about types of gifts that are accepted by the chat or by the corresponding user for private chats
         */
        accepted_gift_types: AcceptedGiftTypes;
        /**
         * `true`, if paid media messages can be sent or forwarded to the channel chat. The field is available only for channel chats.
         */
        can_send_paid_media?: true;
        /**
         * For supergroups, the minimum allowed delay between consecutive messages sent by each unprivileged user; in seconds
         */
        slow_mode_delay?: undefined;
        /**
         * For supergroups, the minimum number of boosts that a non-administrator user needs to add in order to ignore slow mode and chat permissions
         */
        unrestrict_boost_count?: undefined;
        /**
         * The time after which all messages sent to the chat will be automatically deleted; in seconds
         */
        message_auto_delete_time?: number;
        /**
         * `true`, if aggressive anti-spam checks are enabled in the supergroup. The field is only available to chat administrators.
         */
        has_aggressive_anti_spam_enabled?: undefined;
        /**
         * `true`, if non-administrators can only get the list of bots and administrators in the chat
         */
        has_hidden_members?: undefined;
        /**
         * `true`, if messages from the chat can't be forwarded to other chats
         */
        has_protected_content?: true;
        /**
         * `true`, if new chat members will have access to old messages; available only to chat administrators
         */
        has_visible_history?: undefined;
        /**
         * For supergroups, name of the group sticker set
         */
        sticker_set_name?: undefined;
        /**
         * `true`, if the bot can change the group sticker set
         */
        can_set_sticker_set?: undefined;
        /**
         * For supergroups, the name of the group's custom emoji sticker set. Custom emoji from this set can be used by all users and bots in the group.
         */
        custom_emoji_sticker_set_name?: undefined;
        /**
         * Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats.
         */
        linked_chat_id?: number;
        /**
         * For supergroups, the location to which the supergroup is connected
         */
        location?: undefined;
        /**
         * For private chats, the rating of the user if any
         */
        rating?: undefined;
        /**
         * For private chats, the first audio added to the profile of the user
         */
        first_profile_audio?: undefined;
        /**
         * The color scheme based on a unique gift that must be used for the chat's name, message replies and link previews
         */
        unique_gift_colors?: UniqueGiftColors;
        /**
         * The number of Telegram Stars a general user has to pay to send a message to the chat
         */
        paid_message_star_count?: number;
        /**
         * The bot that processes join request queries in the chat. The field is only available to chat administrators.
         */
        guard_bot?: User;
        /**
         * The {@link Community} to which the chat belongs
         */
        community?: Community;
        /**
         * For private chats, the TON wallet card of the user, which is shown on their profile page
         */
        ton_wallet_card?: undefined;
        /**
         * For private chats, supergroups and channels, the theme of the screen for sharing a link to the user or the chat; omitted if the default theme is used
         */
        share_theme?: ChatShareTheme;
    }
}
/**
 * This object represents a message.
 *
 * @see {@link https://core.telegram.org/bots/api#message}
 */
export interface Message {
    /**
     * Unique message identifier inside this chat; 0 for ephemeral messages. In specific instances (e.g., a message containing a video sent to a big chat), the server might automatically schedule a message instead of sending it immediately. In such cases, this field will be 0 and the relevant message will be unusable until it is actually sent.
     */
    message_id: number;
    /**
     * Unique identifier of a message thread or forum topic to which the message belongs; for supergroups and private chats only
     */
    message_thread_id?: number;
    /**
     * Information about the direct messages chat topic that contains the message
     */
    direct_messages_topic?: DirectMessagesTopic;
    /**
     * Sender of the message; may be empty for messages sent to channels. For backward compatibility, if the message was sent on behalf of a chat, the field contains a fake sender user in non-channel chats.
     */
    from?: User;
    /**
     * Sender of the message when sent on behalf of a chat. For example, the supergroup itself for messages sent by its anonymous administrators or a linked channel for messages automatically forwarded to the channel's discussion group. For backward compatibility, if the message was sent on behalf of a chat, the field _from_ contains a fake sender user in non-channel chats.
     */
    sender_chat?: Chat;
    /**
     * If the sender of the message boosted the chat, the number of boosts added by the user
     */
    sender_boost_count?: number;
    /**
     * The bot that actually sent the message on behalf of the business account. Available only for outgoing messages sent on behalf of the connected business account.
     */
    sender_business_bot?: User;
    /**
     * Tag or custom title of the sender of the message; for supergroups only
     */
    sender_tag?: string;
    /**
     * For ephemeral messages, the user who received the message
     */
    receiver_user?: User;
    /**
     * For ephemeral messages, identifier of the ephemeral message inside this chat. The identifier may be reused for another ephemeral message after the message is deleted or expires.
     */
    ephemeral_message_id?: number;
    /**
     * Date the message was sent in Unix time. It is always a positive number, representing a valid date.
     */
    date: number;
    /**
     * The unique identifier for the guest query. Use this identifier with the method {@link ApiMethods.answerGuestQuery | answerGuestQuery} to send a response message. If non-empty, the message belongs to the chat where the guest bot was summoned, which may not coincide with other existing bot chats sharing the same identifier.
     */
    guest_query_id?: string;
    /**
     * Unique identifier of the business connection from which the message was received. If non-empty, the message belongs to a chat of the corresponding business account that is independent from any potential bot chat which might share the same identifier.
     */
    business_connection_id?: string;
    /**
     * Chat the message belongs to
     */
    chat: Chat;
    /**
     * Information about the original message for forwarded messages
     */
    forward_origin?: MessageOrigin;
    /**
     * `true`, if the message is sent to a topic in a forum supergroup or a private chat with the bot
     */
    is_topic_message?: true;
    /**
     * `true`, if the message is a channel post that was automatically forwarded to the connected discussion group
     */
    is_automatic_forward?: true;
    /**
     * For replies in the same chat and message thread, the original message. Note that the {@link Message} object in this field will not contain further _reply_to_message_ fields even if it itself is a reply. If the message is a reply to an ephemeral message, then this field may be omitted.
     */
    reply_to_message?: Omit<Message, "reply_to_message">;
    /**
     * Information about the message that is being replied to, which may come from another chat or forum topic
     */
    external_reply?: ExternalReplyInfo;
    /**
     * For replies that quote part of the original message, the quoted part of the message
     */
    quote?: TextQuote;
    /**
     * For replies to a story, the original story
     */
    reply_to_story?: Story;
    /**
     * Identifier of the specific checklist task that is being replied to
     */
    reply_to_checklist_task_id?: number;
    /**
     * Persistent identifier of the specific poll option that is being replied to
     */
    reply_to_poll_option_id?: string;
    /**
     * Bot through which the message was sent
     */
    via_bot?: User;
    /**
     * For a message sent by a guest bot, this is the user whose original message triggered the bot's response
     */
    guest_bot_caller_user?: User;
    /**
     * For a message sent by a guest bot, this is the chat whose original message triggered the bot's response
     */
    guest_bot_caller_chat?: Chat;
    /**
     * Date the message was last edited in Unix time
     */
    edit_date?: number;
    /**
     * `true`, if the message can't be forwarded
     */
    has_protected_content?: true;
    /**
     * `true`, if the message was sent by an implicit action, for example, as an away or a greeting business message, or as a scheduled message
     */
    is_from_offline?: true;
    /**
     * `true`, if the message is a paid post. Note that such posts must not be deleted for 24 hours to receive the payment and can't be edited.
     */
    is_paid_post?: true;
    /**
     * The unique identifier inside this chat of a media message group this message belongs to
     */
    media_group_id?: string;
    /**
     * Signature of the post author for messages in channels, or the custom title of an anonymous group administrator
     */
    author_signature?: string;
    /**
     * The number of Telegram Stars that were paid by the sender of the message to send it
     */
    paid_star_count?: number;
    /**
     * For text messages, the actual UTF-8 text of the message
     */
    text?: string;
    /**
     * For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text
     */
    entities?: MessageEntity[];
    /**
     * Options used for link preview generation for the message, if it is a text message and link preview options were changed
     */
    link_preview_options?: LinkPreviewOptions;
    /**
     * Information about suggested post parameters if the message is a suggested post in a channel direct messages chat. If the message is an approved or declined suggested post, then it can't be edited.
     */
    suggested_post_info?: SuggestedPostInfo;
    /**
     * Unique identifier of the message effect added to the message
     */
    effect_id?: string;
    /**
     * Message is a rich formatted message
     */
    rich_message?: RichMessage;
    /**
     * Message is an animation, information about the animation. For backward compatibility, when this field is set, the _document_ field will also be set.
     */
    animation?: Animation;
    /**
     * Message is an audio file, information about the file
     */
    audio?: Audio;
    /**
     * Message is a general file, information about the file
     */
    document?: Document;
    /**
     * Message is a live photo, information about the live photo. For backward compatibility, when this field is set, the _photo_ field will also be set.
     */
    live_photo?: LivePhoto;
    /**
     * Message contains paid media; information about the paid media
     */
    paid_media?: PaidMediaInfo;
    /**
     * Message is a photo, available sizes of the photo
     */
    photo?: PhotoSize[];
    /**
     * Message is a sticker, information about the sticker
     */
    sticker?: Sticker;
    /**
     * Message is a forwarded story
     */
    story?: Story;
    /**
     * Message is a video, information about the video
     */
    video?: Video;
    /**
     * Message is a {@link https://telegram.org/blog/video-messages-and-telescope | video note}, information about the video message
     */
    video_note?: VideoNote;
    /**
     * Message is a voice message, information about the file
     */
    voice?: Voice;
    /**
     * Message is an HTML widget, information about the widget
     */
    widget?: Widget;
    /**
     * Caption for the animation, audio, document, live photo, paid media, photo, video, voice, or widget
     */
    caption?: string;
    /**
     * For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption
     */
    caption_entities?: MessageEntity[];
    /**
     * `true`, if the caption must be shown above the message media or the widget
     */
    show_caption_above_media?: true;
    /**
     * `true`, if the message media is covered by a spoiler animation
     */
    has_media_spoiler?: true;
    /**
     * Message is a checklist
     */
    checklist?: Checklist;
    /**
     * Message is a shared contact, information about the contact
     */
    contact?: Contact;
    /**
     * Message is a dice with random value
     */
    dice?: Dice;
    /**
     * Message is a game, information about the game. {@link https://core.telegram.org/bots/api#games | More about games »}
     */
    game?: Game;
    /**
     * Message is a native poll, information about the poll
     */
    poll?: Poll;
    /**
     * Message is a venue, information about the venue. For backward compatibility, when this field is set, the _location_ field will also be set.
     */
    venue?: Venue;
    /**
     * Message is a shared location, information about the location
     */
    location?: Location;
    /**
     * New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)
     */
    new_chat_members?: User[];
    /**
     * A member was removed from the group, information about them (this member may be the bot itself)
     */
    left_chat_member?: User;
    /**
     * Service message: chat owner has left
     */
    chat_owner_left?: ChatOwnerLeft;
    /**
     * Service message: chat owner has changed
     */
    chat_owner_changed?: ChatOwnerChanged;
    /**
     * A chat title was changed to this value
     */
    new_chat_title?: string;
    /**
     * A chat photo was changed to this value
     */
    new_chat_photo?: PhotoSize[];
    /**
     * Service message: the chat photo was deleted
     */
    delete_chat_photo?: true;
    /**
     * Service message: the group has been created
     */
    group_chat_created?: true;
    /**
     * Service message: the supergroup has been created. This field can't be received in a message coming through updates, because a bot can't be a member of a supergroup when it is created. It can only be found in reply_to_message if someone replies to the very first message in a directly created supergroup.
     */
    supergroup_chat_created?: true;
    /**
     * Service message: the channel has been created. This field can't be received in a message coming through updates, because a bot can't be a member of a channel when it is created. It can only be found in reply_to_message if someone replies to the very first message in a channel.
     */
    channel_chat_created?: true;
    /**
     * Service message: auto-delete timer settings changed in the chat
     */
    message_auto_delete_timer_changed?: MessageAutoDeleteTimerChanged;
    /**
     * The group has been migrated to a supergroup with the specified identifier.
     */
    migrate_to_chat_id?: number;
    /**
     * The supergroup has been migrated from a group with the specified identifier.
     */
    migrate_from_chat_id?: number;
    /**
     * Specified message was pinned. Note that the {@link Message} object in this field will not contain further _reply_to_message_ fields even if it itself is a reply.
     */
    pinned_message?: Omit<Message, "reply_to_message"> | InaccessibleMessage;
    /**
     * Message is an invoice for a {@link https://core.telegram.org/bots/api#payments | payment}, information about the invoice. {@link https://core.telegram.org/bots/api#payments | More about payments »}
     */
    invoice?: Invoice;
    /**
     * Message is a service message about a successful payment, information about the payment. {@link https://core.telegram.org/bots/api#payments | More about payments »}
     */
    successful_payment?: SuccessfulPayment;
    /**
     * Message is a service message about a refunded payment, information about the payment. {@link https://core.telegram.org/bots/api#payments | More about payments »}
     */
    refunded_payment?: RefundedPayment;
    /**
     * Service message: users were shared with the bot
     */
    users_shared?: UsersShared;
    /**
     * Service message: a chat was shared with the bot
     */
    chat_shared?: ChatShared;
    /**
     * Service message: a regular gift was sent or received
     */
    gift?: GiftInfo;
    /**
     * Service message: a unique gift was sent or received
     */
    unique_gift?: UniqueGiftInfo;
    /**
     * Service message: upgrade of a gift was purchased after the gift was sent
     */
    gift_upgrade_sent?: GiftInfo;
    /**
     * The domain name of the website on which the user has logged in. {@link https://core.telegram.org/widgets/login | More about Telegram Login »}
     */
    connected_website?: string;
    /**
     * Service message: the user allowed the bot to write messages after adding it to the attachment or side menu, launching a Web App from a link, or accepting an explicit request from a Web App sent by the method {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | requestWriteAccess}, or the user was invited to the private chat with the bot by the owner of the bot
     */
    write_access_allowed?: WriteAccessAllowed;
    /**
     * Telegram Passport data
     */
    passport_data?: PassportData;
    /**
     * Service message: a user in the chat triggered another user's proximity alert while sharing Live Location
     */
    proximity_alert_triggered?: ProximityAlertTriggered;
    /**
     * Service message: user boosted the chat
     */
    boost_added?: ChatBoostAdded;
    /**
     * Service message: chat background set
     */
    chat_background_set?: ChatBackground;
    /**
     * Service message: some tasks in a checklist were marked as done or not done
     */
    checklist_tasks_done?: ChecklistTasksDone;
    /**
     * Service message: tasks were added to a checklist
     */
    checklist_tasks_added?: ChecklistTasksAdded;
    /**
     * Service message: chat or bot added to a {@link Community}
     */
    community_chat_added?: CommunityChatAdded;
    /**
     * Service message: chat was joined by a user from a {@link Community}
     */
    community_chat_joined?: CommunityChatJoined;
    /**
     * Service message: chat or bot removed from a {@link Community}
     */
    community_chat_removed?: CommunityChatRemoved;
    /**
     * Service message: the price for paid messages in the corresponding direct messages chat of a channel has changed
     */
    direct_message_price_changed?: DirectMessagePriceChanged;
    /**
     * Service message: forum topic created
     */
    forum_topic_created?: ForumTopicCreated;
    /**
     * Service message: forum topic edited
     */
    forum_topic_edited?: ForumTopicEdited;
    /**
     * Service message: forum topic closed
     */
    forum_topic_closed?: ForumTopicClosed;
    /**
     * Service message: forum topic reopened
     */
    forum_topic_reopened?: ForumTopicReopened;
    /**
     * Service message: the 'General' forum topic hidden
     */
    general_forum_topic_hidden?: GeneralForumTopicHidden;
    /**
     * Service message: the 'General' forum topic unhidden
     */
    general_forum_topic_unhidden?: GeneralForumTopicUnhidden;
    /**
     * Service message: a scheduled giveaway was created
     */
    giveaway_created?: GiveawayCreated;
    /**
     * The message is a scheduled giveaway message
     */
    giveaway?: Giveaway;
    /**
     * A giveaway with public winners was completed
     */
    giveaway_winners?: GiveawayWinners;
    /**
     * Service message: a giveaway without public winners was completed
     */
    giveaway_completed?: GiveawayCompleted;
    /**
     * Service message: user created a bot that will be managed by the current bot
     */
    managed_bot_created?: ManagedBotCreated;
    /**
     * Service message: the price for paid messages has changed in the chat
     */
    paid_message_price_changed?: PaidMessagePriceChanged;
    /**
     * Service message: the sender of the message used a link of the other user, which allows sending messages to the user without paying Telegram Stars
     */
    paid_messages_waived?: PaidMessagesWaived;
    /**
     * Service message: answer option was added to a poll
     */
    poll_option_added?: PollOptionAdded;
    /**
     * Service message: answer option was deleted from a poll
     */
    poll_option_deleted?: PollOptionDeleted;
    /**
     * Service message: a suggested post was approved
     */
    suggested_post_approved?: SuggestedPostApproved;
    /**
     * Service message: approval of a suggested post has failed
     */
    suggested_post_approval_failed?: SuggestedPostApprovalFailed;
    /**
     * Service message: a suggested post was declined
     */
    suggested_post_declined?: SuggestedPostDeclined;
    /**
     * Service message: payment for a suggested post was received
     */
    suggested_post_paid?: SuggestedPostPaid;
    /**
     * Service message: payment for a suggested post was refunded
     */
    suggested_post_refunded?: SuggestedPostRefunded;
    /**
     * Service message: a transfer with a TON wallet
     */
    ton_wallet_transfer?: TonWalletTransfer;
    /**
     * Service message: video chat scheduled
     */
    video_chat_scheduled?: VideoChatScheduled;
    /**
     * Service message: video chat started
     */
    video_chat_started?: VideoChatStarted;
    /**
     * Service message: video chat ended
     */
    video_chat_ended?: VideoChatEnded;
    /**
     * Service message: new participants invited to a video chat
     */
    video_chat_participants_invited?: VideoChatParticipantsInvited;
    /**
     * Service message: data sent by a Web App
     */
    web_app_data?: WebAppData;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message. `login_url` buttons are represented as ordinary `url` buttons.
     */
    reply_markup?: InlineKeyboardMarkup;
}
/**
 * This object represents a unique message identifier.
 *
 * @see {@link https://core.telegram.org/bots/api#messageid}
 */
export interface MessageId {
    /**
     * Unique message identifier. In specific instances (e.g., a message containing a video sent to a big chat), the server might automatically schedule a message instead of sending it immediately. In such cases, this field will be 0 and the relevant message will be unusable until it is actually sent.
     */
    message_id: number;
}
/**
 * This object describes a message that was deleted or is otherwise inaccessible to the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#inaccessiblemessage}
 */
export interface InaccessibleMessage extends
    Omit<
        // TypeScript cannot discriminate union types based on `0` and `number` so
        // we work around this by including all other properties here. This mostly
        // negates the benefit of having this interface in the first place, but not
        // extending Message is not very ergonomic to use. If you have a better idea
        // how to model this, please let us know!
        Message,
        "chat" | "message_id" | "date"
    > {
    /**
     * Chat the message belonged to
     */
    chat: Chat;
    /**
     * Unique message identifier inside the chat
     */
    message_id: number;
    /**
     * Always 0. The field can be used to differentiate regular and inaccessible messages.
     */
    date: 0;
}
/**
 * This object describes a message that can be inaccessible to the bot. It can be one of
 *
 * - {@link Message}
 * - {@link InaccessibleMessage}
 *
 * @see {@link https://core.telegram.org/bots/api#maybeinaccessiblemessage}
 */
export type MaybeInaccessibleMessage =
    | Message
    | InaccessibleMessage;
/**
 * This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.
 *
 * @see {@link https://core.telegram.org/bots/api#messageentity}
 */
export type MessageEntity =
    | MessageEntity.Mention
    | MessageEntity.Hashtag
    | MessageEntity.Cashtag
    | MessageEntity.BotCommand
    | MessageEntity.Url
    | MessageEntity.Email
    | MessageEntity.PhoneNumber
    | MessageEntity.BankCardNumber
    | MessageEntity.TonAddress
    | MessageEntity.Bold
    | MessageEntity.Italic
    | MessageEntity.Underline
    | MessageEntity.Strikethrough
    | MessageEntity.Spoiler
    | MessageEntity.Blockquote
    | MessageEntity.ExpandableBlockquote
    | MessageEntity.Code
    | MessageEntity.Pre
    | MessageEntity.TextLink
    | MessageEntity.TextMention
    | MessageEntity.CustomEmoji
    | MessageEntity.DateTime;
export declare namespace MessageEntity {
    export interface Mention {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "mention";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Hashtag {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "hashtag";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Cashtag {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "cashtag";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface BotCommand {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "bot_command";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Url {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "url";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Email {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "email";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface PhoneNumber {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "phone_number";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface BankCardNumber {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "bank_card_number";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface TonAddress {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "ton_address";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Bold {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "bold";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Italic {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "italic";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Underline {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "underline";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Strikethrough {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "strikethrough";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Spoiler {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "spoiler";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Blockquote {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "blockquote";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface ExpandableBlockquote {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "expandable_blockquote";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Code {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "code";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
    }
    export interface Pre {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "pre";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
        /**
         * For “pre” only, the programming language of the entity text
         */
        language?: string;
    }
    export interface TextLink {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "text_link";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
        /**
         * For “text_link” only, URL that will be opened after the user taps on the text
         */
        url: string;
    }
    export interface TextMention {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "text_mention";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
        /**
         * For “text_mention” only, the mentioned user
         */
        user: User;
    }
    export interface CustomEmoji {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "custom_emoji";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
        /**
         * For “custom_emoji” only, unique identifier of the custom emoji. Use {@link ApiMethods.getCustomEmojiStickers | getCustomEmojiStickers} to get full information about the sticker.
         */
        custom_emoji_id: string;
    }
    export interface DateTime {
        /**
         * Type of the entity. Currently, can be “mention” (`@username`), “hashtag” (`#hashtag` or `#hashtag@chatusername`), “cashtag” (`$USD` or `$USD@chatusername`), “bot_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone_number” (`+1-212-555-0123`), “bank_card_number” (bank card number), “ton_address” (address in the TON blockchain), “bold” (**bold text**), “italic” (_italic text_), “underline” (underlined text), “strikethrough” (strikethrough text), “spoiler” (spoiler message), “blockquote” (block quotation), “expandable_blockquote” (collapsed-by-default block quotation), “code” (monowidth string), “pre” (monowidth block), “text_link” (for clickable text URLs), “text_mention” (for users {@link https://telegram.org/blog/edit#new-mentions | without usernames}), “custom_emoji” (for inline custom emoji stickers), or “date_time” (for formatted date and time).
         */
        type: "date_time";
        /**
         * Offset in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units} to the start of the entity
         */
        offset: number;
        /**
         * Length of the entity in {@link https://core.telegram.org/api/entities#entity-length | UTF-16 code units}
         */
        length: number;
        /**
         * For “date_time” only, the Unix time associated with the entity
         */
        unix_time: number;
        /**
         * For “date_time” only, the string that defines the formatting of the date and time. See {@link https://core.telegram.org/bots/api#date-time-entity-formatting | date-time entity formatting} for more details.
         */
        date_time_format: "r" | `${"w" | ""}${"d" | "D" | ""}${"t" | "T" | ""}`;
    }
}
/**
 * This object contains information about the quoted part of a message that is replied to by the given message.
 *
 * @see {@link https://core.telegram.org/bots/api#textquote}
 */
export interface TextQuote {
    /**
     * Text of the quoted part of a message that is replied to by the given message; may be empty if the quote was chosen from a rich message
     */
    text: string;
    /**
     * Special entities that appear in the quote. Currently, only _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom_emoji_, and _date_time_ entities are kept in quotes.
     */
    entities?: MessageEntity[];
    /**
     * Rich text of the quote if it was chosen from a {@link RichMessage | rich message}. May contain only plain text, {@link RichTextBold}, {@link RichTextItalic}, {@link RichTextUnderline}, {@link RichTextStrikethrough}, {@link RichTextSpoiler}, {@link RichTextSubscript}, {@link RichTextSuperscript}, {@link RichTextDateTime}, {@link RichTextCustomEmoji}, {@link RichTextMathematicalExpression}, and arrays of them.
     */
    rich_texts?: RichText[];
    /**
     * Approximate quote position in the original message in UTF-16 code units as specified by the sender. For quotes from rich messages, it is the position in the text formed by joining plain texts of all quotable texts of the message, separated by line feeds.
     */
    position: number;
    /**
     * `true`, if the quote was chosen manually by the message sender. Otherwise, the quote was added automatically by the server.
     */
    is_manual?: true;
}
/**
 * This object contains information about a message that is being replied to, which may come from another chat or forum topic.
 *
 * @see {@link https://core.telegram.org/bots/api#externalreplyinfo}
 */
export interface ExternalReplyInfo {
    /**
     * Origin of the message replied to by the given message
     */
    origin: MessageOrigin;
    /**
     * Chat the original message belongs to. Available only if the chat is a supergroup or a channel.
     */
    chat?: Chat;
    /**
     * Unique message identifier inside the original chat. Available only if the original chat is a supergroup or a channel.
     */
    message_id?: number;
    /**
     * Options used for link preview generation for the original message, if it is a text message
     */
    link_preview_options?: LinkPreviewOptions;
    /**
     * Message is an animation, information about the animation
     */
    animation?: Animation;
    /**
     * Message is an audio file, information about the file
     */
    audio?: Audio;
    /**
     * Message is a general file, information about the file
     */
    document?: Document;
    /**
     * Message is a live photo, information about the live photo
     */
    live_photo?: LivePhoto;
    /**
     * Message contains paid media; information about the paid media
     */
    paid_media?: PaidMediaInfo;
    /**
     * Message is a photo, available sizes of the photo
     */
    photo?: PhotoSize[];
    /**
     * Message is a sticker, information about the sticker
     */
    sticker?: Sticker;
    /**
     * Message is a forwarded story
     */
    story?: Story;
    /**
     * Message is a video, information about the video
     */
    video?: Video;
    /**
     * Message is a {@link https://telegram.org/blog/video-messages-and-telescope | video note}, information about the video message
     */
    video_note?: VideoNote;
    /**
     * Message is a voice message, information about the file
     */
    voice?: Voice;
    /**
     * Message is an HTML widget, information about the widget
     */
    widget?: Widget;
    /**
     * `true`, if the message media is covered by a spoiler animation
     */
    has_media_spoiler?: true;
    /**
     * Message is a checklist
     */
    checklist?: Checklist;
    /**
     * Message is a shared contact, information about the contact
     */
    contact?: Contact;
    /**
     * Message is a dice with random value
     */
    dice?: Dice;
    /**
     * Message is a game, information about the game. {@link https://core.telegram.org/bots/api#games | More about games »}
     */
    game?: Game;
    /**
     * Message is a scheduled giveaway, information about the giveaway
     */
    giveaway?: Giveaway;
    /**
     * A giveaway with public winners was completed
     */
    giveaway_winners?: GiveawayWinners;
    /**
     * Message is an invoice for a {@link https://core.telegram.org/bots/api#payments | payment}, information about the invoice. {@link https://core.telegram.org/bots/api#payments | More about payments »}
     */
    invoice?: Invoice;
    /**
     * Message is a shared location, information about the location
     */
    location?: Location;
    /**
     * Message is a native poll, information about the poll
     */
    poll?: Poll;
    /**
     * Message is a venue, information about the venue
     */
    venue?: Venue;
}
/**
 * Describes reply parameters for the message that is being sent.
 *
 * @see {@link https://core.telegram.org/bots/api#replyparameters}
 */
export interface ReplyParameters {
    /**
     * Identifier of the message that will be replied to in the current chat, or in the chat _chat_id_ if it is specified. Required if _ephemeral_message_id_ isn't specified.
     */
    message_id?: number;
    /**
     * If the message to be replied to is from a different chat, unique identifier for the chat or username of the bot, supergroup, or channel in the format `@username`. Not supported for messages sent on behalf of a business account, messages from channel direct messages chats and ephemeral messages.
     */
    chat_id?: number | string;
    /**
     * Identifier of the incoming ephemeral message that will be replied to in the current chat. A reply to an ephemeral message must itself be an ephemeral message. An ephemeral message may only be replied to within 15 seconds of being sent. Required if _message_id_ isn't specified.
     */
    ephemeral_message_id?: number;
    /**
     * Pass `true` if the message should be sent even if the specified message to be replied to is not found. Always `false` for replies in another chat or forum topic, and sent ephemeral messages. Always `true` for messages sent on behalf of a business account.
     */
    allow_sending_without_reply?: boolean;
    /**
     * Quoted part of the message to be replied to; 0-1024 characters after entities parsing. The quote must be an exact substring of the message to be replied to, including _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom_emoji_, and _date_time_ entities. The message will fail to send if the quote isn't found in the original message. Ignored for ephemeral messages.
     */
    quote?: string;
    /**
     * Mode for parsing entities in the quote. See {@link ParseMode | formatting options} for more details.
     */
    quote_parse_mode?: ParseMode;
    /**
     * A list of special entities that appear in the quote. It can be specified instead of _quote_parse_mode_.
     */
    quote_entities?: MessageEntity[];
    /**
     * A list of quoted parts of the {@link RichMessage | rich message} to be replied to. Must contain one element for each quoted text of the message in the order of their appearance. Each of the following is a separate quoted text: the text of a paragraph, a heading, a preformatted block, a footer, or a mathematical expression; the text and the credit of a block quotation or a pull quotation; the summary of a details block; the caption and each cell of a table; the text and the credit of a caption of a media block, a collage, a slideshow, or a map. Texts of blocks nested in lists, block quotations, details, collages, and slideshows are separate quoted texts too. The first and the last elements can contain only a part of the corresponding text; all other elements must contain the whole text. Formatting of the quoted parts must be kept, and rich texts must be nested in the same way as in the message received from the server. Mathematical expressions must be quoted entirely. Buttons in {@link RichBlockButtons}, anchors and dividers can't be quoted. Up to 32 quoted texts with a total length of up to 1024 characters can be specified. Only plain text, {@link RichTextBold}, {@link RichTextItalic}, {@link RichTextUnderline}, {@link RichTextStrikethrough}, {@link RichTextSpoiler}, {@link RichTextSubscript}, {@link RichTextSuperscript}, {@link RichTextDateTime}, {@link RichTextCustomEmoji}, {@link RichTextMathematicalExpression}, and arrays of them are kept in the quote; other rich text types are replaced with their text. If non-empty, then _quote_, _quote_parse_mode_ and _quote_entities_ are ignored.
     */
    quote_rich_texts?: RichText[];
    /**
     * Position of the quote in the original message in UTF-16 code units. For quotes from rich messages, it is the position in the text formed by joining plain texts of all quotable texts of the message, separated by line feeds.
     */
    quote_position?: number;
    /**
     * Identifier of the specific checklist task to be replied to
     */
    checklist_task_id?: number;
    /**
     * Persistent identifier of the specific poll option to be replied to
     */
    poll_option_id?: string;
}
/**
 * Describes the parameters of an ephemeral message to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#ephemeralmessageparameters}
 */
export interface EphemeralMessageParameters {
    /**
     * Identifier of the user who will receive the message; required unless the message is sent as an ephemeral reply to a callback query. If omitted, then the parameter _chat_id_ of the method is ignored. If specified together with _callback_query_id_, then it must be the identifier of the user who pressed the button. Must be omitted for messages sent in chats where the bot isn't a member, unless the message is a reply to an ephemeral message. It is not guaranteed that the user will receive the message, especially if they are offline. See {@link https://core.telegram.org/bots/api#ephemeral-messages-and-commands | here} for more details.
     */
    receiver_user_id?: number;
    /**
     * Identifier of the callback query which triggered the message, if any. If specified and _receiver_user_id_ is omitted, then the message is sent as an ephemeral reply to the callback query and will be shown only to the user who pressed the button. Ephemeral replies can't be sent to callback queries from messages in channel direct messages chats. The bot must still answer the callback query using {@link ApiMethods.answerCallbackQuery | answerCallbackQuery}.
     */
    callback_query_id?: string;
    /**
     * Pass `true` if the ephemeral message must be shown in place of the original message. Must be `false` for callback queries from ephemeral messages, which must be edited using regular _editEphemeralMessage…_ methods.
     */
    replace_callback_query_message?: boolean;
}
/**
 * This object describes the origin of a message. It can be one of
 *
 * - {@link MessageOriginUser}
 * - {@link MessageOriginHiddenUser}
 * - {@link MessageOriginChat}
 * - {@link MessageOriginChannel}
 *
 * @see {@link https://core.telegram.org/bots/api#messageorigin}
 */
export type MessageOrigin =
    | MessageOriginUser
    | MessageOriginHiddenUser
    | MessageOriginChat
    | MessageOriginChannel;
/**
 * The message was originally sent by a known user.
 *
 * @see {@link https://core.telegram.org/bots/api#messageoriginuser}
 */
export interface MessageOriginUser {
    /**
     * Type of the message origin, always “user”
     */
    type: "user";
    /**
     * Date the message was sent originally in Unix time
     */
    date: number;
    /**
     * User that sent the message originally
     */
    sender_user: User;
}
/**
 * The message was originally sent by an unknown user.
 *
 * @see {@link https://core.telegram.org/bots/api#messageoriginhiddenuser}
 */
export interface MessageOriginHiddenUser {
    /**
     * Type of the message origin, always “hidden_user”
     */
    type: "hidden_user";
    /**
     * Date the message was sent originally in Unix time
     */
    date: number;
    /**
     * Name of the user that sent the message originally
     */
    sender_user_name: string;
}
/**
 * The message was originally sent on behalf of a chat to a group chat.
 *
 * @see {@link https://core.telegram.org/bots/api#messageoriginchat}
 */
export interface MessageOriginChat {
    /**
     * Type of the message origin, always “chat”
     */
    type: "chat";
    /**
     * Date the message was sent originally in Unix time
     */
    date: number;
    /**
     * Chat that sent the message originally
     */
    sender_chat: Chat;
    /**
     * For messages originally sent by an anonymous chat administrator, original message author signature
     */
    author_signature?: string;
}
/**
 * The message was originally sent to a channel chat.
 *
 * @see {@link https://core.telegram.org/bots/api#messageoriginchannel}
 */
export interface MessageOriginChannel {
    /**
     * Type of the message origin, always “channel”
     */
    type: "channel";
    /**
     * Date the message was sent originally in Unix time
     */
    date: number;
    /**
     * Channel chat to which the message was originally sent
     */
    chat: Chat.Channel;
    /**
     * Unique message identifier inside the chat
     */
    message_id: number;
    /**
     * Signature of the original post author
     */
    author_signature?: string;
}
/**
 * This object represents one size of a photo or a {@link Document | file} / {@link Sticker | sticker} thumbnail.
 *
 * @see {@link https://core.telegram.org/bots/api#photosize}
 */
export interface PhotoSize {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Photo width
     */
    width: number;
    /**
     * Photo height
     */
    height: number;
    /**
     * File size in bytes
     */
    file_size?: number;
}
/**
 * This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).
 *
 * @see {@link https://core.telegram.org/bots/api#animation}
 */
export interface Animation {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Video width as defined by the sender
     */
    width: number;
    /**
     * Video height as defined by the sender
     */
    height: number;
    /**
     * Duration of the video in seconds as defined by the sender
     */
    duration: number;
    /**
     * Animation thumbnail as defined by the sender
     */
    thumbnail?: PhotoSize;
    /**
     * Original animation filename as defined by the sender
     */
    file_name?: string;
    /**
     * MIME type of the file as defined by the sender
     */
    mime_type?: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
}
/**
 * This object represents an audio file to be treated as music by the Telegram clients.
 *
 * @see {@link https://core.telegram.org/bots/api#audio}
 */
export interface Audio {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Duration of the audio in seconds as defined by the sender
     */
    duration: number;
    /**
     * Performer of the audio as defined by the sender or by audio tags
     */
    performer?: string;
    /**
     * Title of the audio as defined by the sender or by audio tags
     */
    title?: string;
    /**
     * Original filename as defined by the sender
     */
    file_name?: string;
    /**
     * MIME type of the file as defined by the sender
     */
    mime_type?: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
    /**
     * Thumbnail of the album cover to which the music file belongs
     */
    thumbnail?: PhotoSize;
}
/**
 * This object represents a general file (as opposed to {@link PhotoSize | photos}, {@link Voice | voice messages} and {@link Audio | audio files}).
 *
 * @see {@link https://core.telegram.org/bots/api#document}
 */
export interface Document {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Document thumbnail as defined by the sender
     */
    thumbnail?: PhotoSize;
    /**
     * Original filename as defined by the sender
     */
    file_name?: string;
    /**
     * MIME type of the file as defined by the sender
     */
    mime_type?: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
}
/**
 * This object represents a live photo.
 *
 * @see {@link https://core.telegram.org/bots/api#livephoto}
 */
export interface LivePhoto {
    /**
     * Available sizes of the corresponding static photo
     */
    photo?: PhotoSize[];
    /**
     * Identifier for the video file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for the video file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Video width as defined by the sender
     */
    width: number;
    /**
     * Video height as defined by the sender
     */
    height: number;
    /**
     * Duration of the video in seconds as defined by the sender
     */
    duration: number;
    /**
     * MIME type of the file as defined by the sender
     */
    mime_type?: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
}
/**
 * This object represents a story.
 *
 * @see {@link https://core.telegram.org/bots/api#story}
 */
export interface Story {
    /**
     * Chat that posted the story
     */
    chat: Chat;
    /**
     * Unique identifier for the story in the chat
     */
    id: number;
}
/**
 * This object represents a video file of a specific quality.
 *
 * @see {@link https://core.telegram.org/bots/api#videoquality}
 */
export interface VideoQuality {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Video width
     */
    width: number;
    /**
     * Video height
     */
    height: number;
    /**
     * Codec that was used to encode the video, for example, “h264”, “h265”, or “av01”
     */
    codec: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
}
/**
 * This object represents a video file.
 *
 * @see {@link https://core.telegram.org/bots/api#video}
 */
export interface Video {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Video width as defined by the sender
     */
    width: number;
    /**
     * Video height as defined by the sender
     */
    height: number;
    /**
     * Duration of the video in seconds as defined by the sender
     */
    duration: number;
    /**
     * Video thumbnail
     */
    thumbnail?: PhotoSize;
    /**
     * Available sizes of the cover of the video in the message
     */
    cover?: PhotoSize[];
    /**
     * Timestamp in seconds from which the video will play in the message
     */
    start_timestamp?: number;
    /**
     * List of available qualities of the video
     */
    qualities?: VideoQuality[];
    /**
     * Original filename as defined by the sender
     */
    file_name?: string;
    /**
     * MIME type of the file as defined by the sender
     */
    mime_type?: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
}
/**
 * This object represents a {@link https://telegram.org/blog/video-messages-and-telescope | video message}.
 *
 * @see {@link https://core.telegram.org/bots/api#videonote}
 */
export interface VideoNote {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Video width and height (diameter of the video message) as defined by the sender
     */
    length: number;
    /**
     * Duration of the video in seconds as defined by the sender
     */
    duration: number;
    /**
     * Video thumbnail
     */
    thumbnail?: PhotoSize;
    /**
     * File size in bytes
     */
    file_size?: number;
}
/**
 * This object represents a voice note.
 *
 * @see {@link https://core.telegram.org/bots/api#voice}
 */
export interface Voice {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Duration of the audio in seconds as defined by the sender
     */
    duration: number;
    /**
     * MIME type of the file as defined by the sender
     */
    mime_type?: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
}
/**
 * This object describes an {@link https://core.telegram.org/bots/widgets | HTML widget}.
 *
 * @see {@link https://core.telegram.org/bots/api#widget}
 */
export interface Widget {
    /**
     * Unique identifier of the shared widget, which can be used to send the widget again using the method {@link ApiMethods.sendSharedWidget | sendSharedWidget}; omitted if the widget isn't shared
     */
    id?: string;
    /**
     * Width of the widget in logical pixels; omitted if the widget must occupy the whole width of the message bubble
     */
    width?: number;
    /**
     * Height of the widget in logical pixels; omitted if the height of the widget isn't fixed
     */
    height?: number;
    /**
     * HTML code of the widget
     */
    html: string;
    /**
     * Public data of the widget, which is available wherever the widget is shown. All messages with a shared widget have the same public data.
     */
    public_data?: string;
    /**
     * Data of the widget, which is specific to the message
     */
    chat_data?: string;
}
/**
 * Describes the paid media added to a message.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmediainfo}
 */
export interface PaidMediaInfo {
    /**
     * The number of Telegram Stars that must be paid to buy access to the media
     */
    star_count: number;
    /**
     * Information about the paid media
     */
    paid_media: PaidMedia[];
}
/**
 * This object describes paid media. Currently, it can be one of
 *
 * - {@link PaidMediaLivePhoto}
 * - {@link PaidMediaPhoto}
 * - {@link PaidMediaPreview}
 * - {@link PaidMediaVideo}
 *
 * @see {@link https://core.telegram.org/bots/api#paidmedia}
 */
export type PaidMedia =
    | PaidMediaLivePhoto
    | PaidMediaPhoto
    | PaidMediaPreview
    | PaidMediaVideo;
/**
 * The paid media is a {@link LivePhoto | live photo}.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmedialivephoto}
 */
export interface PaidMediaLivePhoto {
    /**
     * Type of the paid media, always “live_photo”
     */
    type: "live_photo";
    /**
     * The photo
     */
    live_photo: LivePhoto;
}
/**
 * The paid media is a photo.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmediaphoto}
 */
export interface PaidMediaPhoto {
    /**
     * Type of the paid media, always “photo”
     */
    type: "photo";
    /**
     * The photo
     */
    photo: PhotoSize[];
}
/**
 * The paid media isn't available before the payment.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmediapreview}
 */
export interface PaidMediaPreview {
    /**
     * Type of the paid media, always “preview”
     */
    type: "preview";
    /**
     * Media width as defined by the sender
     */
    width?: number;
    /**
     * Media height as defined by the sender
     */
    height?: number;
    /**
     * Duration of the media in seconds as defined by the sender
     */
    duration?: number;
}
/**
 * The paid media is a video.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmediavideo}
 */
export interface PaidMediaVideo {
    /**
     * Type of the paid media, always “video”
     */
    type: "video";
    /**
     * The video
     */
    video: Video;
}
/**
 * This object represents a phone contact.
 *
 * @see {@link https://core.telegram.org/bots/api#contact}
 */
export interface Contact {
    /**
     * Contact's phone number
     */
    phone_number: string;
    /**
     * Contact's first name
     */
    first_name: string;
    /**
     * Contact's last name
     */
    last_name?: string;
    /**
     * Contact's user identifier in Telegram.
     */
    user_id?: number;
    /**
     * Additional data about the contact in the form of a {@link https://en.wikipedia.org/wiki/VCard | vCard}
     */
    vcard?: string;
}
/**
 * This object represents an animated emoji that displays a random value.
 *
 * @see {@link https://core.telegram.org/bots/api#dice}
 */
export interface Dice {
    /**
     * Emoji on which the dice throw animation is based
     */
    emoji: string;
    /**
     * Value of the dice, 1-6 for “🎲”, “🎯” and “🎳” base emoji, 1-5 for “🏀” and “⚽” base emoji, 1-64 for “🎰” base emoji
     */
    value: number;
}
/**
 * Represents an HTTP link.
 *
 * @see {@link https://core.telegram.org/bots/api#link}
 */
export interface Link {
    /**
     * URL of the link
     */
    url: string;
}
/**
 * At most **one** of the optional fields can be present in any given object.
 *
 * @see {@link https://core.telegram.org/bots/api#pollmedia}
 */
export interface PollMedia {
    /**
     * Media is an animation, information about the animation
     */
    animation?: Animation;
    /**
     * Media is an audio file, information about the file; currently, can't be received in a poll option
     */
    audio?: Audio;
    /**
     * Media is a general file, information about the file; currently, can't be received in a poll option
     */
    document?: Document;
    /**
     * The HTTP link attached to the poll option
     */
    link?: Link;
    /**
     * Media is a live photo, information about the live photo
     */
    live_photo?: LivePhoto;
    /**
     * Media is a shared location, information about the location
     */
    location?: Location;
    /**
     * Media is a photo, available sizes of the photo
     */
    photo?: PhotoSize[];
    /**
     * Media is a sticker, information about the sticker; currently, for poll options only
     */
    sticker?: Sticker;
    /**
     * Media is a venue, information about the venue
     */
    venue?: Venue;
    /**
     * Media is a video, information about the video
     */
    video?: Video;
}
/**
 * This object represents the content of a poll description or a quiz explanation to be sent. It should be one of
 *
 * - {@link InputMediaAnimation}
 * - {@link InputMediaAudio}
 * - {@link InputMediaDocument}
 * - {@link InputMediaLivePhoto}
 * - {@link InputMediaLocation}
 * - {@link InputMediaPhoto}
 * - {@link InputMediaVenue}
 * - {@link InputMediaVideo}
 *
 * @see {@link https://core.telegram.org/bots/api#inputpollmedia}
 */
export type InputPollMedia =
    | InputMediaAnimation
    | InputMediaAudio
    | InputMediaDocument
    | InputMediaLivePhoto
    | InputMediaLocation
    | InputMediaPhoto
    | InputMediaVenue
    | InputMediaVideo;
/**
 * This object represents the content of a poll option to be sent. It should be one of
 *
 * - {@link InputMediaAnimation}
 * - {@link InputMediaLink}
 * - {@link InputMediaLivePhoto}
 * - {@link InputMediaLocation}
 * - {@link InputMediaPhoto}
 * - {@link InputMediaSticker}
 * - {@link InputMediaVenue}
 * - {@link InputMediaVideo}
 *
 * @see {@link https://core.telegram.org/bots/api#inputpolloptionmedia}
 */
export type InputPollOptionMedia =
    | InputMediaAnimation
    | InputMediaLink
    | InputMediaLivePhoto
    | InputMediaLocation
    | InputMediaPhoto
    | InputMediaSticker
    | InputMediaVenue
    | InputMediaVideo;
/**
 * This object contains information about one answer option in a poll.
 *
 * @see {@link https://core.telegram.org/bots/api#polloption}
 */
export interface PollOption {
    /**
     * Unique identifier of the option, persistent on option addition and deletion
     */
    persistent_id: string;
    /**
     * Option text, 1-100 characters
     */
    text: string;
    /**
     * Special entities that appear in the option _text_. Currently, only custom emoji entities are allowed in poll option texts
     */
    text_entities?: MessageEntity[];
    /**
     * Media added to the poll option
     */
    media?: PollMedia;
    /**
     * Number of users who voted for this option; may be 0 if unknown
     */
    voter_count: number;
    /**
     * User who added the option; omitted if the option wasn't added by a user after poll creation
     */
    added_by_user?: User;
    /**
     * Chat that added the option; omitted if the option wasn't added by a chat after poll creation
     */
    added_by_chat?: Chat;
    /**
     * Point in time (Unix timestamp) when the option was added; omitted if the option existed in the original poll
     */
    addition_date?: number;
}
/**
 * This object contains information about one answer option in a poll to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputpolloption}
 */
export interface InputPollOption {
    /**
     * Option text, 1-100 characters
     */
    text: string;
    /**
     * Mode for parsing entities in the text. See {@link ParseMode | formatting options} for more details. Currently, only custom emoji entities are allowed.
     */
    text_parse_mode?: ParseMode;
    /**
     * A list of special entities that appear in the poll option text. It can be specified instead of _text_parse_mode_.
     */
    text_entities?: MessageEntity[];
    /**
     * Media added to the poll option
     */
    media?: InputPollOptionMedia;
}
/**
 * This object represents an answer of a user in a non-anonymous poll.
 *
 * @see {@link https://core.telegram.org/bots/api#pollanswer}
 */
export interface PollAnswer {
    /**
     * Unique poll identifier
     */
    poll_id: string;
    /**
     * The chat that changed the answer to the poll, if the voter is anonymous
     */
    voter_chat?: Chat;
    /**
     * The user that changed the answer to the poll, if the voter isn't anonymous
     */
    user?: User;
    /**
     * 0-based identifiers of chosen answer options. May be empty if the vote was retracted.
     */
    option_ids: number[];
    /**
     * Persistent identifiers of the chosen answer options. May be empty if the vote was retracted.
     */
    option_persistent_ids: string[];
}
/**
 * This object contains information about a poll.
 *
 * @see {@link https://core.telegram.org/bots/api#poll}
 */
export interface Poll {
    /**
     * Unique poll identifier
     */
    id: string;
    /**
     * Poll question, 1-300 characters
     */
    question: string;
    /**
     * Special entities that appear in the _question_. Currently, only custom emoji entities are allowed in poll questions
     */
    question_entities?: MessageEntity[];
    /**
     * List of poll options
     */
    options: PollOption[];
    /**
     * Total number of users that voted in the poll
     */
    total_voter_count: number;
    /**
     * `true`, if the poll is closed
     */
    is_closed: boolean;
    /**
     * `true`, if the poll is anonymous
     */
    is_anonymous: boolean;
    /**
     * Poll type, currently can be “regular” or “quiz”
     */
    type: "regular" | "quiz";
    /**
     * `true`, if the poll allows multiple answers
     */
    allows_multiple_answers: boolean;
    /**
     * `true`, if the poll allows changing the chosen answer options
     */
    allows_revoting: boolean;
    /**
     * `true`, if voting is limited to users who have been members of the chat where the poll was originally sent for more than 24 hours
     */
    members_only: boolean;
    /**
     * A list of two-letter {@link https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 | ISO 3166-1 alpha-2} country codes indicating the countries from which users can vote in the poll. The country code “FT” is used for users with anonymous numbers. If omitted, then users from any country can participate in the poll.
     */
    country_codes?: string[];
    /**
     * Array of 0-based identifiers of the correct answer options. Available only for polls in quiz mode which are closed or were sent (not forwarded) by the bot or to the private chat with the bot.
     */
    correct_option_ids?: number[];
    /**
     * Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters
     */
    explanation?: string;
    /**
     * Special entities like usernames, URLs, bot commands, etc. that appear in the _explanation_
     */
    explanation_entities?: MessageEntity[];
    /**
     * Media added to the quiz explanation
     */
    explanation_media?: PollMedia;
    /**
     * Amount of time in seconds the poll will be active after creation
     */
    open_period?: number;
    /**
     * Point in time (Unix timestamp) when the poll will be automatically closed
     */
    close_date?: number;
    /**
     * Description of the poll; for polls inside the {@link Message} object only
     */
    description?: string;
    /**
     * Special entities like usernames, URLs, bot commands, etc. that appear in the description
     */
    description_entities?: MessageEntity[];
    /**
     * Media added to the poll description; for polls inside the {@link Message} object only
     */
    media?: PollMedia;
}
/**
 * Describes a task in a checklist.
 *
 * @see {@link https://core.telegram.org/bots/api#checklisttask}
 */
export interface ChecklistTask {
    /**
     * Unique identifier of the task
     */
    id: number;
    /**
     * Text of the task
     */
    text: string;
    /**
     * Special entities that appear in the task text
     */
    text_entities?: MessageEntity[];
    /**
     * User that completed the task; omitted if the task wasn't completed by a user
     */
    completed_by_user?: User;
    /**
     * Chat that completed the task; omitted if the task wasn't completed by a chat
     */
    completed_by_chat?: Chat;
    /**
     * Point in time (Unix timestamp) when the task was completed; 0 if the task wasn't completed
     */
    completion_date?: number;
}
/**
 * Describes a checklist.
 *
 * @see {@link https://core.telegram.org/bots/api#checklist}
 */
export interface Checklist {
    /**
     * Title of the checklist
     */
    title: string;
    /**
     * Special entities that appear in the checklist title
     */
    title_entities?: MessageEntity[];
    /**
     * List of tasks in the checklist
     */
    tasks: ChecklistTask[];
    /**
     * `true`, if users other than the creator of the list can add tasks to the list
     */
    others_can_add_tasks?: true;
    /**
     * `true`, if users other than the creator of the list can mark tasks as done or not done
     */
    others_can_mark_tasks_as_done?: true;
}
/**
 * Describes a task to add to a checklist.
 *
 * @see {@link https://core.telegram.org/bots/api#inputchecklisttask}
 */
export interface InputChecklistTask {
    /**
     * Unique identifier of the task; must be positive and unique among all task identifiers currently present in the checklist
     */
    id: number;
    /**
     * Text of the task; 1-100 characters after entities parsing
     */
    text: string;
    /**
     * Mode for parsing entities in the text. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the text, which can be specified instead of parse_mode. Currently, only _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom_emoji_, and _date_time_ entities are allowed.
     */
    text_entities?: MessageEntity[];
}
/**
 * Describes a checklist to create.
 *
 * @see {@link https://core.telegram.org/bots/api#inputchecklist}
 */
export interface InputChecklist {
    /**
     * Title of the checklist; 1-255 characters after entities parsing
     */
    title: string;
    /**
     * Mode for parsing entities in the title. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the title, which can be specified instead of parse_mode. Currently, only _bold_, _italic_, _underline_, _strikethrough_, _spoiler_, _custom_emoji_, and _date_time_ entities are allowed.
     */
    title_entities?: MessageEntity[];
    /**
     * List of 1-30 tasks in the checklist
     */
    tasks: InputChecklistTask[];
    /**
     * Pass `true` if other users can add tasks to the checklist
     */
    others_can_add_tasks?: boolean;
    /**
     * Pass `true` if other users can mark tasks as done or not done in the checklist
     */
    others_can_mark_tasks_as_done?: boolean;
}
/**
 * This object represents a point on the map.
 *
 * @see {@link https://core.telegram.org/bots/api#location}
 */
export interface Location {
    /**
     * Latitude as defined by the sender
     */
    latitude: number;
    /**
     * Longitude as defined by the sender
     */
    longitude: number;
    /**
     * The radius of uncertainty for the location, measured in meters; 0-1500
     */
    horizontal_accuracy?: number;
    /**
     * Time relative to the message sending date, during which the location can be updated; in seconds. For active live locations only.
     */
    live_period?: number;
    /**
     * The direction in which the user is moving, in degrees; 1-360. For active live locations only.
     */
    heading?: number;
    /**
     * The maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.
     */
    proximity_alert_radius?: number;
}
/**
 * This object represents a venue.
 *
 * @see {@link https://core.telegram.org/bots/api#venue}
 */
export interface Venue {
    /**
     * Venue location. Can't be a live location.
     */
    location: Location;
    /**
     * Name of the venue
     */
    title: string;
    /**
     * Address of the venue
     */
    address: string;
    /**
     * Foursquare identifier of the venue
     */
    foursquare_id?: string;
    /**
     * Foursquare type of the venue. (For example, “arts_entertainment/default”, “arts_entertainment/aquarium” or “food/icecream”.)
     */
    foursquare_type?: string;
    /**
     * Google Places identifier of the venue
     */
    google_place_id?: string;
    /**
     * Google Places type of the venue. (See {@link https://developers.google.com/places/web-service/supported_types | supported types}.)
     */
    google_place_type?: string;
}
/**
 * Describes data sent from a {@link https://core.telegram.org/bots/webapps | Web App} to the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#webappdata}
 */
export interface WebAppData {
    /**
     * The data. Be aware that a bad client can send arbitrary data in this field.
     */
    data: string;
    /**
     * Text of the _web_app_ keyboard button from which the Web App was opened. Be aware that a bad client can send arbitrary data in this field.
     */
    button_text: string;
}
/**
 * This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.
 *
 * @see {@link https://core.telegram.org/bots/api#proximityalerttriggered}
 */
export interface ProximityAlertTriggered {
    /**
     * User that triggered the alert
     */
    traveler: User;
    /**
     * User that set the alert
     */
    watcher: User;
    /**
     * The distance between the users
     */
    distance: number;
}
/**
 * This object represents a service message about a change in auto-delete timer settings.
 *
 * @see {@link https://core.telegram.org/bots/api#messageautodeletetimerchanged}
 */
export interface MessageAutoDeleteTimerChanged {
    /**
     * New auto-delete time for messages in the chat; in seconds
     */
    message_auto_delete_time: number;
}
/**
 * This object contains information about the bot that was created to be managed by the current bot.
 *
 * @see {@link https://core.telegram.org/bots/api#managedbotcreated}
 */
export interface ManagedBotCreated {
    /**
     * Information about the bot. The bot's token can be fetched using the method {@link ApiMethods.getManagedBotToken | getManagedBotToken}.
     */
    bot: User;
}
/**
 * This object contains information about the creation, token update, or owner update of a bot that is managed by the current bot.
 *
 * @see {@link https://core.telegram.org/bots/api#managedbotupdated}
 */
export interface ManagedBotUpdated {
    /**
     * User that created the bot
     */
    user: User;
    /**
     * Information about the bot. The token of the bot can be fetched using the method {@link ApiMethods.getManagedBotToken | getManagedBotToken}.
     */
    bot: User;
}
/**
 * This object contains information about changes to a user payment subscription toward the current bot.
 *
 * @see {@link https://core.telegram.org/bots/api#botsubscriptionupdated}
 */
export interface BotSubscriptionUpdated {
    /**
     * User who subscribed for payments toward the bot
     */
    user: User;
    /**
     * Bot-specified invoice payload
     */
    invoice_payload: string;
    /**
     * The new state of the subscription. Currently, it can be one of “canceled” if the user canceled the subscription, “active” if the user re-enabled a previously canceled subscription, or “failed” if payment for the subscription failed.
     */
    state: "canceled" | "active" | "failed";
}
/**
 * This object describes an update about a user stopping message generation.
 *
 * @see {@link https://core.telegram.org/bots/api#messagegenerationstopped}
 */
export interface MessageGenerationStopped {
    /**
     * Chat in which the message is generated
     */
    chat: Chat.Private;
    /**
     * Unique identifier of the message thread in which the message is generated
     */
    message_thread_id?: number;
    /**
     * Unique identifier of the message draft which was stopped
     */
    draft_id: number;
}
/**
 * Describes a service message about an option added to a poll.
 *
 * @see {@link https://core.telegram.org/bots/api#polloptionadded}
 */
export interface PollOptionAdded {
    /**
     * Message containing the poll to which the option was added, if known. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    poll_message?: Omit<Message, "reply_to_message"> | InaccessibleMessage;
    /**
     * Unique identifier of the added option
     */
    option_persistent_id: string;
    /**
     * Option text
     */
    option_text: string;
    /**
     * Special entities that appear in the _option_text_
     */
    option_text_entities?: MessageEntity[];
}
/**
 * Describes a service message about an option deleted from a poll.
 *
 * @see {@link https://core.telegram.org/bots/api#polloptiondeleted}
 */
export interface PollOptionDeleted {
    /**
     * Message containing the poll from which the option was deleted, if known. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    poll_message?: Omit<Message, "reply_to_message"> | InaccessibleMessage;
    /**
     * Unique identifier of the deleted option
     */
    option_persistent_id: string;
    /**
     * Option text
     */
    option_text: string;
    /**
     * Special entities that appear in the _option_text_
     */
    option_text_entities?: MessageEntity[];
}
/**
 * This object represents a service message about a user boosting a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostadded}
 */
export interface ChatBoostAdded {
    /**
     * Number of boosts added by the user
     */
    boost_count: number;
}
/**
 * This object describes the way a background is filled based on the selected colors. Currently, it can be one of
 *
 * - {@link BackgroundFillSolid}
 * - {@link BackgroundFillGradient}
 * - {@link BackgroundFillFreeformGradient}
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundfill}
 */
export type BackgroundFill =
    | BackgroundFillSolid
    | BackgroundFillGradient
    | BackgroundFillFreeformGradient;
/**
 * The background is filled using the selected color.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundfillsolid}
 */
export interface BackgroundFillSolid {
    /**
     * Type of the background fill, always “solid”
     */
    type: "solid";
    /**
     * The color of the background fill in the RGB24 format
     */
    color: number;
}
/**
 * The background is a gradient fill.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundfillgradient}
 */
export interface BackgroundFillGradient {
    /**
     * Type of the background fill, always “gradient”
     */
    type: "gradient";
    /**
     * Top color of the gradient in the RGB24 format
     */
    top_color: number;
    /**
     * Bottom color of the gradient in the RGB24 format
     */
    bottom_color: number;
    /**
     * Clockwise rotation angle of the background fill in degrees; 0-359
     */
    rotation_angle: number;
}
/**
 * The background is a freeform gradient that rotates after every message in the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundfillfreeformgradient}
 */
export interface BackgroundFillFreeformGradient {
    /**
     * Type of the background fill, always “freeform_gradient”
     */
    type: "freeform_gradient";
    /**
     * A list of the 3 or 4 base colors that are used to generate the freeform gradient in the RGB24 format
     */
    colors: number[];
}
/**
 * This object describes the type of a background. Currently, it can be one of
 *
 * - {@link BackgroundTypeFill}
 * - {@link BackgroundTypeWallpaper}
 * - {@link BackgroundTypePattern}
 * - {@link BackgroundTypeChatTheme}
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundtype}
 */
export type BackgroundType =
    | BackgroundTypeFill
    | BackgroundTypeWallpaper
    | BackgroundTypePattern
    | BackgroundTypeChatTheme;
/**
 * The background is automatically filled based on the selected colors.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundtypefill}
 */
export interface BackgroundTypeFill {
    /**
     * Type of the background, always “fill”
     */
    type: "fill";
    /**
     * The background fill
     */
    fill: BackgroundFill;
    /**
     * Dimming of the background in dark themes, as a percentage; 0-100
     */
    dark_theme_dimming: number;
}
/**
 * The background is a wallpaper in the JPEG format.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundtypewallpaper}
 */
export interface BackgroundTypeWallpaper {
    /**
     * Type of the background, always “wallpaper”
     */
    type: "wallpaper";
    /**
     * Document with the wallpaper
     */
    document: Document;
    /**
     * Dimming of the background in dark themes, as a percentage; 0-100
     */
    dark_theme_dimming: number;
    /**
     * `true`, if the wallpaper is downscaled to fit in a 450x450 square and then box-blurred with radius 12
     */
    is_blurred?: true;
    /**
     * `true`, if the background moves slightly when the device is tilted
     */
    is_moving?: true;
}
/**
 * The background is a .PNG or .TGV (gzipped subset of SVG with MIME type “application/x-tgwallpattern”) pattern to be combined with the background fill chosen by the user.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundtypepattern}
 */
export interface BackgroundTypePattern {
    /**
     * Type of the background, always “pattern”
     */
    type: "pattern";
    /**
     * Document with the pattern
     */
    document: Document;
    /**
     * The background fill that is combined with the pattern
     */
    fill: BackgroundFill;
    /**
     * Intensity of the pattern when it is shown above the filled background; 0-100
     */
    intensity: number;
    /**
     * `true`, if the background fill must be applied only to the pattern itself. All other pixels are black in this case. For dark themes only.
     */
    is_inverted?: true;
    /**
     * `true`, if the background moves slightly when the device is tilted
     */
    is_moving?: true;
}
/**
 * The background is taken directly from a built-in chat theme.
 *
 * @see {@link https://core.telegram.org/bots/api#backgroundtypechattheme}
 */
export interface BackgroundTypeChatTheme {
    /**
     * Type of the background, always “chat_theme”
     */
    type: "chat_theme";
    /**
     * Name of the chat theme, which is usually an emoji
     */
    theme_name: string;
}
/**
 * This object represents a chat background.
 *
 * @see {@link https://core.telegram.org/bots/api#chatbackground}
 */
export interface ChatBackground {
    /**
     * Type of the background
     */
    type: BackgroundType;
}
/**
 * Describes a service message about checklist tasks marked as done or not done.
 *
 * @see {@link https://core.telegram.org/bots/api#checklisttasksdone}
 */
export interface ChecklistTasksDone {
    /**
     * Message containing the checklist whose tasks were marked as done or not done. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    checklist_message?: Omit<Message, "reply_to_message">;
    /**
     * Identifiers of the tasks that were marked as done
     */
    marked_as_done_task_ids?: number[];
    /**
     * Identifiers of the tasks that were marked as not done
     */
    marked_as_not_done_task_ids?: number[];
}
/**
 * Describes a service message about tasks added to a checklist.
 *
 * @see {@link https://core.telegram.org/bots/api#checklisttasksadded}
 */
export interface ChecklistTasksAdded {
    /**
     * Message containing the checklist to which the tasks were added. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    checklist_message?: Omit<Message, "reply_to_message">;
    /**
     * List of tasks added to the checklist
     */
    tasks: ChecklistTask[];
}
/**
 * Describes a service message about a chat or a bot being added to a community.
 *
 * @see {@link https://core.telegram.org/bots/api#communitychatadded}
 */
export interface CommunityChatAdded {
    /**
     * The new community to which the chat or the bot belongs
     */
    community: Community;
}
/**
 * Describes a service message about a chat being joined by a user from a community.
 *
 * @see {@link https://core.telegram.org/bots/api#communitychatjoined}
 */
export interface CommunityChatJoined {
    /**
     * The community from which the chat was joined
     */
    community: Community;
}
/**
 * Describes a service message about a chat or a bot being removed from a community. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#communitychatremoved}
 */
export type CommunityChatRemoved = Empty;
/**
 * This object represents a service message about a new forum topic created in the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#forumtopiccreated}
 */
export interface ForumTopicCreated {
    /**
     * Name of the topic
     */
    name: string;
    /**
     * Color of the topic icon in RGB format
     */
    icon_color: number;
    /**
     * Unique identifier of the custom emoji shown as the topic icon
     */
    icon_custom_emoji_id?: string;
    /**
     * `true`, if the name of the topic wasn't specified explicitly by its creator and likely needs to be changed by the bot
     */
    is_name_implicit?: true;
}
/**
 * This object represents a service message about a forum topic closed in the chat. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#forumtopicclosed}
 */
export type ForumTopicClosed = Empty;
/**
 * This object represents a service message about an edited forum topic.
 *
 * @see {@link https://core.telegram.org/bots/api#forumtopicedited}
 */
export interface ForumTopicEdited {
    /**
     * New name of the topic, if it was edited
     */
    name?: string;
    /**
     * New identifier of the custom emoji shown as the topic icon, if it was edited; an empty string if the icon was removed
     */
    icon_custom_emoji_id?: string;
}
/**
 * This object represents a service message about a forum topic reopened in the chat. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#forumtopicreopened}
 */
export type ForumTopicReopened = Empty;
/**
 * This object represents a service message about the General forum topic hidden in the chat. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#generalforumtopichidden}
 */
export type GeneralForumTopicHidden = Empty;
/**
 * This object represents a service message about the General forum topic unhidden in the chat. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#generalforumtopicunhidden}
 */
export type GeneralForumTopicUnhidden = Empty;
/**
 * This object contains information about a user that was shared with the bot using a {@link KeyboardButtonRequestUsers} button.
 *
 * @see {@link https://core.telegram.org/bots/api#shareduser}
 */
export interface SharedUser {
    /**
     * Identifier of the shared user. The bot may not have access to the user and could be unable to use this identifier, unless the user is already known to the bot by some other means.
     */
    user_id: number;
    /**
     * First name of the user, if the name was requested by the bot
     */
    first_name?: string;
    /**
     * Last name of the user, if the name was requested by the bot
     */
    last_name?: string;
    /**
     * Username of the user, if the username was requested by the bot
     */
    username?: string;
    /**
     * Available sizes of the chat photo, if the photo was requested by the bot
     */
    photo?: PhotoSize[];
}
/**
 * This object contains information about the users whose identifiers were shared with the bot using a {@link KeyboardButtonRequestUsers} button.
 *
 * @see {@link https://core.telegram.org/bots/api#usersshared}
 */
export interface UsersShared {
    /**
     * Identifier of the request
     */
    request_id: number;
    /**
     * Information about users shared with the bot
     */
    users: SharedUser[];
}
/**
 * This object contains information about a chat that was shared with the bot using a {@link KeyboardButtonRequestChat} button.
 *
 * @see {@link https://core.telegram.org/bots/api#chatshared}
 */
export interface ChatShared {
    /**
     * Identifier of the request
     */
    request_id: number;
    /**
     * Identifier of the shared chat. The bot may not have access to the chat and could be unable to use this identifier, unless the chat is already known to the bot by some other means.
     */
    chat_id: number;
    /**
     * Title of the chat, if the title was requested by the bot
     */
    title?: string;
    /**
     * Username of the chat, if the username was requested by the bot and available
     */
    username?: string;
    /**
     * Available sizes of the chat photo, if the photo was requested by the bot
     */
    photo?: PhotoSize[];
}
/**
 * This object represents a service message about a user allowing a bot to write messages after adding it to the attachment menu, launching a Web App from a link, or accepting an explicit request from a Web App sent by the method {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | requestWriteAccess}, or about a user being invited to the private chat with the bot by the owner of the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#writeaccessallowed}
 */
export interface WriteAccessAllowed {
    /**
     * `true`, if the access was granted after the user accepted an explicit request from a Web App sent by the method {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | requestWriteAccess}
     */
    from_request?: boolean;
    /**
     * Name of the Web App, if the access was granted when the Web App was launched from a link
     */
    web_app_name?: string;
    /**
     * `true`, if the access was granted when the bot was added to the attachment or side menu
     */
    from_attachment_menu?: boolean;
    /**
     * The owner of the bot, if the access was granted when the owner invited the user to the private chat with the bot. Bot owners can invite up to 10 users at once by pressing the link `https://t.me/botinvite/<bot_username>`.
     */
    inviter?: User;
}
/**
 * This object represents a service message about a video chat scheduled in the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#videochatscheduled}
 */
export interface VideoChatScheduled {
    /**
     * Point in time (Unix timestamp) when the video chat is supposed to be started by a chat administrator
     */
    start_date: number;
}
/**
 * This object represents a service message about a video chat started in the chat. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#videochatstarted}
 */
export type VideoChatStarted = Empty;
/**
 * This object represents a service message about a video chat ended in the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#videochatended}
 */
export interface VideoChatEnded {
    /**
     * Video chat duration in seconds
     */
    duration: number;
}
/**
 * This object represents a service message about new members invited to a video chat.
 *
 * @see {@link https://core.telegram.org/bots/api#videochatparticipantsinvited}
 */
export interface VideoChatParticipantsInvited {
    /**
     * New members that were invited to the video chat
     */
    users: User[];
}
/**
 * Describes a service message about a change in the price of paid messages within a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmessagepricechanged}
 */
export interface PaidMessagePriceChanged {
    /**
     * The new number of Telegram Stars that must be paid by non-administrator users of the supergroup chat for each sent message
     */
    paid_message_star_count: number;
}
/**
 * Describes a service message about a change in the price of direct messages sent to a channel chat.
 *
 * @see {@link https://core.telegram.org/bots/api#directmessagepricechanged}
 */
export interface DirectMessagePriceChanged {
    /**
     * `true`, if direct messages are enabled for the channel chat; `false` otherwise
     */
    are_direct_messages_enabled: boolean;
    /**
     * The new number of Telegram Stars that must be paid by users for each direct message sent to the channel. Does not apply to users who have been exempted by administrators. Defaults to 0.
     */
    direct_message_star_count?: number;
}
/**
 * Describes a service message about the approval of a suggested post.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostapproved}
 */
export interface SuggestedPostApproved {
    /**
     * Message containing the suggested post. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    suggested_post_message?: Omit<Message, "reply_to_message">;
    /**
     * Amount paid for the post
     */
    price?: SuggestedPostPrice;
    /**
     * Date when the post will be published
     */
    send_date: number;
}
/**
 * Describes a service message about the failed approval of a suggested post. Currently, only caused by insufficient user funds at the time of approval.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostapprovalfailed}
 */
export interface SuggestedPostApprovalFailed {
    /**
     * Message containing the suggested post whose approval has failed. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    suggested_post_message?: Omit<Message, "reply_to_message">;
    /**
     * Expected price of the post
     */
    price: SuggestedPostPrice;
}
/**
 * Describes a service message about the rejection of a suggested post.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostdeclined}
 */
export interface SuggestedPostDeclined {
    /**
     * Message containing the suggested post. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    suggested_post_message?: Omit<Message, "reply_to_message">;
    /**
     * Comment with which the post was declined
     */
    comment?: string;
}
/**
 * Describes a service message about a successful payment for a suggested post.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostpaid}
 */
export interface SuggestedPostPaid {
    /**
     * Message containing the suggested post. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    suggested_post_message?: Omit<Message, "reply_to_message">;
    /**
     * Currency in which the payment was made. Currently, one of “XTR” for Telegram Stars or “TON” for TON grams.
     */
    currency: "XTR" | "TON";
    /**
     * The amount of the currency that was received by the channel in nanograms; for payments in TON grams only
     */
    amount?: number;
    /**
     * The amount of Telegram Stars that was received by the channel; for payments in Telegram Stars only
     */
    star_amount?: StarAmount;
}
/**
 * Describes a service message about a payment refund for a suggested post.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostrefunded}
 */
export interface SuggestedPostRefunded {
    /**
     * Message containing the suggested post. Note that the {@link Message} object in this field will not contain the _reply_to_message_ field even if it itself is a reply.
     */
    suggested_post_message?: Omit<Message, "reply_to_message">;
    /**
     * Reason for the refund. Currently, one of “post_deleted” if the post was deleted within 24 hours of being posted or removed from scheduled messages without being posted, or “payment_refunded” if the payer refunded their payment.
     */
    reason: "post_deleted" | "payment_refunded";
}
/**
 * Describes a service message about the sender of the message using a link of the other user, which allows sending messages to the user without paying Telegram Stars. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmessageswaived}
 */
export type PaidMessagesWaived = Empty;
/**
 * Describes a service message about a transfer with a TON wallet.
 *
 * @see {@link https://core.telegram.org/bots/api#tonwallettransfer}
 */
export interface TonWalletTransfer {
    /**
     * Unique identifier of the transaction; may be empty if the transfer hasn't been sent yet
     */
    transaction_id: string;
    /**
     * Address of the transfer peer in the TON blockchain
     */
    peer_address: string;
    /**
     * The amount of transferred cryptocurrency, in the _smallest units_ of the cryptocurrency, as a decimal number; negative for outgoing transfers
     */
    amount: string;
    /**
     * Comment added to the transfer; omitted if the comment is encrypted
     */
    comment?: string;
}
/**
 * This object represents a service message about the creation of a scheduled giveaway.
 *
 * @see {@link https://core.telegram.org/bots/api#giveawaycreated}
 */
export interface GiveawayCreated {
    /**
     * The number of Telegram Stars to be split between giveaway winners; for Telegram Star giveaways only
     */
    prize_star_count?: number;
}
/**
 * This object represents a message about a scheduled giveaway.
 *
 * @see {@link https://core.telegram.org/bots/api#giveaway}
 */
export interface Giveaway {
    /**
     * The list of chats which the user must join to participate in the giveaway
     */
    chats: Chat[];
    /**
     * Point in time (Unix timestamp) when winners of the giveaway will be selected
     */
    winners_selection_date: number;
    /**
     * The number of users who are supposed to be selected as winners of the giveaway
     */
    winner_count: number;
    /**
     * `true`, if only users who join the chats after the giveaway started should be eligible to win
     */
    only_new_members?: true;
    /**
     * `true`, if the list of giveaway winners will be visible to everyone
     */
    has_public_winners?: true;
    /**
     * Description of an additional giveaway prize
     */
    prize_description?: string;
    /**
     * A list of two-letter {@link https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 | ISO 3166-1 alpha-2} country codes indicating the countries from which eligible users for the giveaway must come. If empty, then all users can participate in the giveaway. Users with a phone number that was bought on Fragment can always participate in giveaways.
     */
    country_codes?: string[];
    /**
     * The number of Telegram Stars to be split between giveaway winners; for Telegram Star giveaways only
     */
    prize_star_count?: number;
    /**
     * The number of months the Telegram Premium subscription won from the giveaway will be active for; for Telegram Premium giveaways only
     */
    premium_subscription_month_count?: number;
}
/**
 * This object represents a message about the completion of a giveaway with public winners.
 *
 * @see {@link https://core.telegram.org/bots/api#giveawaywinners}
 */
export interface GiveawayWinners {
    /**
     * The chat that created the giveaway
     */
    chat: Chat;
    /**
     * Identifier of the message with the giveaway in the chat
     */
    giveaway_message_id: number;
    /**
     * Point in time (Unix timestamp) when winners of the giveaway were selected
     */
    winners_selection_date: number;
    /**
     * Total number of winners in the giveaway
     */
    winner_count: number;
    /**
     * List of up to 100 winners of the giveaway
     */
    winners: User[];
    /**
     * The number of other chats the user had to join in order to be eligible for the giveaway
     */
    additional_chat_count?: number;
    /**
     * The number of Telegram Stars that were split between giveaway winners; for Telegram Star giveaways only
     */
    prize_star_count?: number;
    /**
     * The number of months the Telegram Premium subscription won from the giveaway will be active for; for Telegram Premium giveaways only
     */
    premium_subscription_month_count?: number;
    /**
     * Number of undistributed prizes
     */
    unclaimed_prize_count?: number;
    /**
     * `true`, if only users who had joined the chats after the giveaway started were eligible to win
     */
    only_new_members?: true;
    /**
     * `true`, if the giveaway was canceled because the payment for it was refunded
     */
    was_refunded?: true;
    /**
     * Description of an additional giveaway prize
     */
    prize_description?: string;
}
/**
 * This object represents a service message about the completion of a giveaway without public winners.
 *
 * @see {@link https://core.telegram.org/bots/api#giveawaycompleted}
 */
export interface GiveawayCompleted {
    /**
     * Number of winners in the giveaway
     */
    winner_count: number;
    /**
     * Number of undistributed prizes
     */
    unclaimed_prize_count?: number;
    /**
     * Message with the giveaway that was completed, if it wasn't deleted
     */
    giveaway_message?: Message;
    /**
     * `true`, if the giveaway is a Telegram Star giveaway. Otherwise, currently, the giveaway is a Telegram Premium giveaway.
     */
    is_star_giveaway?: true;
}
/**
 * Describes the options used for link preview generation.
 *
 * @see {@link https://core.telegram.org/bots/api#linkpreviewoptions}
 */
export interface LinkPreviewOptions {
    /**
     * `true`, if the link preview is disabled
     */
    is_disabled?: boolean;
    /**
     * URL to use for the link preview. If empty, then the first URL found in the message text will be used.
     */
    url?: string;
    /**
     * `true`, if the media in the link preview is supposed to be shrunk; ignored if the URL isn't explicitly specified or media size change isn't supported for the preview
     */
    prefer_small_media?: boolean;
    /**
     * `true`, if the media in the link preview is supposed to be enlarged; ignored if the URL isn't explicitly specified or media size change isn't supported for the preview
     */
    prefer_large_media?: boolean;
    /**
     * `true`, if the link preview must be shown above the message text; otherwise, the link preview will be shown below the message text
     */
    show_above_text?: boolean;
}
/**
 * Describes the price of a suggested post.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostprice}
 */
export interface SuggestedPostPrice {
    /**
     * Currency in which the post will be paid. Currently, must be one of “XTR” for Telegram Stars or “TON” for TON grams.
     */
    currency: "XTR" | "TON";
    /**
     * The amount of the currency that will be paid for the post in the _smallest units_ of the currency, i.e. Telegram Stars or nanograms. Currently, price in Telegram Stars must be between 5 and 100000, and price in nanograms must be between 10000000 and 10000000000000.
     */
    amount: number;
}
/**
 * Contains information about a suggested post.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostinfo}
 */
export interface SuggestedPostInfo {
    /**
     * State of the suggested post. Currently, it can be one of “pending”, “approved”, “declined”.
     */
    state: "pending" | "approved" | "declined";
    /**
     * Proposed price of the post. If the field is omitted, then the post is unpaid.
     */
    price?: SuggestedPostPrice;
    /**
     * Proposed send date of the post. If the field is omitted, then the post can be published at any time within 30 days at the sole discretion of the user or administrator who approves it.
     */
    send_date?: number;
}
/**
 * Contains parameters of a post that is being suggested by the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#suggestedpostparameters}
 */
export interface SuggestedPostParameters {
    /**
     * Proposed price for the post. If the field is omitted, then the post is unpaid.
     */
    price?: SuggestedPostPrice;
    /**
     * Proposed send date of the post. If specified, then the date must be between 300 seconds and 2678400 seconds (30 days) in the future. If the field is omitted, then the post can be published at any time within 30 days at the sole discretion of the user who approves it.
     */
    send_date?: number;
}
/**
 * Describes a topic of a direct messages chat.
 *
 * @see {@link https://core.telegram.org/bots/api#directmessagestopic}
 */
export interface DirectMessagesTopic {
    /**
     * Unique identifier of the topic.
     */
    topic_id: number;
    /**
     * Information about the user that created the topic. Currently, it is always present.
     */
    user?: User;
}
/**
 * This object represents a user's profile pictures.
 *
 * @see {@link https://core.telegram.org/bots/api#userprofilephotos}
 */
export interface UserProfilePhotos {
    /**
     * Total number of profile pictures the target user has
     */
    total_count: number;
    /**
     * Requested profile pictures (in up to 4 sizes each)
     */
    photos: PhotoSize[][];
}
/**
 * This object represents the audios displayed on a user's profile.
 *
 * @see {@link https://core.telegram.org/bots/api#userprofileaudios}
 */
export interface UserProfileAudios {
    /**
     * Total number of profile audios for the target user
     */
    total_count: number;
    /**
     * Requested profile audios
     */
    audios: Audio[];
}
/**
 * This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling {@link ApiMethods.getFile | getFile}.
 *
 * > The maximum file size to download is 20 MB
 *
 * @see {@link https://core.telegram.org/bots/api#file}
 */
export interface File {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * File size in bytes.
     */
    file_size?: number;
    /**
     * File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.
     */
    file_path?: string;
}
/**
 * Describes a {@link https://core.telegram.org/bots/webapps | Web App}.
 *
 * @see {@link https://core.telegram.org/bots/api#webappinfo}
 */
export interface WebAppInfo {
    /**
     * An HTTPS URL of a Web App to be opened with additional data as specified in {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | Initializing Web Apps}
     */
    url: string;
}
/**
 * This object represents a {@link https://core.telegram.org/bots/features#keyboards | custom keyboard} with reply options (see {@link https://core.telegram.org/bots/features#keyboards | Introduction to bots} for details and examples). Not supported in channels and for messages sent on behalf of a business account.
 *
 * @see {@link https://core.telegram.org/bots/api#replykeyboardmarkup}
 */
export interface ReplyKeyboardMarkup {
    /**
     * Array of button rows, each represented by an Array of {@link KeyboardButton} objects
     */
    keyboard: KeyboardButton[][];
    /**
     * Requests clients to always show the keyboard when the regular keyboard is hidden. Defaults to `false`, in which case the custom keyboard can be hidden and opened with a keyboard icon.
     */
    is_persistent?: boolean;
    /**
     * Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to `false`, in which case the custom keyboard is always of the same height as the app's standard keyboard.
     */
    resize_keyboard?: boolean;
    /**
     * Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat - the user can press a special button in the input field to see the custom keyboard again. Defaults to `false`.
     */
    one_time_keyboard?: boolean;
    /**
     * The placeholder to be shown in the input field when the keyboard is active; 1-64 characters
     */
    input_field_placeholder?: string;
    /**
     * Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are \@mentioned in the _text_ of the {@link Message} object; 2) if the bot's message is a reply to a message in the same chat and forum topic, sender of the original message.
     *
     * _Example:_ A user requests to change the bot's language, and the bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.
     */
    selective?: boolean;
    /**
     * Pass `true` if the reply interface must be shown to the user, as if they had manually selected the bot's message and tapped 'Reply'
     */
    force_reply?: boolean;
}
/**
 * This object represents one button of the reply keyboard. At most one of the fields other than _text_, _icon_custom_emoji_id_, and _style_ must be used to specify the type of the button. For simple text buttons, `string` can be used instead of this object to specify the button text.
 *
 * @see {@link https://core.telegram.org/bots/api#keyboardbutton}
 */
export type KeyboardButton =
    | string
    | KeyboardButton.WithText
    | KeyboardButton.WithRequestUsers
    | KeyboardButton.WithRequestChat
    | KeyboardButton.WithRequestManagedBot
    | KeyboardButton.WithRequestContact
    | KeyboardButton.WithRequestLocation
    | KeyboardButton.WithRequestPoll
    | KeyboardButton.WithWebApp;
export declare namespace KeyboardButton {
    export interface WithText {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
    }
    export interface WithRequestUsers {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If specified, pressing the button will open a list of suitable users. Identifiers of selected users will be sent to the bot in a “users_shared” service message. Available in private chats only.
         */
        request_users: KeyboardButtonRequestUsers;
    }
    export interface WithRequestChat {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If specified, pressing the button will open a list of suitable chats. Tapping on a chat will send its identifier to the bot in a “chat_shared” service message. Available in private chats only.
         */
        request_chat: KeyboardButtonRequestChat;
    }
    export interface WithRequestManagedBot {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If specified, pressing the button will ask the user to create and share a bot that will be managed by the current bot. Available for bots that enabled management of other bots in the {@link https://t.me/BotFather | \@BotFather} Mini App or using the parameter _can_manage_bots_ of the method {@link ApiMethods.setMySettings | setMySettings}. Available in private chats only.
         */
        request_managed_bot: KeyboardButtonRequestManagedBot;
    }
    export interface WithRequestContact {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If `true`, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only.
         */
        request_contact: boolean;
    }
    export interface WithRequestLocation {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If `true`, the user's current location will be sent when the button is pressed. Available in private chats only.
         */
        request_location: boolean;
    }
    export interface WithRequestPoll {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If specified, the user will be asked to create a poll and send it to the bot when the button is pressed. Available in private chats only.
         */
        request_poll: KeyboardButtonPollType;
    }
    export interface WithWebApp {
        /**
         * Text of the button. If none of the fields other than _text_, _icon_custom_emoji_id_, and _style_ are used, it will be sent as a message when the button is pressed.
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If specified, the described {@link https://core.telegram.org/bots/webapps | Web App} will be launched when the button is pressed. The Web App will be able to send a “web_app_data” service message. Available in private chats only.
         */
        web_app: WebAppInfo;
    }
}
/**
 * This object defines the criteria used to request suitable users. Information about the selected users will be shared with the bot when the corresponding button is pressed. {@link https://core.telegram.org/bots/features#chat-and-user-selection | More about requesting users »}
 *
 * @see {@link https://core.telegram.org/bots/api#keyboardbuttonrequestusers}
 */
export interface KeyboardButtonRequestUsers {
    /**
     * Signed 32-bit identifier of the request that will be received back in the {@link UsersShared} object. Must be unique within the message.
     */
    request_id: number;
    /**
     * Pass `true` to request bots, pass `false` to request regular users. If not specified, no additional restrictions are applied.
     */
    user_is_bot?: boolean;
    /**
     * Pass `true` to request premium users, pass `false` to request non-premium users. If not specified, no additional restrictions are applied.
     */
    user_is_premium?: boolean;
    /**
     * The maximum number of users to be selected; 1-10. Defaults to 1.
     */
    max_quantity?: number;
    /**
     * Pass `true` to request the users' first and last names
     */
    request_name?: boolean;
    /**
     * Pass `true` to request the users' usernames
     */
    request_username?: boolean;
    /**
     * Pass `true` to request the users' photos
     */
    request_photo?: boolean;
}
/**
 * This object defines the criteria used to request a suitable chat. Information about the selected chat will be shared with the bot when the corresponding button is pressed. The bot will be granted the requested rights in the chat if appropriate. {@link https://core.telegram.org/bots/features#chat-and-user-selection | More about requesting chats »}.
 *
 * @see {@link https://core.telegram.org/bots/api#keyboardbuttonrequestchat}
 */
export interface KeyboardButtonRequestChat {
    /**
     * Signed 32-bit identifier of the request, which will be received back in the {@link ChatShared} object. Must be unique within the message.
     */
    request_id: number;
    /**
     * Pass `true` to request a channel chat, pass `false` to request a group or a supergroup chat
     */
    chat_is_channel: boolean;
    /**
     * Pass `true` to request a forum supergroup, pass `false` to request a non-forum chat. If not specified, no additional restrictions are applied.
     */
    chat_is_forum?: boolean;
    /**
     * Pass `true` to request a supergroup or a channel with a username, pass `false` to request a chat without a username. If not specified, no additional restrictions are applied.
     */
    chat_has_username?: boolean;
    /**
     * Pass `true` to request a chat owned by the user. Otherwise, no additional restrictions are applied.
     */
    chat_is_created?: boolean;
    /**
     * An object listing the required administrator rights of the user in the chat. The rights must be a superset of _bot_administrator_rights_. If not specified, no additional restrictions are applied.
     */
    user_administrator_rights?: ChatAdministratorRights;
    /**
     * An object listing the required administrator rights of the bot in the chat. The rights must be a subset of _user_administrator_rights_. If not specified, no additional restrictions are applied.
     */
    bot_administrator_rights?: ChatAdministratorRights;
    /**
     * Pass `true` to request a chat with the bot as a member. Otherwise, no additional restrictions are applied.
     */
    bot_is_member?: boolean;
    /**
     * Pass `true` to request the chat's title
     */
    request_title?: boolean;
    /**
     * Pass `true` to request the chat's username
     */
    request_username?: boolean;
    /**
     * Pass `true` to request the chat's photo
     */
    request_photo?: boolean;
}
/**
 * This object defines the parameters for the creation of a managed bot. Information about the created bot will be shared with the bot using the update _managed_bot_ and a {@link Message} with the field _managed_bot_created_.
 *
 * @see {@link https://core.telegram.org/bots/api#keyboardbuttonrequestmanagedbot}
 */
export interface KeyboardButtonRequestManagedBot {
    /**
     * Signed 32-bit identifier of the request. Must be unique within the message.
     */
    request_id: number;
    /**
     * Suggested name for the bot
     */
    suggested_name?: string;
    /**
     * Suggested username for the bot. The username must end with “bot”. If the user creating the bot has a Telegram Premium subscription, then the username can also end with “agent”, “ai”, “app”, “game”, or “gay”; in this case, the username will be assigned to the bot as a secondary username, and a regular username ending with “bot” will be assigned to the bot automatically.
     */
    suggested_username?: string;
}
/**
 * This object represents the type of a poll, which is allowed to be created and sent when the corresponding button is pressed.
 *
 * @see {@link https://core.telegram.org/bots/api#keyboardbuttonpolltype}
 */
export interface KeyboardButtonPollType {
    /**
     * If _quiz_ is passed, the user will be allowed to create only polls in the quiz mode. If _regular_ is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.
     */
    type?: "regular" | "quiz";
}
/**
 * Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see {@link ReplyKeyboardMarkup}). Not supported in channels and for messages sent on behalf of a business account.
 *
 * @see {@link https://core.telegram.org/bots/api#replykeyboardremove}
 */
export interface ReplyKeyboardRemove {
    /**
     * Requests clients to remove the custom keyboard (the user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use _one_time_keyboard_ in {@link ReplyKeyboardMarkup})
     */
    remove_keyboard: true;
    /**
     * Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are \@mentioned in the _text_ of the {@link Message} object; 2) if the bot's message is a reply to a message in the same chat and forum topic, sender of the original message.
     *
     * _Example:_ A user votes in a poll, and the bot returns a confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.
     */
    selective?: boolean;
}
/**
 * This object represents an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard} that appears right next to the message it belongs to.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinekeyboardmarkup}
 */
export interface InlineKeyboardMarkup {
    /**
     * Array of button rows, each represented by an Array of {@link InlineKeyboardButton} objects
     */
    inline_keyboard: InlineKeyboardButton[][];
    /**
     * Pass `true` if the reply interface must be shown to the user, as if they had manually selected the bot's message and tapped 'Reply'. The value of the field can't be changed when the inline keyboard is edited.
     */
    force_reply?: boolean;
}
/**
 * This object represents one button of an inline keyboard. Exactly one of the fields other than _text_, _icon_custom_emoji_id_, and _style_ must be used to specify the type of the button.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinekeyboardbutton}
 */
export type InlineKeyboardButton =
    | InlineKeyboardButton.WithUrl
    | InlineKeyboardButton.WithCallbackData
    | InlineKeyboardButton.WithWebApp
    | InlineKeyboardButton.WithLoginUrl
    | InlineKeyboardButton.WithSwitchInlineQuery
    | InlineKeyboardButton.WithSwitchInlineQueryCurrentChat
    | InlineKeyboardButton.WithSwitchInlineQueryChosenChat
    | InlineKeyboardButton.WithCopyText
    | InlineKeyboardButton.WithCallbackGame
    | InlineKeyboardButton.WithPay
    | InlineKeyboardButton.WithDisabled;
export declare namespace InlineKeyboardButton {
    export interface WithUrl {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * HTTP or tg:// URL to be opened when the button is pressed. Links `tg://user?id=<user_id>` can be used to mention a user by their identifier without using a username, if this is allowed by their privacy settings.
         */
        url: string;
    }
    export interface WithCallbackData {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * Data to be sent in a {@link CallbackQuery | callback query} to the bot when the button is pressed, 1-64 bytes
         */
        callback_data: string;
    }
    export interface WithWebApp {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * Description of the {@link https://core.telegram.org/bots/webapps | Web App} that will be launched when the user presses the button. The Web App will be able to send an arbitrary message on behalf of the user using the method {@link ApiMethods.answerWebAppQuery | answerWebAppQuery}. Available only in private chats between a user and the bot. Not supported for messages sent on behalf of a business account and ephemeral messages.
         */
        web_app: WebAppInfo;
    }
    export interface WithLoginUrl {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * An HTTPS URL used to automatically authorize the user. Can be used as a replacement for the {@link https://core.telegram.org/widgets/login | Telegram Login Widget}. Not supported for ephemeral messages.
         */
        login_url: LoginUrl;
    }
    export interface WithSwitchInlineQuery {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. May be empty, in which case just the bot's username will be inserted. Not supported for messages sent in channel direct messages chats and on behalf of a business account.
         */
        switch_inline_query: string;
    }
    export interface WithSwitchInlineQueryCurrentChat {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. May be empty, in which case only the bot's username will be inserted.
         *
         * This offers a quick way for the user to open your bot in inline mode in the same chat - good for selecting something from multiple options. Not supported in channels and for messages sent in channel direct messages chats and on behalf of a business account.
         */
        switch_inline_query_current_chat: string;
    }
    export interface WithSwitchInlineQueryChosenChat {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If set, pressing the button will prompt the user to select one of their chats of the specified type, open that chat and insert the bot's username and the specified inline query in the input field. Not supported for messages sent in channel direct messages chats and on behalf of a business account.
         */
        switch_inline_query_chosen_chat: SwitchInlineQueryChosenChat;
    }
    export interface WithCopyText {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * Description of the button that copies the specified text to the clipboard
         */
        copy_text: CopyTextButton;
    }
    export interface WithCallbackGame {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * Description of the game that will be launched when the user presses the button.
         *
         * **NOTE:** This type of button **must** always be the first button in the first row.
         */
        callback_game: CallbackGame;
    }
    export interface WithPay {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * Specify `true` to send a {@link https://core.telegram.org/bots/api#payments | Pay button}. Substrings “⭐” and “XTR” in the button's text will be replaced with a Telegram Star icon.
         *
         * **NOTE:** This type of button **must** always be the first button in the first row and can only be used in invoice messages.
         */
        pay: boolean;
    }
    export interface WithDisabled {
        /**
         * Label text on the button
         */
        text: string;
        /**
         * Unique identifier of the custom emoji shown before the text of the button. Can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
         */
        icon_custom_emoji_id?: string;
        /**
         * Style of the button. Must be one of “danger” (red), “success” (green) or “primary” (blue). If omitted, then an app-specific style is used.
         */
        style?: "danger" | "success" | "primary";
        /**
         * If set, then the button is disabled and does nothing
         */
        disabled: DisabledButton;
    }
}
/**
 * This object represents a parameter of the inline keyboard button used to automatically authorize a user. It serves as a great replacement for the {@link https://core.telegram.org/widgets/login | Telegram Login Widget} when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:
 *
 * [![TITLE](https://core.telegram.org/file/811140015/1734/8VZFkwWXalM.97872/6127fa62d8a0bf2b3c)](https://core.telegram.org/file/811140015/1734/8VZFkwWXalM.97872/6127fa62d8a0bf2b3c)
 *
 * > Sample bot: {@link https://t.me/discussbot | \@DiscussBot}
 *
 * @see {@link https://core.telegram.org/bots/api#loginurl}
 */
export interface LoginUrl {
    /**
     * An HTTPS URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in {@link https://core.telegram.org/widgets/login#receiving-authorization-data | Receiving authorization data}.
     *
     * **NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in {@link https://core.telegram.org/widgets/login#checking-authorization | Checking authorization}.
     */
    url: string;
    /**
     * New text of the button in forwarded messages
     */
    forward_text?: string;
    /**
     * Username of a bot, which will be used for user authorization; not supported in {@link RichMessageButton}. See {@link https://core.telegram.org/widgets/login#setting-up-a-bot | Setting up a bot} for more details. If not specified, the current bot's username will be assumed. The _url_'s domain must be the same as the domain linked with the bot. See {@link https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot | Linking your domain to the bot} for more details.
     */
    bot_username?: string;
    /**
     * Pass `true` to request the permission for your bot to send messages to the user
     */
    request_write_access?: boolean;
}
/**
 * This object represents an inline button that switches the current user to inline mode in a chosen chat, with an optional default inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#switchinlinequerychosenchat}
 */
export interface SwitchInlineQueryChosenChat {
    /**
     * The default inline query to be inserted in the input field. If left empty, only the bot's username will be inserted.
     */
    query?: string;
    /**
     * `true`, if private chats with users can be chosen
     */
    allow_user_chats?: boolean;
    /**
     * `true`, if private chats with bots can be chosen
     */
    allow_bot_chats?: boolean;
    /**
     * `true`, if group and supergroup chats can be chosen
     */
    allow_group_chats?: boolean;
    /**
     * `true`, if channel chats can be chosen
     */
    allow_channel_chats?: boolean;
}
/**
 * This object represents an inline keyboard button that copies specified text to the clipboard.
 *
 * @see {@link https://core.telegram.org/bots/api#copytextbutton}
 */
export interface CopyTextButton {
    /**
     * The text to be copied to the clipboard; 1-256 characters
     */
    text: string;
}
/**
 * This object represents a disabled button which does nothing. Currently holds no information.
 *
 * @see {@link https://core.telegram.org/bots/api#disabledbutton}
 */
export type DisabledButton = Empty;
/**
 * This object represents an incoming callback query from a callback button in an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard} or in a {@link RichMessage | rich message}. If the button that originated the query belongs to a message sent by the bot, the field _message_ will be present, unless the field _inline_message_id_ is used instead as specified by the parameter _callback_query_mode_ of the method {@link ApiMethods.setMySettings | setMySettings}. If the button belongs to a message sent via the bot (in {@link https://core.telegram.org/bots/api#inline-mode | inline mode}), the field _inline_message_id_ will be present. Exactly one of the fields _data_ or _game_short_name_ will be present.
 *
 * > **NOTE:** After the user presses a callback button, Telegram clients will display a progress bar until you call {@link ApiMethods.answerCallbackQuery | answerCallbackQuery}. It is, therefore, necessary to react by calling {@link ApiMethods.answerCallbackQuery | answerCallbackQuery} even if no notification to the user is needed (e.g., without specifying any of the optional parameters).
 *
 * @see {@link https://core.telegram.org/bots/api#callbackquery}
 */
export interface CallbackQuery {
    /**
     * Unique identifier for this query
     */
    id: string;
    /**
     * Sender
     */
    from: User;
    /**
     * Message sent by the bot with the callback button that originated the query
     */
    message?: MaybeInaccessibleMessage;
    /**
     * Identifier of the message sent via the bot in inline mode, that originated the query. Can also be present for messages sent by the bot, depending on the parameter _callback_query_mode_ of the method {@link ApiMethods.setMySettings | setMySettings}.
     */
    inline_message_id?: string;
    /**
     * Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in {@link https://core.telegram.org/bots/api#games | games}.
     */
    chat_instance: string;
    /**
     * Data associated with the callback button. Be aware that the message that originated the query can contain no callback buttons with this data.
     */
    data?: string;
    /**
     * Short name of a {@link Game} to be returned, serves as the unique identifier for the game
     */
    game_short_name?: string;
}
/**
 * This object describes the type of a query from a widget. Currently, it can be one of
 *
 * - {@link WidgetQueryTypeData}
 * - {@link WidgetQueryTypeSignData}
 * - {@link WidgetQueryTypeSentTransaction}
 *
 * @see {@link https://core.telegram.org/bots/api#widgetquerytype}
 */
export type WidgetQueryType =
    | WidgetQueryTypeData
    | WidgetQueryTypeSignData
    | WidgetQueryTypeSentTransaction;
/**
 * The query contains data for the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#widgetquerytypedata}
 */
export interface WidgetQueryTypeData {
    /**
     * Type of the query, always “data”
     */
    type: "data";
    /**
     * TON wallet card of the user who sent the query, if it was sent to the bot along with the query
     */
    wallet_card?: TonWalletCard;
}
/**
 * The query contains data signed by a TON wallet of the user who sent the query. The data is signed for the domain `bot<bot_id>`, where `<bot_id>` is the identifier of the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#widgetquerytypesigndata}
 */
export interface WidgetQueryTypeSignData {
    /**
     * Type of the query, always “sign_data”
     */
    type: "sign_data";
    /**
     * The wallet that signed the data
     */
    wallet: WidgetQueryWallet;
    /**
     * JSON-serialized signed data
     */
    sign_data: string;
}
/**
 * The query notifies the bot about a transaction sent from a TON wallet of the user who sent the query.
 *
 * @see {@link https://core.telegram.org/bots/api#widgetquerytypesenttransaction}
 */
export interface WidgetQueryTypeSentTransaction {
    /**
     * Type of the query, always “sent_transaction”
     */
    type: "sent_transaction";
    /**
     * The wallet from which the transaction was sent
     */
    wallet: WidgetQueryWallet;
    /**
     * Value of _msg_hash_ of the transaction
     */
    msg_hash: string;
}
/**
 * This object describes a TON wallet of the user, which is used in a query from a widget.
 *
 * @see {@link https://core.telegram.org/bots/api#widgetquerywallet}
 */
export interface WidgetQueryWallet {
    /**
     * Address of the wallet
     */
    address: string;
    /**
     * Balance of the wallet, in the _smallest units_ of the cryptocurrency, as a decimal number
     */
    amount: string;
    /**
     * Hex-encoded public key of the wallet; omitted if unknown
     */
    public_key?: string;
    /**
     * Base64-encoded serialized StateInit of the wallet contract; omitted if and only if _public_key_ is omitted
     */
    state_init?: string;
}
/**
 * This object represents an incoming query from a widget in a message sent by the bot or via the bot. Use {@link ApiMethods.answerWidgetQuery | answerWidgetQuery} to answer the query. Each user can send at most 5 queries per 5 seconds to the bot from all its widgets.
 *
 * @see {@link https://core.telegram.org/bots/api#widgetquery}
 */
export interface WidgetQuery {
    /**
     * Unique identifier for this query
     */
    id: string;
    /**
     * Sender
     */
    from: User;
    /**
     * Chat with the message containing the widget; omitted if the widget is in an inline message
     */
    chat?: Chat;
    /**
     * Identifier of the message containing the widget; omitted if the widget is in an inline message
     */
    message_id?: number;
    /**
     * Identifier of the inline message containing the widget
     */
    inline_message_id?: string;
    /**
     * Global identifier, uniquely corresponding to the chat to which the message with the widget was sent
     */
    chat_instance: string;
    /**
     * For widgets in inline messages, type of the chat to which the message was sent. Can be either “sender” for a private chat with the inline query sender, “private”, “group”, “supergroup”, or “channel”.
     */
    chat_type?: "sender" | "private" | "group" | "supergroup" | "channel";
    /**
     * Type of the query
     */
    type: WidgetQueryType;
    /**
     * Data of the query, 1-64 bytes
     */
    data: string;
    /**
     * Unique identifier of the shared widget, which sent the query; omitted if the widget isn't shared
     */
    widget_id?: string;
}
/**
 * This object represents an incoming query from a forwarded message with a shared widget created by the bot. Use {@link ApiMethods.answerWidgetQuery | answerWidgetQuery} to answer the query. Each user can send at most 5 queries per 5 seconds to the bot from all its widgets.
 *
 * @see {@link https://core.telegram.org/bots/api#sharedwidgetquery}
 */
export interface SharedWidgetQuery {
    /**
     * Unique identifier for this query
     */
    id: string;
    /**
     * Sender
     */
    from: User;
    /**
     * Type of the query
     */
    type: WidgetQueryType;
    /**
     * Data of the query, 1-64 bytes
     */
    data: string;
    /**
     * Unique identifier of the shared widget, which sent the query
     */
    widget_id: string;
}
/**
 * Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice {@link https://core.telegram.org/bots/features#privacy-mode | privacy mode}. Not supported in channels and for messages sent on behalf of a business account.
 *
 * > **Example:** A {@link https://t.me/PollBot | poll bot} for groups runs in privacy mode (only receives commands, replies to its messages and mentions). There could be two ways to create a new poll:
 * >
 * > - Explain to the user how to send a command with parameters (e.g. /newpoll question answer1 answer2). May be appealing for hardcore users but lacks modern-day polish.
 * > - Guide the user through a step-by-step process. 'Please send me your question', 'Cool, now let's add the first answer option', 'Great. Keep adding answer options, then send /done when you're ready'.
 * >
 * > The last option is definitely more attractive. And if you use {@link ForceReply} in your bot's questions, it will receive the user's answers even if it only receives replies, commands and mentions - without any extra work for the user.
 *
 * @see {@link https://core.telegram.org/bots/api#forcereply}
 */
export interface ForceReply {
    /**
     * Shows reply interface to the user, as if they had manually selected the bot's message and tapped 'Reply'
     */
    force_reply: true;
    /**
     * The placeholder to be shown in the input field when the reply is active; 1-64 characters
     */
    input_field_placeholder?: string;
    /**
     * Use this parameter if you want to force reply from specific users only. Targets: 1) users that are \@mentioned in the _text_ of the {@link Message} object; 2) if the bot's message is a reply to a message in the same chat and forum topic, sender of the original message.
     */
    selective?: boolean;
}
/**
 * Represents a community (a group of chats).
 *
 * @see {@link https://core.telegram.org/bots/api#community}
 */
export interface Community {
    /**
     * Unique identifier for this community.
     */
    id: number;
    /**
     * Name of the community
     */
    name: string;
}
/**
 * This object represents a chat photo.
 *
 * @see {@link https://core.telegram.org/bots/api#chatphoto}
 */
export interface ChatPhoto {
    /**
     * File identifier of small (160x160) chat photo. This file_id can be used only for photo download and only for as long as the photo is not changed.
     */
    small_file_id: string;
    /**
     * Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    small_file_unique_id: string;
    /**
     * File identifier of big (640x640) chat photo. This file_id can be used only for photo download and only for as long as the photo is not changed.
     */
    big_file_id: string;
    /**
     * Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    big_file_unique_id: string;
}
/**
 * Represents an invite link for a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatinvitelink}
 */
export interface ChatInviteLink {
    /**
     * The invite link. If the link was created by another chat administrator, then the second part of the link will be replaced with “…”.
     */
    invite_link: string;
    /**
     * Creator of the link
     */
    creator: User;
    /**
     * `true`, if users joining the chat via the link need to be approved by chat administrators
     */
    creates_join_request: boolean;
    /**
     * `true`, if the link is primary
     */
    is_primary: boolean;
    /**
     * `true`, if the link is revoked
     */
    is_revoked: boolean;
    /**
     * Invite link name
     */
    name?: string;
    /**
     * Point in time (Unix timestamp) when the link will expire or has expired
     */
    expire_date?: number;
    /**
     * The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999
     */
    member_limit?: number;
    /**
     * Number of pending join requests created using this link
     */
    pending_join_request_count?: number;
    /**
     * The number of seconds the subscription will be active for before the next payment
     */
    subscription_period?: number;
    /**
     * The amount of Telegram Stars a user must pay initially and after each subsequent subscription period to be a member of the chat using the link
     */
    subscription_price?: number;
}
/**
 * Represents the rights of an administrator in a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatadministratorrights}
 */
export interface ChatAdministratorRights {
    /**
     * `true`, if the user's presence in the chat is hidden
     */
    is_anonymous: boolean;
    /**
     * `true`, if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege.
     */
    can_manage_chat: boolean;
    /**
     * `true`, if the administrator can delete messages of other users
     */
    can_delete_messages: boolean;
    /**
     * `true`, if the administrator can manage video chats
     */
    can_manage_video_chats: boolean;
    /**
     * `true`, if the administrator can restrict, ban or unban chat members, or access supergroup statistics
     */
    can_restrict_members: boolean;
    /**
     * `true`, if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by the user)
     */
    can_promote_members: boolean;
    /**
     * `true`, if the user is allowed to change the chat title, photo and other settings
     */
    can_change_info: boolean;
    /**
     * `true`, if the user is allowed to invite new users to the chat
     */
    can_invite_users: boolean;
    /**
     * `true`, if the administrator can post stories to the chat
     */
    can_post_stories: boolean;
    /**
     * `true`, if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat's story archive
     */
    can_edit_stories: boolean;
    /**
     * `true`, if the administrator can delete stories posted by other users
     */
    can_delete_stories: boolean;
    /**
     * `true`, if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only
     */
    can_post_messages?: boolean;
    /**
     * `true`, if the administrator can edit messages of other users and can pin messages; for channels only
     */
    can_edit_messages?: boolean;
    /**
     * `true`, if the user is allowed to pin messages; for groups and supergroups only
     */
    can_pin_messages?: boolean;
    /**
     * `true`, if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only
     */
    can_manage_topics?: boolean;
    /**
     * `true`, if the administrator can manage direct messages of the channel and decline suggested posts; for channels only
     */
    can_manage_direct_messages?: boolean;
    /**
     * `true`, if the administrator can edit the tags of regular members; for groups and supergroups only
     */
    can_manage_tags?: boolean;
    /**
     * `true`, if the administrator can manage chat welcome messages or directly send them in the case of bots
     */
    can_send_welcome_messages: boolean;
}
/**
 * This object represents changes in the status of a chat member.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmemberupdated}
 */
export interface ChatMemberUpdated {
    /**
     * Chat the user belongs to
     */
    chat: Chat;
    /**
     * Performer of the action, which resulted in the change
     */
    from: User;
    /**
     * Date the change was done in Unix time
     */
    date: number;
    /**
     * Previous information about the chat member
     */
    old_chat_member: ChatMember;
    /**
     * New information about the chat member
     */
    new_chat_member: ChatMember;
    /**
     * Chat invite link, which was used by the user to join the chat; for joining by invite link events only
     */
    invite_link?: ChatInviteLink;
    /**
     * `true`, if the user joined the chat after sending a direct join request without using an invite link and being approved by an administrator
     */
    via_join_request?: boolean;
    /**
     * `true`, if the user joined the chat via a chat folder invite link
     */
    via_chat_folder_invite_link?: boolean;
}
/**
 * This object contains information about one member of a chat. Currently, the following 6 types of chat members are supported:
 *
 * - {@link ChatMemberOwner}
 * - {@link ChatMemberAdministrator}
 * - {@link ChatMemberMember}
 * - {@link ChatMemberRestricted}
 * - {@link ChatMemberLeft}
 * - {@link ChatMemberBanned}
 *
 * @see {@link https://core.telegram.org/bots/api#chatmember}
 */
export type ChatMember =
    | ChatMemberOwner
    | ChatMemberAdministrator
    | ChatMemberMember
    | ChatMemberRestricted
    | ChatMemberLeft
    | ChatMemberBanned;
/**
 * Represents a {@link ChatMember | chat member} that owns the chat and has all administrator privileges.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmemberowner}
 */
export interface ChatMemberOwner {
    /**
     * The member's status in the chat, always “creator”
     */
    status: "creator";
    /**
     * Information about the user
     */
    user: User;
    /**
     * `true`, if the user's presence in the chat is hidden
     */
    is_anonymous: boolean;
    /**
     * Custom title for this user
     */
    custom_title?: string;
}
/**
 * Represents a {@link ChatMember | chat member} that has some additional privileges.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmemberadministrator}
 */
export interface ChatMemberAdministrator {
    /**
     * The member's status in the chat, always “administrator”
     */
    status: "administrator";
    /**
     * Information about the user
     */
    user: User;
    /**
     * `true`, if the bot is allowed to edit administrator privileges of that user
     */
    can_be_edited: boolean;
    /**
     * `true`, if the user's presence in the chat is hidden
     */
    is_anonymous: boolean;
    /**
     * `true`, if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege.
     */
    can_manage_chat: boolean;
    /**
     * `true`, if the administrator can delete messages of other users
     */
    can_delete_messages: boolean;
    /**
     * `true`, if the administrator can manage video chats
     */
    can_manage_video_chats: boolean;
    /**
     * `true`, if the administrator can restrict, ban or unban chat members, or access supergroup statistics
     */
    can_restrict_members: boolean;
    /**
     * `true`, if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by the user)
     */
    can_promote_members: boolean;
    /**
     * `true`, if the user is allowed to change the chat title, photo and other settings
     */
    can_change_info: boolean;
    /**
     * `true`, if the user is allowed to invite new users to the chat
     */
    can_invite_users: boolean;
    /**
     * `true`, if the administrator can post stories to the chat
     */
    can_post_stories: boolean;
    /**
     * `true`, if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat's story archive
     */
    can_edit_stories: boolean;
    /**
     * `true`, if the administrator can delete stories posted by other users
     */
    can_delete_stories: boolean;
    /**
     * `true`, if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only
     */
    can_post_messages?: boolean;
    /**
     * `true`, if the administrator can edit messages of other users and can pin messages; for channels only
     */
    can_edit_messages?: boolean;
    /**
     * `true`, if the user is allowed to pin messages; for groups and supergroups only
     */
    can_pin_messages?: boolean;
    /**
     * `true`, if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only
     */
    can_manage_topics?: boolean;
    /**
     * `true`, if the administrator can manage direct messages of the channel and decline suggested posts; for channels only
     */
    can_manage_direct_messages?: boolean;
    /**
     * `true`, if the administrator can edit the tags of regular members; for groups and supergroups only
     */
    can_manage_tags?: boolean;
    /**
     * `true`, if the administrator can manage chat welcome messages or directly send them in the case of bots
     */
    can_send_welcome_messages: boolean;
    /**
     * Custom title for this user
     */
    custom_title?: string;
}
/**
 * Represents a {@link ChatMember | chat member} that has no additional privileges or restrictions.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmembermember}
 */
export interface ChatMemberMember {
    /**
     * The member's status in the chat, always “member”
     */
    status: "member";
    /**
     * Tag of the member
     */
    tag?: string;
    /**
     * Information about the user
     */
    user: User;
    /**
     * Date when the user's subscription will expire; Unix time
     */
    until_date?: number;
}
/**
 * Represents a {@link ChatMember | chat member} that is under certain restrictions in the chat. Supergroups only.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmemberrestricted}
 */
export interface ChatMemberRestricted {
    /**
     * The member's status in the chat, always “restricted”
     */
    status: "restricted";
    /**
     * Tag of the member
     */
    tag?: string;
    /**
     * Information about the user
     */
    user: User;
    /**
     * `true`, if the user is a member of the chat at the moment of the request
     */
    is_member: boolean;
    /**
     * `true`, if the user is allowed to send text messages, rich messages, contacts, giveaways, giveaway winners, invoices, locations and venues
     */
    can_send_messages: boolean;
    /**
     * `true`, if the user is allowed to send audios
     */
    can_send_audios: boolean;
    /**
     * `true`, if the user is allowed to send documents
     */
    can_send_documents: boolean;
    /**
     * `true`, if the user is allowed to send photos
     */
    can_send_photos: boolean;
    /**
     * `true`, if the user is allowed to send videos
     */
    can_send_videos: boolean;
    /**
     * `true`, if the user is allowed to send video notes
     */
    can_send_video_notes: boolean;
    /**
     * `true`, if the user is allowed to send voice notes
     */
    can_send_voice_notes: boolean;
    /**
     * `true`, if the user is allowed to send polls and checklists
     */
    can_send_polls: boolean;
    /**
     * `true`, if the user is allowed to send animations, games, stickers, widgets and use inline bots
     */
    can_send_other_messages: boolean;
    /**
     * `true`, if the user is allowed to add web page previews to their messages
     */
    can_add_web_page_previews: boolean;
    /**
     * `true`, if the user is allowed to react to messages
     */
    can_react_to_messages: boolean;
    /**
     * `true`, if the user is allowed to edit their own tag
     */
    can_edit_tag: boolean;
    /**
     * `true`, if the user is allowed to change the chat title, photo and other settings
     */
    can_change_info: boolean;
    /**
     * `true`, if the user is allowed to invite new users to the chat
     */
    can_invite_users: boolean;
    /**
     * `true`, if the user is allowed to pin messages
     */
    can_pin_messages: boolean;
    /**
     * `true`, if the user is allowed to create forum topics
     */
    can_manage_topics: boolean;
    /**
     * Date when restrictions will be lifted for this user; Unix time. If 0, then the user is restricted forever.
     */
    until_date: number;
}
/**
 * Represents a {@link ChatMember | chat member} that isn't currently a member of the chat, but may join it themselves.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmemberleft}
 */
export interface ChatMemberLeft {
    /**
     * The member's status in the chat, always “left”
     */
    status: "left";
    /**
     * Information about the user
     */
    user: User;
}
/**
 * Represents a {@link ChatMember | chat member} that was banned in the chat and can't return to the chat or view chat messages.
 *
 * @see {@link https://core.telegram.org/bots/api#chatmemberbanned}
 */
export interface ChatMemberBanned {
    /**
     * The member's status in the chat, always “kicked”
     */
    status: "kicked";
    /**
     * Information about the user
     */
    user: User;
    /**
     * Date when restrictions will be lifted for this user; Unix time. If 0, then the user is banned forever.
     */
    until_date: number;
}
/**
 * Represents a join request sent to a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatjoinrequest}
 */
export interface ChatJoinRequest {
    /**
     * Chat to which the request was sent
     */
    chat: Chat.Supergroup | Chat.Channel;
    /**
     * User that sent the join request
     */
    from: User;
    /**
     * Identifier of a private chat with the user who sent the join request. The bot can use this identifier for 5 minutes to send messages until the join request is processed, assuming no other administrator contacted the user.
     */
    user_chat_id: number;
    /**
     * Date the request was sent in Unix time
     */
    date: number;
    /**
     * Bio of the user
     */
    bio?: string;
    /**
     * Chat invite link that was used by the user to send the join request
     */
    invite_link?: ChatInviteLink;
    /**
     * Identifier of the join request query; for bots assigned to process join requests only. If present, then the bot must call {@link ApiMethods.sendChatJoinRequestWebApp | sendChatJoinRequestWebApp} or directly call {@link ApiMethods.answerChatJoinRequestQuery | answerChatJoinRequestQuery} within 10 seconds.
     */
    query_id?: string;
}
/**
 * Describes actions that a non-administrator user is allowed to take in a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatpermissions}
 */
export interface ChatPermissions {
    /**
     * `true`, if the user is allowed to send text messages, rich messages, contacts, giveaways, giveaway winners, invoices, locations and venues
     */
    can_send_messages?: boolean;
    /**
     * `true`, if the user is allowed to send audios
     */
    can_send_audios?: boolean;
    /**
     * `true`, if the user is allowed to send documents
     */
    can_send_documents?: boolean;
    /**
     * `true`, if the user is allowed to send photos
     */
    can_send_photos?: boolean;
    /**
     * `true`, if the user is allowed to send videos
     */
    can_send_videos?: boolean;
    /**
     * `true`, if the user is allowed to send video notes
     */
    can_send_video_notes?: boolean;
    /**
     * `true`, if the user is allowed to send voice notes
     */
    can_send_voice_notes?: boolean;
    /**
     * `true`, if the user is allowed to send polls and checklists
     */
    can_send_polls?: boolean;
    /**
     * `true`, if the user is allowed to send animations, games, stickers, widgets and use inline bots
     */
    can_send_other_messages?: boolean;
    /**
     * `true`, if the user is allowed to add web page previews to their messages
     */
    can_add_web_page_previews?: boolean;
    /**
     * `true`, if the user is allowed to react to messages. If omitted, defaults to the value of _can_send_messages_.
     */
    can_react_to_messages?: boolean;
    /**
     * `true`, if the user is allowed to edit their own tag. If omitted, defaults to the value of _can_pin_messages_.
     */
    can_edit_tag?: boolean;
    /**
     * `true`, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups.
     */
    can_change_info?: boolean;
    /**
     * `true`, if the user is allowed to invite new users to the chat
     */
    can_invite_users?: boolean;
    /**
     * `true`, if the user is allowed to pin messages. Ignored in public supergroups.
     */
    can_pin_messages?: boolean;
    /**
     * `true`, if the user is allowed to create forum topics. If omitted, defaults to the value of can_pin_messages.
     */
    can_manage_topics?: boolean;
}
/**
 * Describes the birthdate of a user.
 *
 * @see {@link https://core.telegram.org/bots/api#birthdate}
 */
export interface Birthdate {
    /**
     * Day of the user's birth; 1-31
     */
    day: number;
    /**
     * Month of the user's birth; 1-12
     */
    month: number;
    /**
     * Year of the user's birth
     */
    year?: number;
}
/**
 * Contains information about the start page settings of a Telegram Business account.
 *
 * @see {@link https://core.telegram.org/bots/api#businessintro}
 */
export interface BusinessIntro {
    /**
     * Title text of the business intro
     */
    title?: string;
    /**
     * Message text of the business intro
     */
    message?: string;
    /**
     * Sticker of the business intro
     */
    sticker?: Sticker;
}
/**
 * Contains information about the location of a Telegram Business account.
 *
 * @see {@link https://core.telegram.org/bots/api#businesslocation}
 */
export interface BusinessLocation {
    /**
     * Address of the business
     */
    address: string;
    /**
     * Location of the business
     */
    location?: Location;
}
/**
 * Describes an interval of time during which a business is open.
 *
 * @see {@link https://core.telegram.org/bots/api#businessopeninghoursinterval}
 */
export interface BusinessOpeningHoursInterval {
    /**
     * The minute's sequence number in a week, starting on Monday, marking the start of the time interval during which the business is open; 0 - 7 * 24 * 60
     */
    opening_minute: number;
    /**
     * The minute's sequence number in a week, starting on Monday, marking the end of the time interval during which the business is open; 0 - 8 * 24 * 60
     */
    closing_minute: number;
}
/**
 * Describes the opening hours of a business.
 *
 * @see {@link https://core.telegram.org/bots/api#businessopeninghours}
 */
export interface BusinessOpeningHours {
    /**
     * Unique name of the time zone for which the opening hours are defined
     */
    time_zone_name: string;
    /**
     * List of time intervals describing business opening hours
     */
    opening_hours: BusinessOpeningHoursInterval[];
}
/**
 * This object describes the rating of a user based on their Telegram Star spending.
 *
 * @see {@link https://core.telegram.org/bots/api#userrating}
 */
export interface UserRating {
    /**
     * Current level of the user, indicating their reliability when purchasing digital goods and services. A higher level suggests a more trustworthy customer; a negative level is likely a reason for concern.
     */
    level: number;
    /**
     * Numerical value of the user's rating; the higher the rating, the better
     */
    rating: number;
    /**
     * The rating value required to get the current level
     */
    current_level_rating: number;
    /**
     * The rating value required to get to the next level; omitted if the maximum level was reached
     */
    next_level_rating?: number;
}
/**
 * Describes the position of a rectangle area on a story media or a TON wallet card.
 *
 * @see {@link https://core.telegram.org/bots/api#areaposition}
 */
export interface AreaPosition {
    /**
     * The abscissa of the area's center, as a percentage of the media or the card width
     */
    x_percentage: number;
    /**
     * The ordinate of the area's center, as a percentage of the media or the card height
     */
    y_percentage: number;
    /**
     * The width of the area's rectangle, as a percentage of the media or the card width
     */
    width_percentage: number;
    /**
     * The height of the area's rectangle, as a percentage of the media or the card height
     */
    height_percentage: number;
    /**
     * The clockwise rotation angle of the rectangle, in degrees; 0-360
     */
    rotation_angle: number;
    /**
     * The radius of the rectangle corner rounding, as a percentage of the media or the card width
     */
    corner_radius_percentage: number;
}
/**
 * This object represents an NFT in the TON blockchain.
 *
 * @see {@link https://core.telegram.org/bots/api#tonnft}
 */
export interface TonNft {
    /**
     * Address of the NFT
     */
    address: string;
    /**
     * Address of the collection to which the NFT belongs; omitted if unknown
     */
    collection_address?: string;
    /**
     * Index of the NFT among all NFTs from the collection as a decimal number
     */
    index: string;
    /**
     * Name of the NFT
     */
    name: string;
    /**
     * Description of the NFT
     */
    description: string;
    /**
     * Attributes of the NFT
     */
    attributes?: TonNftAttribute[];
    /**
     * The unique gift corresponding to the NFT
     */
    gift?: UniqueGift;
}
/**
 * This object represents an attribute of an NFT in the TON blockchain.
 *
 * @see {@link https://core.telegram.org/bots/api#tonnftattribute}
 */
export interface TonNftAttribute {
    /**
     * Trait type of the attribute
     */
    trait_type: string;
    /**
     * Value of the attribute
     */
    value: string;
}
/**
 * This object describes a sticker on a TON wallet card.
 *
 * @see {@link https://core.telegram.org/bots/api#tonwalletcardsticker}
 */
export interface TonWalletCardSticker {
    /**
     * Position of the sticker on the card
     */
    position: AreaPosition;
    /**
     * The NFT shown as the sticker
     */
    nft: TonNft;
}
/**
 * This object describes a TON wallet card, which is shown on the profile page of a user to everyone.
 *
 * @see {@link https://core.telegram.org/bots/api#tonwalletcard}
 */
export interface TonWalletCard {
    /**
     * Address of the wallet
     */
    address: string;
    /**
     * Balance of the wallet, in the _smallest units_ of the cryptocurrency, as a decimal number
     */
    amount: string;
    /**
     * Stickers placed on the card
     */
    stickers: TonWalletCardSticker[];
    /**
     * Address of the NFT of one of the stickers, whose colors must be used for the card background; omitted if the default background must be used
     */
    background_nft_address?: string;
}
/**
 * This object describes an emoji. Currently, it can be one of
 *
 * - {@link EmojiTypeEmoji}
 * - {@link EmojiTypeCustomEmoji}
 *
 * @see {@link https://core.telegram.org/bots/api#emojitype}
 */
export type EmojiType =
    | EmojiTypeEmoji
    | EmojiTypeCustomEmoji;
/**
 * A regular emoji.
 *
 * @see {@link https://core.telegram.org/bots/api#emojitypeemoji}
 */
export interface EmojiTypeEmoji {
    /**
     * Type of the emoji, always “emoji”
     */
    type: "emoji";
    /**
     * The emoji
     */
    emoji: string;
}
/**
 * A custom emoji.
 *
 * @see {@link https://core.telegram.org/bots/api#emojitypecustomemoji}
 */
export interface EmojiTypeCustomEmoji {
    /**
     * Type of the emoji, always “custom_emoji”
     */
    type: "custom_emoji";
    /**
     * Identifier of the custom emoji. Use {@link ApiMethods.getCustomEmojiStickers | getCustomEmojiStickers} to get full information about the sticker.
     */
    custom_emoji_id: string;
}
/**
 * This object describes the theme of the screen for sharing a link to a user or a chat. Currently, it can be one of
 *
 * - {@link ChatShareThemeEmoji}
 * - {@link ChatShareThemeUniqueGift}
 *
 * @see {@link https://core.telegram.org/bots/api#chatsharetheme}
 */
export type ChatShareTheme =
    | ChatShareThemeEmoji
    | ChatShareThemeUniqueGift;
/**
 * The theme with emoji placed on a background.
 *
 * @see {@link https://core.telegram.org/bots/api#chatsharethemeemoji}
 */
export interface ChatShareThemeEmoji {
    /**
     * Type of the theme, always “emoji”
     */
    type: "emoji";
    /**
     * The emoji; 0-6 regular or custom emoji
     */
    emojis: EmojiType[];
    /**
     * Identifier of the backdrop used as the background; omitted if the default background is used. Use {@link ApiMethods.getChatShareThemeBackdrops | getChatShareThemeBackdrops} to get details about the backdrop.
     */
    background_backdrop_id?: number;
}
/**
 * The theme based on a unique gift owned by the user or the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatsharethemeuniquegift}
 */
export interface ChatShareThemeUniqueGift {
    /**
     * Type of the theme, always “unique_gift”
     */
    type: "unique_gift";
    /**
     * The gift
     */
    gift: UniqueGift;
}
/**
 * This object contains a list of backdrops, which can be used as the background of a theme of the screen for sharing a link to a user or a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatsharethemebackdrops}
 */
export interface ChatShareThemeBackdrops {
    /**
     * The list of backdrops
     */
    backdrops: ChatShareThemeBackdrop[];
}
/**
 * This object describes a backdrop, which can be used as the background of a theme of the screen for sharing a link to a user or a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatsharethemebackdrop}
 */
export interface ChatShareThemeBackdrop {
    /**
     * Unique identifier of the backdrop
     */
    id: number;
    /**
     * Name of the backdrop
     */
    name: string;
    /**
     * Colors of the backdrop
     */
    colors: UniqueGiftBackdropColors;
}
/**
 * Describes the physical address of a location.
 *
 * @see {@link https://core.telegram.org/bots/api#locationaddress}
 */
export interface LocationAddress {
    /**
     * The two-letter ISO 3166-1 alpha-2 country code of the country where the location is located
     */
    country_code: string;
    /**
     * State of the location
     */
    state?: string;
    /**
     * City of the location
     */
    city?: string;
    /**
     * Street address of the location
     */
    street?: string;
}
/**
 * Describes the type of a clickable area on a story. Currently, it can be one of
 *
 * - {@link StoryAreaTypeLocation}
 * - {@link StoryAreaTypeSuggestedReaction}
 * - {@link StoryAreaTypeLink}
 * - {@link StoryAreaTypeWeather}
 * - {@link StoryAreaTypeUniqueGift}
 *
 * @see {@link https://core.telegram.org/bots/api#storyareatype}
 */
export type StoryAreaType =
    | StoryAreaTypeLocation
    | StoryAreaTypeSuggestedReaction
    | StoryAreaTypeLink
    | StoryAreaTypeWeather
    | StoryAreaTypeUniqueGift;
/**
 * Describes a story area pointing to a location. Currently, a story can have up to 10 location areas.
 *
 * @see {@link https://core.telegram.org/bots/api#storyareatypelocation}
 */
export interface StoryAreaTypeLocation {
    /**
     * Type of the area, always “location”
     */
    type: "location";
    /**
     * Location latitude in degrees
     */
    latitude: number;
    /**
     * Location longitude in degrees
     */
    longitude: number;
    /**
     * Address of the location
     */
    address?: LocationAddress;
}
/**
 * Describes a story area pointing to a suggested reaction. Currently, a story can have up to 5 suggested reaction areas.
 *
 * @see {@link https://core.telegram.org/bots/api#storyareatypesuggestedreaction}
 */
export interface StoryAreaTypeSuggestedReaction {
    /**
     * Type of the area, always “suggested_reaction”
     */
    type: "suggested_reaction";
    /**
     * Type of the reaction
     */
    reaction_type: ReactionType;
    /**
     * Pass `true` if the reaction area has a dark background
     */
    is_dark?: boolean;
    /**
     * Pass `true` if the reaction area corner is flipped
     */
    is_flipped?: boolean;
}
/**
 * Describes a story area pointing to an HTTP or tg:// link. Currently, a story can have up to 3 link areas.
 *
 * @see {@link https://core.telegram.org/bots/api#storyareatypelink}
 */
export interface StoryAreaTypeLink {
    /**
     * Type of the area, always “link”
     */
    type: "link";
    /**
     * HTTP or tg:// URL to be opened when the area is clicked
     */
    url: string;
}
/**
 * Describes a story area containing weather information. Currently, a story can have up to 3 weather areas.
 *
 * @see {@link https://core.telegram.org/bots/api#storyareatypeweather}
 */
export interface StoryAreaTypeWeather {
    /**
     * Type of the area, always “weather”
     */
    type: "weather";
    /**
     * Temperature, in degrees Celsius
     */
    temperature: number;
    /**
     * Emoji representing the weather
     */
    emoji: string;
    /**
     * A color of the area background in the ARGB format
     */
    background_color: number;
}
/**
 * Describes a story area pointing to a unique gift. Currently, a story can have at most 1 unique gift area.
 *
 * @see {@link https://core.telegram.org/bots/api#storyareatypeuniquegift}
 */
export interface StoryAreaTypeUniqueGift {
    /**
     * Type of the area, always “unique_gift”
     */
    type: "unique_gift";
    /**
     * Unique name of the gift
     */
    name: string;
}
/**
 * Describes a clickable area on a story media.
 *
 * @see {@link https://core.telegram.org/bots/api#storyarea}
 */
export interface StoryArea {
    /**
     * Position of the area
     */
    position: AreaPosition;
    /**
     * Type of the area
     */
    type: StoryAreaType;
}
/**
 * Represents a location to which a chat is connected.
 *
 * @see {@link https://core.telegram.org/bots/api#chatlocation}
 */
export interface ChatLocation {
    /**
     * The location to which the supergroup is connected. Can't be a live location.
     */
    location: Location;
    /**
     * Location address; 1-64 characters, as defined by the chat owner
     */
    address: string;
}
/**
 * This object describes the type of a reaction. Currently, it can be one of
 *
 * - {@link ReactionTypeEmoji}
 * - {@link ReactionTypeCustomEmoji}
 * - {@link ReactionTypePaid}
 *
 * @see {@link https://core.telegram.org/bots/api#reactiontype}
 */
export type ReactionType =
    | ReactionTypeEmoji
    | ReactionTypeCustomEmoji
    | ReactionTypePaid;
/**
 * The reaction is based on an emoji.
 *
 * @see {@link https://core.telegram.org/bots/api#reactiontypeemoji}
 */
export interface ReactionTypeEmoji {
    /**
     * Type of the reaction, always “emoji”
     */
    type: "emoji";
    /**
     * Reaction emoji. Currently, it can be one of "❤", "👍", "👎", "🔥", "🥰", "👏", "😁", "🤔", "🤯", "😱", "🤬", "😢", "🎉", "🤩", "🤮", "💩", "🙏", "👌", "🕊", "🤡", "🥱", "🥴", "😍", "🐳", "❤‍🔥", "🌚", "🌭", "💯", "🤣", "⚡", "🍌", "🏆", "💔", "🤨", "😐", "🍓", "🍾", "💋", "🖕", "😈", "😴", "😭", "🤓", "👻", "👨‍💻", "👀", "🎃", "🙈", "😇", "😨", "🤝", "✍", "🤗", "🫡", "🎅", "🎄", "☃", "💅", "🤪", "🗿", "🆒", "💘", "🙉", "🦄", "😘", "💊", "🙊", "😎", "👾", "🤷‍♂", "🤷", "🤷‍♀", "😡".
     */
    emoji:
        | "❤"
        | "👍"
        | "👎"
        | "🔥"
        | "🥰"
        | "👏"
        | "😁"
        | "🤔"
        | "🤯"
        | "😱"
        | "🤬"
        | "😢"
        | "🎉"
        | "🤩"
        | "🤮"
        | "💩"
        | "🙏"
        | "👌"
        | "🕊"
        | "🤡"
        | "🥱"
        | "🥴"
        | "😍"
        | "🐳"
        | "❤‍🔥"
        | "🌚"
        | "🌭"
        | "💯"
        | "🤣"
        | "⚡"
        | "🍌"
        | "🏆"
        | "💔"
        | "🤨"
        | "😐"
        | "🍓"
        | "🍾"
        | "💋"
        | "🖕"
        | "😈"
        | "😴"
        | "😭"
        | "🤓"
        | "👻"
        | "👨‍💻"
        | "👀"
        | "🎃"
        | "🙈"
        | "😇"
        | "😨"
        | "🤝"
        | "✍"
        | "🤗"
        | "🫡"
        | "🎅"
        | "🎄"
        | "☃"
        | "💅"
        | "🤪"
        | "🗿"
        | "🆒"
        | "💘"
        | "🙉"
        | "🦄"
        | "😘"
        | "💊"
        | "🙊"
        | "😎"
        | "👾"
        | "🤷‍♂"
        | "🤷"
        | "🤷‍♀"
        | "😡";
}
/**
 * The reaction is based on a custom emoji.
 *
 * @see {@link https://core.telegram.org/bots/api#reactiontypecustomemoji}
 */
export interface ReactionTypeCustomEmoji {
    /**
     * Type of the reaction, always “custom_emoji”
     */
    type: "custom_emoji";
    /**
     * Custom emoji identifier
     */
    custom_emoji_id: string;
}
/**
 * The reaction is paid.
 *
 * @see {@link https://core.telegram.org/bots/api#reactiontypepaid}
 */
export interface ReactionTypePaid {
    /**
     * Type of the reaction, always “paid”
     */
    type: "paid";
}
/**
 * Represents a reaction added to a message along with the number of times it was added.
 *
 * @see {@link https://core.telegram.org/bots/api#reactioncount}
 */
export interface ReactionCount {
    /**
     * Type of the reaction
     */
    type: ReactionType;
    /**
     * Number of times the reaction was added
     */
    total_count: number;
}
/**
 * This object represents a change of a reaction on a message performed by a user.
 *
 * @see {@link https://core.telegram.org/bots/api#messagereactionupdated}
 */
export interface MessageReactionUpdated {
    /**
     * The chat containing the message the user reacted to
     */
    chat: Chat;
    /**
     * Unique identifier of the message inside the chat
     */
    message_id: number;
    /**
     * The user that changed the reaction, if the user isn't anonymous
     */
    user?: User;
    /**
     * The chat on behalf of which the reaction was changed, if the user is anonymous
     */
    actor_chat?: Chat;
    /**
     * Date of the change in Unix time
     */
    date: number;
    /**
     * Previous list of reaction types that were set by the user
     */
    old_reaction: ReactionType[];
    /**
     * New list of reaction types that have been set by the user
     */
    new_reaction: ReactionType[];
}
/**
 * This object represents reaction changes on a message with anonymous reactions.
 *
 * @see {@link https://core.telegram.org/bots/api#messagereactioncountupdated}
 */
export interface MessageReactionCountUpdated {
    /**
     * The chat containing the message
     */
    chat: Chat;
    /**
     * Unique message identifier inside the chat
     */
    message_id: number;
    /**
     * Date of the change in Unix time
     */
    date: number;
    /**
     * List of reactions that are present on the message
     */
    reactions: ReactionCount[];
}
/**
 * This object represents a forum topic.
 *
 * @see {@link https://core.telegram.org/bots/api#forumtopic}
 */
export interface ForumTopic {
    /**
     * Unique identifier of the forum topic
     */
    message_thread_id: number;
    /**
     * Name of the topic
     */
    name: string;
    /**
     * Color of the topic icon in RGB format
     */
    icon_color: number;
    /**
     * Unique identifier of the custom emoji shown as the topic icon
     */
    icon_custom_emoji_id?: string;
    /**
     * `true`, if the name of the topic wasn't specified explicitly by its creator and likely needs to be changed by the bot
     */
    is_name_implicit?: true;
}
/**
 * This object describes the background of a gift.
 *
 * @see {@link https://core.telegram.org/bots/api#giftbackground}
 */
export interface GiftBackground {
    /**
     * Center color of the background in RGB format
     */
    center_color: number;
    /**
     * Edge color of the background in RGB format
     */
    edge_color: number;
    /**
     * Text color of the background in RGB format
     */
    text_color: number;
}
/**
 * This object represents a gift that can be sent by the bot.
 *
 * @see {@link https://core.telegram.org/bots/api#gift}
 */
export interface Gift {
    /**
     * Unique identifier of the gift
     */
    id: string;
    /**
     * The sticker that represents the gift
     */
    sticker: Sticker;
    /**
     * The number of Telegram Stars that must be paid to send the sticker
     */
    star_count: number;
    /**
     * The number of Telegram Stars that must be paid to upgrade the gift to a unique one
     */
    upgrade_star_count?: number;
    /**
     * `true`, if the gift can only be purchased by Telegram Premium subscribers
     */
    is_premium?: true;
    /**
     * `true`, if the gift can be used (after being upgraded) to customize a user's appearance
     */
    has_colors?: true;
    /**
     * The total number of gifts of this type that can be sent by all users; for limited gifts only
     */
    total_count?: number;
    /**
     * The number of remaining gifts of this type that can be sent by all users; for limited gifts only
     */
    remaining_count?: number;
    /**
     * The total number of gifts of this type that can be sent by the bot; for limited gifts only
     */
    personal_total_count?: number;
    /**
     * The number of remaining gifts of this type that can be sent by the bot; for limited gifts only
     */
    personal_remaining_count?: number;
    /**
     * Background of the gift
     */
    background?: GiftBackground;
    /**
     * The total number of different unique gifts that can be obtained by upgrading the gift
     */
    unique_gift_variant_count?: number;
    /**
     * Information about the chat that published the gift
     */
    publisher_chat?: Chat;
}
/**
 * This object represents a list of gifts.
 *
 * @see {@link https://core.telegram.org/bots/api#gifts}
 */
export interface Gifts {
    /**
     * The list of gifts
     */
    gifts: Gift[];
}
/**
 * This object describes the model of a unique gift.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegiftmodel}
 */
export interface UniqueGiftModel {
    /**
     * Name of the model
     */
    name: string;
    /**
     * The sticker that represents the unique gift
     */
    sticker: Sticker;
    /**
     * The number of unique gifts that receive this model for every 1000 gift upgrades. Always 0 for crafted gifts.
     */
    rarity_per_mille: number;
    /**
     * Rarity of the model if it is a crafted model. Currently, can be “uncommon”, “rare”, “epic”, or “legendary”.
     */
    rarity?: "uncommon" | "rare" | "epic" | "legendary";
}
/**
 * This object describes the symbol shown on the pattern of a unique gift.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegiftsymbol}
 */
export interface UniqueGiftSymbol {
    /**
     * Name of the symbol
     */
    name: string;
    /**
     * The sticker that represents the unique gift
     */
    sticker: Sticker;
    /**
     * The number of unique gifts that receive this symbol for every 1000 gifts upgraded
     */
    rarity_per_mille: number;
}
/**
 * This object describes the colors of the backdrop of a unique gift.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegiftbackdropcolors}
 */
export interface UniqueGiftBackdropColors {
    /**
     * The color in the center of the backdrop in RGB format
     */
    center_color: number;
    /**
     * The color on the edges of the backdrop in RGB format
     */
    edge_color: number;
    /**
     * The color to be applied to the symbol in RGB format
     */
    symbol_color: number;
    /**
     * The color for the text on the backdrop in RGB format
     */
    text_color: number;
}
/**
 * This object describes the backdrop of a unique gift.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegiftbackdrop}
 */
export interface UniqueGiftBackdrop {
    /**
     * Name of the backdrop
     */
    name: string;
    /**
     * Colors of the backdrop
     */
    colors: UniqueGiftBackdropColors;
    /**
     * The number of unique gifts that receive this backdrop for every 1000 gifts upgraded
     */
    rarity_per_mille: number;
}
/**
 * This object contains information about the color scheme for a user's name, message replies and link previews based on a unique gift.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegiftcolors}
 */
export interface UniqueGiftColors {
    /**
     * Custom emoji identifier of the unique gift's model
     */
    model_custom_emoji_id: string;
    /**
     * Custom emoji identifier of the unique gift's symbol
     */
    symbol_custom_emoji_id: string;
    /**
     * Main color used in light themes; RGB format
     */
    light_theme_main_color: number;
    /**
     * List of 1-3 additional colors used in light themes; RGB format
     */
    light_theme_other_colors: number[];
    /**
     * Main color used in dark themes; RGB format
     */
    dark_theme_main_color: number;
    /**
     * List of 1-3 additional colors used in dark themes; RGB format
     */
    dark_theme_other_colors: number[];
}
/**
 * This object describes a unique gift that was upgraded from a regular gift.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegift}
 */
export interface UniqueGift {
    /**
     * Identifier of the regular gift from which the gift was upgraded
     */
    gift_id: string;
    /**
     * Human-readable name of the regular gift from which this unique gift was upgraded
     */
    base_name: string;
    /**
     * Unique name of the gift. This name can be used in `https://t.me/nft/...` links and story areas.
     */
    name: string;
    /**
     * Unique number of the upgraded gift among gifts upgraded from the same regular gift
     */
    number: number;
    /**
     * Model of the gift
     */
    model: UniqueGiftModel;
    /**
     * Symbol of the gift
     */
    symbol: UniqueGiftSymbol;
    /**
     * Backdrop of the gift
     */
    backdrop: UniqueGiftBackdrop;
    /**
     * `true`, if the original regular gift was exclusively purchasable by Telegram Premium subscribers
     */
    is_premium?: true;
    /**
     * `true`, if the gift was used to craft another gift and isn't available anymore
     */
    is_burned?: true;
    /**
     * `true`, if the gift is assigned from the TON blockchain and can't be resold or transferred in Telegram
     */
    is_from_blockchain?: true;
    /**
     * The color scheme that can be used by the gift's owner for the chat's name, replies to messages and link previews; for business account gifts and gifts that are currently on sale only
     */
    colors?: UniqueGiftColors;
    /**
     * Information about the chat that published the gift
     */
    publisher_chat?: Chat;
}
/**
 * Describes a service message about a regular gift that was sent or received.
 *
 * @see {@link https://core.telegram.org/bots/api#giftinfo}
 */
export interface GiftInfo {
    /**
     * Information about the gift
     */
    gift: Gift;
    /**
     * Unique identifier of the received gift for the bot; only present for gifts received on behalf of business accounts
     */
    owned_gift_id?: string;
    /**
     * Number of Telegram Stars that can be claimed by the receiver by converting the gift; omitted if conversion to Telegram Stars is impossible
     */
    convert_star_count?: number;
    /**
     * Number of Telegram Stars that were prepaid for the ability to upgrade the gift
     */
    prepaid_upgrade_star_count?: number;
    /**
     * `true`, if the gift's upgrade was purchased after the gift was sent
     */
    is_upgrade_separate?: true;
    /**
     * `true`, if the gift can be upgraded to a unique gift
     */
    can_be_upgraded?: true;
    /**
     * Text of the message that was added to the gift
     */
    text?: string;
    /**
     * Special entities that appear in the text
     */
    entities?: MessageEntity[];
    /**
     * `true`, if the sender and gift text are shown only to the gift receiver; otherwise, everyone will be able to see them
     */
    is_private?: true;
    /**
     * Unique number reserved for this gift when upgraded. See the _number_ field in {@link UniqueGift}.
     */
    unique_gift_number?: number;
}
/**
 * Describes a service message about a unique gift that was sent or received.
 *
 * @see {@link https://core.telegram.org/bots/api#uniquegiftinfo}
 */
export interface UniqueGiftInfo {
    /**
     * Information about the gift
     */
    gift: UniqueGift;
    /**
     * Origin of the gift. Currently, either “upgrade” for gifts upgraded from regular gifts, “transfer” for gifts transferred from other users or channels, “resale” for gifts bought from other users, “gifted_upgrade” for upgrades purchased after the gift was sent, or “offer” for gifts bought or sold through gift purchase offers.
     */
    origin: "upgrade" | "transfer" | "resale" | "gifted_upgrade" | "offer";
    /**
     * Text of the message that was added to the gift
     */
    text?: string;
    /**
     * Special entities that appear in the text
     */
    entities?: MessageEntity[];
    /**
     * `true`, if the sender and gift text are shown only to the gift receiver; otherwise, everyone will be able to see them
     */
    is_private?: true;
    /**
     * For gifts bought from other users, the currency in which the payment for the gift was done. Currently, one of “XTR” for Telegram Stars or “TON” for TON grams.
     */
    last_resale_currency?: "XTR" | "TON";
    /**
     * For gifts bought from other users, the price paid for the gift in either Telegram Stars or nanograms
     */
    last_resale_amount?: number;
    /**
     * Unique identifier of the received gift for the bot; only present for gifts received on behalf of business accounts
     */
    owned_gift_id?: string;
    /**
     * Number of Telegram Stars that must be paid to transfer the gift; omitted if the bot cannot transfer the gift
     */
    transfer_star_count?: number;
    /**
     * Point in time (Unix timestamp) when the gift can be transferred. If it is in the past, then the gift can be transferred now.
     */
    next_transfer_date?: number;
}
/**
 * This object describes a gift received and owned by a user or a chat. Currently, it can be one of
 *
 * - {@link OwnedGiftRegular}
 * - {@link OwnedGiftUnique}
 *
 * @see {@link https://core.telegram.org/bots/api#ownedgift}
 */
export type OwnedGift =
    | OwnedGiftRegular
    | OwnedGiftUnique;
/**
 * Describes a regular gift owned by a user or a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#ownedgiftregular}
 */
export interface OwnedGiftRegular {
    /**
     * Type of the gift, always “regular”
     */
    type: "regular";
    /**
     * Information about the regular gift
     */
    gift: Gift;
    /**
     * Unique identifier of the gift for the bot; for gifts received on behalf of business accounts only
     */
    owned_gift_id?: string;
    /**
     * Sender of the gift if it is a known user
     */
    sender_user?: User;
    /**
     * Date the gift was sent in Unix time
     */
    send_date: number;
    /**
     * Text of the message that was added to the gift
     */
    text?: string;
    /**
     * Special entities that appear in the text
     */
    entities?: MessageEntity[];
    /**
     * `true`, if the sender and gift text are shown only to the gift receiver; otherwise, everyone will be able to see them
     */
    is_private?: true;
    /**
     * `true`, if the gift is displayed on the account's profile page; for gifts received on behalf of business accounts only
     */
    is_saved?: true;
    /**
     * `true`, if the gift can be upgraded to a unique gift; for gifts received on behalf of business accounts only
     */
    can_be_upgraded?: true;
    /**
     * `true`, if the gift was refunded and isn't available anymore
     */
    was_refunded?: true;
    /**
     * Number of Telegram Stars that can be claimed by the receiver instead of the gift; omitted if the gift cannot be converted to Telegram Stars; for gifts received on behalf of business accounts only
     */
    convert_star_count?: number;
    /**
     * Number of Telegram Stars that were paid for the ability to upgrade the gift
     */
    prepaid_upgrade_star_count?: number;
    /**
     * `true`, if the gift's upgrade was purchased after the gift was sent; for gifts received on behalf of business accounts only
     */
    is_upgrade_separate?: true;
    /**
     * Unique number reserved for this gift when upgraded. See the _number_ field in {@link UniqueGift}.
     */
    unique_gift_number?: number;
}
/**
 * Describes a unique gift received and owned by a user or a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#ownedgiftunique}
 */
export interface OwnedGiftUnique {
    /**
     * Type of the gift, always “unique”
     */
    type: "unique";
    /**
     * Information about the unique gift
     */
    gift: UniqueGift;
    /**
     * Unique identifier of the received gift for the bot; for gifts received on behalf of business accounts only
     */
    owned_gift_id?: string;
    /**
     * Sender of the gift if it is a known user
     */
    sender_user?: User;
    /**
     * Date the gift was sent in Unix time
     */
    send_date: number;
    /**
     * `true`, if the gift is displayed on the account's profile page; for gifts received on behalf of business accounts only
     */
    is_saved?: true;
    /**
     * `true`, if the gift can be transferred to another owner; for gifts received on behalf of business accounts only
     */
    can_be_transferred?: true;
    /**
     * Number of Telegram Stars that must be paid to transfer the gift; omitted if the bot cannot transfer the gift
     */
    transfer_star_count?: number;
    /**
     * Point in time (Unix timestamp) when the gift can be transferred. If it is in the past, then the gift can be transferred now.
     */
    next_transfer_date?: number;
}
/**
 * Contains the list of gifts received and owned by a user or a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#ownedgifts}
 */
export interface OwnedGifts {
    /**
     * The total number of gifts owned by the user or the chat
     */
    total_count: number;
    /**
     * The list of gifts
     */
    gifts: OwnedGift[];
    /**
     * Offset for the next request. If empty, then there are no more results.
     */
    next_offset?: string;
}
/**
 * This object describes the access settings of a bot.
 *
 * @see {@link https://core.telegram.org/bots/api#botaccesssettings}
 */
export interface BotAccessSettings {
    /**
     * `true`, if only selected users can access the bot. The bot's owner can always access it.
     */
    is_access_restricted: boolean;
    /**
     * The list of other users who have access to the bot if the access is restricted
     */
    added_users?: User[];
}
/**
 * This object describes the types of gifts that can be gifted to a user or a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#acceptedgifttypes}
 */
export interface AcceptedGiftTypes {
    /**
     * `true`, if unlimited regular gifts are accepted
     */
    unlimited_gifts: boolean;
    /**
     * `true`, if limited regular gifts are accepted
     */
    limited_gifts: boolean;
    /**
     * `true`, if unique gifts or gifts that can be upgraded to unique for free are accepted
     */
    unique_gifts: boolean;
    /**
     * `true`, if a Telegram Premium subscription is accepted
     */
    premium_subscription: boolean;
    /**
     * `true`, if transfers of unique gifts from channels are accepted
     */
    gifts_from_channels: boolean;
}
/**
 * Describes an amount of Telegram Stars.
 *
 * @see {@link https://core.telegram.org/bots/api#staramount}
 */
export interface StarAmount {
    /**
     * Integer amount of Telegram Stars, rounded to 0; can be negative
     */
    amount: number;
    /**
     * The number of 1/1000000000 shares of Telegram Stars; from -999999999 to 999999999; can be negative if and only if _amount_ is non-positive
     */
    nanostar_amount?: number;
}
/**
 * This object represents a bot command.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommand}
 */
export interface BotCommand {
    /**
     * Text of the command; 1-32 characters. Can contain only lowercase English letters, digits and underscores.
     */
    command: string;
    /**
     * Description of the command; 1-256 characters
     */
    description: string;
    /**
     * `true`, if the command sends an ephemeral message, which can be seen only by the sender of the message and the bot
     */
    is_ephemeral?: boolean;
}
/**
 * This object represents the scope to which bot commands are applied. Currently, the following 7 scopes are supported:
 *
 * - {@link BotCommandScopeDefault}
 * - {@link BotCommandScopeAllPrivateChats}
 * - {@link BotCommandScopeAllGroupChats}
 * - {@link BotCommandScopeAllChatAdministrators}
 * - {@link BotCommandScopeChat}
 * - {@link BotCommandScopeChatAdministrators}
 * - {@link BotCommandScopeChatMember}
 *
 * #### Determining list of commands
 *
 * The following algorithm is used to determine the list of commands for a particular user viewing the bot menu. The first list of commands which is set is returned:
 *
 * **Commands in the chat with the bot**
 *
 * - botCommandScopeChat + language_code
 * - botCommandScopeChat
 * - botCommandScopeAllPrivateChats + language_code
 * - botCommandScopeAllPrivateChats
 * - botCommandScopeDefault + language_code
 * - botCommandScopeDefault
 *
 * **Commands in group and supergroup chats**
 *
 * - botCommandScopeChatMember + language_code
 * - botCommandScopeChatMember
 * - botCommandScopeChatAdministrators + language_code (administrators only)
 * - botCommandScopeChatAdministrators (administrators only)
 * - botCommandScopeChat + language_code
 * - botCommandScopeChat
 * - botCommandScopeAllChatAdministrators + language_code (administrators only)
 * - botCommandScopeAllChatAdministrators (administrators only)
 * - botCommandScopeAllGroupChats + language_code
 * - botCommandScopeAllGroupChats
 * - botCommandScopeDefault + language_code
 * - botCommandScopeDefault
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscope}
 */
export type BotCommandScope =
    | BotCommandScopeDefault
    | BotCommandScopeAllPrivateChats
    | BotCommandScopeAllGroupChats
    | BotCommandScopeAllChatAdministrators
    | BotCommandScopeChat
    | BotCommandScopeChatAdministrators
    | BotCommandScopeChatMember;
/**
 * Represents the default {@link BotCommandScope | scope} of bot commands. Default commands are used if no commands with a {@link https://core.telegram.org/bots/api#determining-list-of-commands | narrower scope} are specified for the user.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopedefault}
 */
export interface BotCommandScopeDefault {
    /**
     * Scope type, must be _default_
     */
    type: "default";
}
/**
 * Represents the {@link BotCommandScope | scope} of bot commands, covering all private chats.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopeallprivatechats}
 */
export interface BotCommandScopeAllPrivateChats {
    /**
     * Scope type, must be _all_private_chats_
     */
    type: "all_private_chats";
}
/**
 * Represents the {@link BotCommandScope | scope} of bot commands, covering all group and supergroup chats.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopeallgroupchats}
 */
export interface BotCommandScopeAllGroupChats {
    /**
     * Scope type, must be _all_group_chats_
     */
    type: "all_group_chats";
}
/**
 * Represents the {@link BotCommandScope | scope} of bot commands, covering all group and supergroup chat administrators.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopeallchatadministrators}
 */
export interface BotCommandScopeAllChatAdministrators {
    /**
     * Scope type, must be _all_chat_administrators_
     */
    type: "all_chat_administrators";
}
/**
 * Represents the {@link BotCommandScope | scope} of bot commands, covering a specific chat.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopechat}
 */
export interface BotCommandScopeChat {
    /**
     * Scope type, must be _chat_
     */
    type: "chat";
    /**
     * Unique identifier for the target chat or username of the target supergroup in the format `@username`. Channel direct messages chats and channel chats aren't supported.
     */
    chat_id: number | string;
}
/**
 * Represents the {@link BotCommandScope | scope} of bot commands, covering all administrators of a specific group or supergroup chat.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopechatadministrators}
 */
export interface BotCommandScopeChatAdministrators {
    /**
     * Scope type, must be _chat_administrators_
     */
    type: "chat_administrators";
    /**
     * Unique identifier for the target chat or username of the target supergroup in the format `@username`. Channel direct messages chats and channel chats aren't supported.
     */
    chat_id: number | string;
}
/**
 * Represents the {@link BotCommandScope | scope} of bot commands, covering a specific member of a group or supergroup chat.
 *
 * @see {@link https://core.telegram.org/bots/api#botcommandscopechatmember}
 */
export interface BotCommandScopeChatMember {
    /**
     * Scope type, must be _chat_member_
     */
    type: "chat_member";
    /**
     * Unique identifier for the target chat or username of the target supergroup in the format `@username`. Channel direct messages chats and channel chats aren't supported.
     */
    chat_id: number | string;
    /**
     * Unique identifier of the target user
     */
    user_id: number;
}
/**
 * This object represents the bot's name.
 *
 * @see {@link https://core.telegram.org/bots/api#botname}
 */
export interface BotName {
    /**
     * The bot's name
     */
    name: string;
}
/**
 * This object represents the bot's description.
 *
 * @see {@link https://core.telegram.org/bots/api#botdescription}
 */
export interface BotDescription {
    /**
     * The bot's description
     */
    description: string;
}
/**
 * This object represents the bot's short description.
 *
 * @see {@link https://core.telegram.org/bots/api#botshortdescription}
 */
export interface BotShortDescription {
    /**
     * The bot's short description
     */
    short_description: string;
}
/**
 * This object describes the bot's menu button in a private chat. It should be one of
 *
 * - {@link MenuButtonCommands}
 * - {@link MenuButtonWebApp}
 * - {@link MenuButtonDefault}
 *
 * If a menu button other than {@link MenuButtonDefault} is set for a private chat, then it is applied in the chat. Otherwise the default menu button is applied. By default, the menu button opens the list of bot commands.
 *
 * @see {@link https://core.telegram.org/bots/api#menubutton}
 */
export type MenuButton =
    | MenuButtonCommands
    | MenuButtonWebApp
    | MenuButtonDefault;
/**
 * Represents a menu button, which opens the bot's list of commands.
 *
 * @see {@link https://core.telegram.org/bots/api#menubuttoncommands}
 */
export interface MenuButtonCommands {
    /**
     * Type of the button, must be _commands_
     */
    type: "commands";
}
/**
 * Represents a menu button, which launches a {@link https://core.telegram.org/bots/webapps | Web App}.
 *
 * @see {@link https://core.telegram.org/bots/api#menubuttonwebapp}
 */
export interface MenuButtonWebApp {
    /**
     * Type of the button, must be _web_app_
     */
    type: "web_app";
    /**
     * Text on the button
     */
    text: string;
    /**
     * Description of the Web App that will be launched when the user presses the button. The Web App will be able to send an arbitrary message on behalf of the user using the method {@link ApiMethods.answerWebAppQuery | answerWebAppQuery}. Alternatively, a `t.me` link to a Web App of the bot can be specified in the object instead of the Web App's URL, in which case the Web App will be opened as if the user pressed the link.
     */
    web_app: WebAppInfo;
}
/**
 * Describes that no specific value for the menu button was set.
 *
 * @see {@link https://core.telegram.org/bots/api#menubuttondefault}
 */
export interface MenuButtonDefault {
    /**
     * Type of the button, must be _default_
     */
    type: "default";
}
/**
 * This object describes the source of a chat boost. It can be one of
 *
 * - {@link ChatBoostSourcePremium}
 * - {@link ChatBoostSourceGiftCode}
 * - {@link ChatBoostSourceGiveaway}
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostsource}
 */
export type ChatBoostSource =
    | ChatBoostSourcePremium
    | ChatBoostSourceGiftCode
    | ChatBoostSourceGiveaway;
/**
 * The boost was obtained by subscribing to Telegram Premium or by gifting a Telegram Premium subscription to another user.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostsourcepremium}
 */
export interface ChatBoostSourcePremium {
    /**
     * Source of the boost, always “premium”
     */
    source: "premium";
    /**
     * User that boosted the chat
     */
    user: User;
}
/**
 * The boost was obtained by the creation of Telegram Premium gift codes to boost a chat. Each such code boosts the chat 4 times for the duration of the corresponding Telegram Premium subscription.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostsourcegiftcode}
 */
export interface ChatBoostSourceGiftCode {
    /**
     * Source of the boost, always “gift_code”
     */
    source: "gift_code";
    /**
     * User for whom the gift code was created
     */
    user: User;
}
/**
 * The boost was obtained by the creation of a Telegram Premium or a Telegram Star giveaway. This boosts the chat 4 times for the duration of the corresponding Telegram Premium subscription for Telegram Premium giveaways and _prize_star_count_ / 500 times for one year for Telegram Star giveaways.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostsourcegiveaway}
 */
export interface ChatBoostSourceGiveaway {
    /**
     * Source of the boost, always “giveaway”
     */
    source: "giveaway";
    /**
     * Identifier of a message in the chat with the giveaway; the message could have been deleted already. May be 0 if the message isn't sent yet.
     */
    giveaway_message_id: number;
    /**
     * User that won the prize in the giveaway if any; for Telegram Premium giveaways only
     */
    user?: User;
    /**
     * The number of Telegram Stars to be split between giveaway winners; for Telegram Star giveaways only
     */
    prize_star_count?: number;
    /**
     * `true`, if the giveaway was completed, but there was no user to win the prize
     */
    is_unclaimed?: true;
}
/**
 * This object contains information about a chat boost.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboost}
 */
export interface ChatBoost {
    /**
     * Unique identifier of the boost
     */
    boost_id: string;
    /**
     * Point in time (Unix timestamp) when the chat was boosted
     */
    add_date: number;
    /**
     * Point in time (Unix timestamp) when the boost will automatically expire, unless the booster's Telegram Premium subscription is prolonged
     */
    expiration_date: number;
    /**
     * Source of the added boost
     */
    source: ChatBoostSource;
}
/**
 * This object represents a boost added to a chat or changed.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostupdated}
 */
export interface ChatBoostUpdated {
    /**
     * Chat which was boosted
     */
    chat: Chat;
    /**
     * Information about the chat boost
     */
    boost: ChatBoost;
}
/**
 * This object represents a boost removed from a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatboostremoved}
 */
export interface ChatBoostRemoved {
    /**
     * Chat which was boosted
     */
    chat: Chat;
    /**
     * Unique identifier of the boost
     */
    boost_id: string;
    /**
     * Point in time (Unix timestamp) when the boost was removed
     */
    remove_date: number;
    /**
     * Source of the removed boost
     */
    source: ChatBoostSource;
}
/**
 * Describes a service message about the chat owner leaving the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatownerleft}
 */
export interface ChatOwnerLeft {
    /**
     * The user who will become the new owner of the chat if the previous owner does not return to the chat
     */
    new_owner?: User;
}
/**
 * Describes a service message about an ownership change in the chat.
 *
 * @see {@link https://core.telegram.org/bots/api#chatownerchanged}
 */
export interface ChatOwnerChanged {
    /**
     * The new owner of the chat
     */
    new_owner: User;
}
/**
 * This object represents a list of boosts added to a chat by a user.
 *
 * @see {@link https://core.telegram.org/bots/api#userchatboosts}
 */
export interface UserChatBoosts {
    /**
     * The list of boosts added to the chat by the user
     */
    boosts: ChatBoost[];
}
/**
 * Represents the rights of a business bot.
 *
 * @see {@link https://core.telegram.org/bots/api#businessbotrights}
 */
export interface BusinessBotRights {
    /**
     * `true`, if the bot can send and edit messages in the private chats that had incoming messages in the last 24 hours
     */
    can_reply?: true;
    /**
     * `true`, if the bot can mark incoming private messages as read
     */
    can_read_messages?: true;
    /**
     * `true`, if the bot can delete messages sent by the bot
     */
    can_delete_sent_messages?: true;
    /**
     * `true`, if the bot can delete all private messages in managed chats
     */
    can_delete_all_messages?: true;
    /**
     * `true`, if the bot can edit the first and last name of the business account
     */
    can_edit_name?: true;
    /**
     * `true`, if the bot can edit the bio of the business account
     */
    can_edit_bio?: true;
    /**
     * `true`, if the bot can edit the profile photo of the business account
     */
    can_edit_profile_photo?: true;
    /**
     * `true`, if the bot can edit the username of the business account
     */
    can_edit_username?: true;
    /**
     * `true`, if the bot can change the privacy settings pertaining to gifts for the business account
     */
    can_change_gift_settings?: true;
    /**
     * `true`, if the bot can view gifts and the amount of Telegram Stars owned by the business account
     */
    can_view_gifts_and_stars?: true;
    /**
     * `true`, if the bot can convert regular gifts owned by the business account to Telegram Stars
     */
    can_convert_gifts_to_stars?: true;
    /**
     * `true`, if the bot can transfer and upgrade gifts owned by the business account
     */
    can_transfer_and_upgrade_gifts?: true;
    /**
     * `true`, if the bot can transfer Telegram Stars received by the business account to its own account, or use them to upgrade and transfer gifts
     */
    can_transfer_stars?: true;
    /**
     * `true`, if the bot can post, edit and delete stories on behalf of the business account
     */
    can_manage_stories?: true;
}
/**
 * Describes the connection of the bot with a business account.
 *
 * @see {@link https://core.telegram.org/bots/api#businessconnection}
 */
export interface BusinessConnection {
    /**
     * Unique identifier of the business connection
     */
    id: string;
    /**
     * Business account user that created the business connection
     */
    user: User;
    /**
     * Identifier of a private chat with the user who created the business connection.
     */
    user_chat_id: number;
    /**
     * Date the connection was established in Unix time
     */
    date: number;
    /**
     * Rights of the business bot
     */
    rights?: BusinessBotRights;
    /**
     * `true`, if the connection is active
     */
    is_enabled: boolean;
}
/**
 * This object is received when messages are deleted from a connected business account.
 *
 * @see {@link https://core.telegram.org/bots/api#businessmessagesdeleted}
 */
export interface BusinessMessagesDeleted {
    /**
     * Unique identifier of the business connection
     */
    business_connection_id: string;
    /**
     * Information about a chat in the business account. The bot may not have access to the chat or the corresponding user.
     */
    chat: Chat.Private;
    /**
     * The list of identifiers of deleted messages in the chat of the business account
     */
    message_ids: number[];
}
/**
 * Describes an inline message sent by a {@link https://core.telegram.org/bots/webapps | Web App} on behalf of a user.
 *
 * @see {@link https://core.telegram.org/bots/api#sentwebappmessage}
 */
export interface SentWebAppMessage {
    /**
     * Identifier of the sent inline message. Available only if there is an {@link InlineKeyboardMarkup | inline keyboard} attached to the message.
     */
    inline_message_id?: string;
}
/**
 * Describes an inline message sent by a guest bot.
 *
 * @see {@link https://core.telegram.org/bots/api#sentguestmessage}
 */
export interface SentGuestMessage {
    /**
     * Identifier of the sent inline message
     */
    inline_message_id: string;
}
/**
 * Describes an inline message to be sent by a user of a Mini App.
 *
 * @see {@link https://core.telegram.org/bots/api#preparedinlinemessage}
 */
export interface PreparedInlineMessage {
    /**
     * Unique identifier of the prepared message
     */
    id: string;
    /**
     * Expiration date of the prepared message, in Unix time. Expired prepared messages can no longer be used.
     */
    expiration_date: number;
}
/**
 * Describes a keyboard button to be used by a user of a Mini App.
 *
 * @see {@link https://core.telegram.org/bots/api#preparedkeyboardbutton}
 */
export interface PreparedKeyboardButton {
    /**
     * Unique identifier of the keyboard button
     */
    id: string;
}
/**
 * Describes why a request was unsuccessful.
 *
 * @see {@link https://core.telegram.org/bots/api#responseparameters}
 */
export interface ResponseParameters {
    /**
     * The group has been migrated to a supergroup with the specified identifier.
     */
    migrate_to_chat_id?: number;
    /**
     * In case of exceeding flood control, the number of seconds left to wait before the request can be repeated
     */
    retry_after?: number;
}
/**
 * This object represents the content of a media message to be sent. It should be one of
 *
 * - {@link InputMediaAnimation}
 * - {@link InputMediaAudio}
 * - {@link InputMediaDocument}
 * - {@link InputMediaLivePhoto}
 * - {@link InputMediaPhoto}
 * - {@link InputMediaVideo}
 *
 * @see {@link https://core.telegram.org/bots/api#inputmedia}
 */
export type InputMedia =
    | InputMediaAnimation
    | InputMediaAudio
    | InputMediaDocument
    | InputMediaLivePhoto
    | InputMediaPhoto
    | InputMediaVideo;
/**
 * Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediaanimation}
 */
export interface InputMediaAnimation {
    /**
     * Type of the media, must be _animation_
     */
    type: "animation";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    thumbnail?: InputFile;
    /**
     * Caption of the animation to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the animation caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * Animation width
     */
    width?: number;
    /**
     * Animation height
     */
    height?: number;
    /**
     * Animation duration in seconds
     */
    duration?: number;
    /**
     * Pass `true` if the animation needs to be covered with a spoiler animation
     */
    has_spoiler?: boolean;
}
/**
 * Represents an audio file to be treated as music to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediaaudio}
 */
export interface InputMediaAudio {
    /**
     * Type of the media, must be _audio_
     */
    type: "audio";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    thumbnail?: InputFile;
    /**
     * Caption of the audio to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the audio caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Duration of the audio in seconds
     */
    duration?: number;
    /**
     * Performer of the audio
     */
    performer?: string;
    /**
     * Title of the audio
     */
    title?: string;
}
/**
 * Represents a general file to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediadocument}
 */
export interface InputMediaDocument {
    /**
     * Type of the media, must be _document_
     */
    type: "document";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    thumbnail?: InputFile;
    /**
     * Caption of the document to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the document caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always `true`, if the document is sent as part of an album.
     */
    disable_content_type_detection?: boolean;
}
/**
 * Represents an HTTP link to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmedialink}
 */
export interface InputMediaLink {
    /**
     * Type of the media, must be _link_
     */
    type: "link";
    /**
     * HTTP URL of the link
     */
    url: string;
}
/**
 * Represents a live photo to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmedialivephoto}
 */
export interface InputMediaLivePhoto {
    /**
     * Type of the media, must be _live_photo_
     */
    type: "live_photo";
    /**
     * Video of the live photo to send. Pass a file_id to send a file that exists on the Telegram servers (recommended) or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
     */
    media: InputFile | string;
    /**
     * The static photo to send. Pass a file_id to send a file that exists on the Telegram servers (recommended) or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
     */
    photo: InputFile | string;
    /**
     * Caption of the live photo to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the live photo caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * Pass `true` if the live photo needs to be covered with a spoiler animation
     */
    has_spoiler?: boolean;
}
/**
 * Represents a location to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmedialocation}
 */
export interface InputMediaLocation {
    /**
     * Type of the media, must be _location_
     */
    type: "location";
    /**
     * Latitude of the location
     */
    latitude: number;
    /**
     * Longitude of the location
     */
    longitude: number;
    /**
     * The radius of uncertainty for the location, measured in meters; 0-1500
     */
    horizontal_accuracy?: number;
}
/**
 * Represents a photo to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediaphoto}
 */
export interface InputMediaPhoto {
    /**
     * Type of the media, must be _photo_
     */
    type: "photo";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Caption of the photo to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the photo caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * Pass `true` if the photo needs to be covered with a spoiler animation
     */
    has_spoiler?: boolean;
}
/**
 * Represents a sticker file to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediasticker}
 */
export interface InputMediaSticker {
    /**
     * Type of the media, must be _sticker_
     */
    type: "sticker";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a .WEBP sticker from the Internet, or pass “attach://\<file_attach_name>” to upload a new .WEBP, .TGS, or .WEBM sticker using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Emoji associated with the sticker; only for just uploaded stickers
     */
    emoji?: string;
}
/**
 * Represents a venue to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediavenue}
 */
export interface InputMediaVenue {
    /**
     * Type of the media, must be _venue_
     */
    type: "venue";
    /**
     * Latitude of the location
     */
    latitude: number;
    /**
     * Longitude of the location
     */
    longitude: number;
    /**
     * Name of the venue
     */
    title: string;
    /**
     * Address of the venue
     */
    address: string;
    /**
     * Foursquare identifier of the venue
     */
    foursquare_id?: string;
    /**
     * Foursquare type of the venue, if known. (For example, “arts_entertainment/default”, “arts_entertainment/aquarium” or “food/icecream”.)
     */
    foursquare_type?: string;
    /**
     * Google Places identifier of the venue
     */
    google_place_id?: string;
    /**
     * Google Places type of the venue. (See {@link https://developers.google.com/places/web-service/supported_types | supported types}.)
     */
    google_place_type?: string;
}
/**
 * Represents a video to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediavideo}
 */
export interface InputMediaVideo {
    /**
     * Type of the media, must be _video_
     */
    type: "video";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    thumbnail?: InputFile;
    /**
     * Cover for the video in the message. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    cover?: InputFile | string;
    /**
     * Start timestamp for the video in the message
     */
    start_timestamp?: number;
    /**
     * Caption of the video to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the video caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * Video width
     */
    width?: number;
    /**
     * Video height
     */
    height?: number;
    /**
     * Video duration in seconds
     */
    duration?: number;
    /**
     * Pass `true` if the uploaded video is suitable for streaming
     */
    supports_streaming?: boolean;
    /**
     * Pass `true` if the video needs to be covered with a spoiler animation
     */
    has_spoiler?: boolean;
}
/**
 * Represents a voice message file to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputmediavoicenote}
 */
export interface InputMediaVoiceNote {
    /**
     * Type of the media, must be _voice_note_
     */
    type: "voice_note";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Caption of the voice message to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the voice message caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Duration of the voice message in seconds
     */
    duration?: number;
}
/**
 * This object represents the contents of a file to be uploaded. Must be posted using multipart/form-data in the usual way that files are uploaded via the browser.
 *
 * @see {@link https://core.telegram.org/bots/api#inputfile}
 */
export class InputFile {
    /**
     * Internal random instance identifier. You never need to use this.
     *
     * Determines how this `InputFile` is stringified via
     * {@link InputFile.toJSON}.
     */
    public readonly _id: string = crypto.getRandomValues(new Uint8Array(8))
        .toHex();
    private consumed = false;
    private readonly fileData: ReturnType<typeof preprocess>;
    /**
     * Optional name of the constructed `InputFile` instance.
     *
     * Check out the
     * [documentation](https://grammy.dev/guide/files#uploading-your-own-files)
     * on sending files with `InputFile`.
     */
    public readonly name?: string;
    /**
     * Constructs an `InputFile` that can be used in the API to send files. An
     * `InputFile` wraps a number of different sources for [sending
     * files](https://grammy.dev/guide/files#uploading-your-own-files).
     *
     * @param file A path, URL, buffer, stream, or any file data source
     * @param filename Optional name of the file
     */
    constructor(
        file:
            | { path: string }
            | { url: string | URL; headers?: RequestInit["headers"] }
            | URL
            | Blob
            | Response
            | Uint8Array
            | AsyncIterable<Uint8Array>
            | { text: string }
            | { base64: string }
            | { base64url: string }
            | { hex: string }
            | (() =>
                | AsyncIterable<Uint8Array>
                | Promise<AsyncIterable<Uint8Array>>),
        filename?: string,
    ) {
        this.fileData = preprocess(file);
        this.name = filename ?? guessFilename(this.fileData);
    }
    /**
     * Internal property to convert this instance into a binary representation
     * that can be sent to the Bot API server in the request body. You should
     * never have to call this manually.
     */
    async *[Symbol.asyncIterator](): AsyncIterator<Uint8Array, undefined> {
        // prefer extending `preprocess` -- it's not re-ran on retry
        const data = this.fileData;
        if (this.consumed) {
            throw new TypeError("Cannot reuse InputFile data source!");
        } else if (typeof data === "function") {
            yield* await data();
        } else if (data instanceof Uint8Array) {
            yield data;
        } else if ("stream" in data) {
            yield* data.stream();
        } else if (Symbol.asyncIterator in data) {
            this.consumed = true;
            yield* data;
        } else if ("path" in data) {
            yield* await readFile(data.path);
        } else if (data instanceof Response) {
            if (!data.ok || data.body === null) {
                throw new ResponseError(data);
            }
            this.consumed = true;
            yield* data.body;
        } else if ("url" in data) {
            const { url, ...init } = data;
            yield* await fetchFile(url, init);
        } else {
            data satisfies never;
        }
    }
    /**
     * Called by `JSON.stringify` when turning this instance into a JSON representation.
     *
     * @returns An `attach://` string with a long random identifier
     */
    toJSON(): string {
        return `attach://${this._id}`;
    }
}
/**
 * This object describes the paid media to be sent. Currently, it can be one of
 *
 * - {@link InputPaidMediaLivePhoto}
 * - {@link InputPaidMediaPhoto}
 * - {@link InputPaidMediaVideo}
 *
 * @see {@link https://core.telegram.org/bots/api#inputpaidmedia}
 */
export type InputPaidMedia =
    | InputPaidMediaLivePhoto
    | InputPaidMediaPhoto
    | InputPaidMediaVideo;
/**
 * The paid media to send is a live photo.
 *
 * @see {@link https://core.telegram.org/bots/api#inputpaidmedialivephoto}
 */
export interface InputPaidMediaLivePhoto {
    /**
     * Type of the media, must be _live_photo_
     */
    type: "live_photo";
    /**
     * Video of the live photo to send. Pass a file_id to send a file that exists on the Telegram servers (recommended) or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
     */
    media: InputFile | string;
    /**
     * The static photo to send. Pass a file_id to send a file that exists on the Telegram servers (recommended) or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
     */
    photo: InputFile | string;
}
/**
 * The paid media to send is a photo.
 *
 * @see {@link https://core.telegram.org/bots/api#inputpaidmediaphoto}
 */
export interface InputPaidMediaPhoto {
    /**
     * Type of the media, must be _photo_
     */
    type: "photo";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
}
/**
 * The paid media to send is a video.
 *
 * @see {@link https://core.telegram.org/bots/api#inputpaidmediavideo}
 */
export interface InputPaidMediaVideo {
    /**
     * Type of the media, must be _video_
     */
    type: "video";
    /**
     * File to send. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    media: InputFile | string;
    /**
     * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    thumbnail?: InputFile;
    /**
     * Cover for the video in the message. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    cover?: InputFile | string;
    /**
     * Start timestamp for the video in the message
     */
    start_timestamp?: number;
    /**
     * Video width
     */
    width?: number;
    /**
     * Video height
     */
    height?: number;
    /**
     * Video duration in seconds
     */
    duration?: number;
    /**
     * Pass `true` if the uploaded video is suitable for streaming
     */
    supports_streaming?: boolean;
}
/**
 * This object describes a profile photo to set. Currently, it can be one of
 *
 * - {@link InputProfilePhotoStatic}
 * - {@link InputProfilePhotoAnimated}
 *
 * @see {@link https://core.telegram.org/bots/api#inputprofilephoto}
 */
export type InputProfilePhoto =
    | InputProfilePhotoStatic
    | InputProfilePhotoAnimated;
/**
 * A static profile photo in the .JPG format.
 *
 * @see {@link https://core.telegram.org/bots/api#inputprofilephotostatic}
 */
export interface InputProfilePhotoStatic {
    /**
     * Type of the profile photo, must be _static_
     */
    type: "static";
    /**
     * The static profile photo. Profile photos can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the photo was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    photo: InputFile;
}
/**
 * An animated profile photo in the MPEG4 format.
 *
 * @see {@link https://core.telegram.org/bots/api#inputprofilephotoanimated}
 */
export interface InputProfilePhotoAnimated {
    /**
     * Type of the profile photo, must be _animated_
     */
    type: "animated";
    /**
     * The animated profile photo. Profile photos can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the photo was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    animation: InputFile;
    /**
     * Timestamp in seconds of the frame that will be used as the static profile photo. Defaults to 0.0.
     */
    main_frame_timestamp?: number;
}
/**
 * This object describes the content of a story to post. Currently, it can be one of
 *
 * - {@link InputStoryContentPhoto}
 * - {@link InputStoryContentVideo}
 *
 * @see {@link https://core.telegram.org/bots/api#inputstorycontent}
 */
export type InputStoryContent =
    | InputStoryContentPhoto
    | InputStoryContentVideo;
/**
 * Describes a photo to post as a story.
 *
 * @see {@link https://core.telegram.org/bots/api#inputstorycontentphoto}
 */
export interface InputStoryContentPhoto {
    /**
     * Type of the content, must be _photo_
     */
    type: "photo";
    /**
     * The photo to post as a story. The photo must be of the size 1080x1920 and must not exceed 10 MB. The photo can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the photo was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    photo: InputFile;
}
/**
 * Describes a video to post as a story.
 *
 * @see {@link https://core.telegram.org/bots/api#inputstorycontentvideo}
 */
export interface InputStoryContentVideo {
    /**
     * Type of the content, must be _video_
     */
    type: "video";
    /**
     * The video to post as a story. The video must be of the size 720x1280, streamable, encoded with H.265 codec, with key frames added each second in the MPEG4 format, and must not exceed 30 MB. The video can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the video was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    video: InputFile;
    /**
     * Precise duration of the video in seconds; 0-60
     */
    duration?: number;
    /**
     * Timestamp in seconds of the frame that will be used as the static cover for the story. Defaults to 0.0.
     */
    cover_frame_timestamp?: number;
    /**
     * Pass `true` if the video has no sound
     */
    is_animation?: boolean;
}
/**
 * #### Accent colors
 *
 * Colors with identifiers 0 (red), 1 (orange), 2 (purple/violet), 3 (green), 4 (cyan), 5 (blue), 6 (pink) can be customized by app themes. Additionally, the following colors in RGB format are currently in use.
 *
 * | Color identifier | Light colors         | Dark colors          |
 * | :--------------- | :------------------- | :------------------- |
 * |  7               | E15052 F9AE63        | FF9380 992F37        |
 * |  8               | E0802B FAC534        | ECB04E C35714        |
 * |  9               | A05FF3 F48FFF        | C697FF 5E31C8        |
 * | 10               | 27A910 A7DC57        | A7EB6E 167E2D        |
 * | 11               | 27ACCE 82E8D6        | 40D8D0 045C7F        |
 * | 12               | 3391D4 7DD3F0        | 52BFFF 0B5494        |
 * | 13               | DD4371 FFBE9F        | FF86A6 8E366E        |
 * | 14               | 247BED F04856 FFFFFF | 3FA2FE E5424F FFFFFF |
 * | 15               | D67722 1EA011 FFFFFF | FF905E 32A527 FFFFFF |
 * | 16               | 179E42 E84A3F FFFFFF | 66D364 D5444F FFFFFF |
 * | 17               | 2894AF 6FC456 FFFFFF | 22BCE2 3DA240 FFFFFF |
 * | 18               | 0C9AB3 FFAD95 FFE6B5 | 22BCE2 FF9778 FFDA6B |
 * | 19               | 7757D6 F79610 FFDE8E | 9791FF F2731D FFDB59 |
 * | 20               | 1585CF F2AB1D FFFFFF | 3DA6EB EEA51D FFFFFF |
 *
 * @see {@link https://core.telegram.org/bots/api#accent-colors}
 */
export type AccentColorId =
    | 0
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20;
/**
 * #### Profile accent colors
 *
 * Currently, the following colors in RGB format are in use for profile backgrounds.
 *
 * | Color identifier | Light colors  | Dark colors   |
 * | :--------------- | :------------ | :------------ |
 * | 0                | BA5650        | 9C4540        |
 * | 1                | C27C3E        | 945E2C        |
 * | 2                | 956AC8        | 715099        |
 * | 3                | 49A355        | 33713B        |
 * | 4                | 3E97AD        | 387E87        |
 * | 5                | 5A8FBB        | 477194        |
 * | 6                | B85378        | 944763        |
 * | 7                | 7F8B95        | 435261        |
 * | 8                | C9565D D97C57 | 994343 AC583E |
 * | 9                | CF7244 CC9433 | 8F552F A17232 |
 * | 10               | 9662D4 B966B6 | 634691 9250A2 |
 * | 11               | 3D9755 89A650 | 296A43 5F8F44 |
 * | 12               | 3D95BA 50AD98 | 306C7C 3E987E |
 * | 13               | 538BC2 4DA8BD | 38618C 458BA1 |
 * | 14               | B04F74 D1666D | 884160 A65259 |
 * | 15               | 637482 7B8A97 | 53606E 384654 |
 *
 * @see {@link https://core.telegram.org/bots/api#profile-accent-colors}
 */
export type ProfileAccentColorId =
    | 0
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15;
// === AVAILABLE METHODS ===
export interface ApiMethods {
    /**
     * A simple method for testing your bot's authentication token. Requires no parameters. Returns information about the bot in the form of a {@link BotFullInfo} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getme}
     */
    getMe(args: Empty): BotFullInfo;
}
export interface ApiMethods {
    /**
     * Use this method to log out from the cloud Bot API server before launching the bot locally. You **must** log out the bot before running it locally; otherwise, there is no guarantee that the bot will receive updates. After a successful call, you can immediately log in on a local server, but will not be able to log back in to the cloud Bot API server for 10 minutes. Returns `true` on success. Requires no parameters.
     *
     * @see {@link https://core.telegram.org/bots/api#logout}
     */
    logOut(args: Empty): true;
}
export interface ApiMethods {
    /**
     * Use this method to close the bot instance before moving it from one local server to another. You need to delete the webhook before calling this method to ensure that the bot isn't launched again after server restart. The method will return error 429 in the first 10 minutes after the bot is launched. Returns `true` on success. Requires no parameters.
     *
     * @see {@link https://core.telegram.org/bots/api#close}
     */
    close(args: Empty): true;
}
export interface ApiMethods {
    /**
     * Use this method to send text messages. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendmessage}
     */
    sendMessage(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Text of the message to be sent, 1-4096 characters after entities parsing
         */
        text: string;
        /**
         * Mode for parsing entities in the message text. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in message text, which can be specified instead of _parse_mode_
         */
        entities?: MessageEntity[];
        /**
         * Link preview generation options for the message
         */
        link_preview_options?: LinkPreviewOptions;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
/**
 * #### Formatting options
 *
 * The Bot API supports basic formatting for messages. You can use bold, italic, underlined, strikethrough, spoiler text, block quotations as well as inline links and pre-formatted code in your bots' messages. Telegram clients will render them accordingly. You can specify text entities directly, or use markdown-style or HTML-style formatting.
 *
 * Note that Telegram clients will display an **alert** to the user before opening an inline link ('Open this link?' together with the full URL).
 *
 * Message entities can be nested, providing the following restrictions are met:
 *
 * - If two entities have common characters, then one of them is fully contained inside another.
 * - _bold_, _italic_, _underline_, _strikethrough_, and _spoiler_ entities can contain and can be part of any other entities, except _pre_ and _code_.
 * - _blockquote_ and _expandable_blockquote_ entities can't be nested.
 * - All other entities can't contain each other.
 *
 * Links `tg://user?id=<user_id>` can be used to mention a user by their identifier without using a username. Please note:
 *
 * - These links will work **only** if they are used inside an inline link or in an inline keyboard button. For example, they will not work when used in a message text.
 * - Unless the user is a member of the chat where they were mentioned, these mentions are only guaranteed to work if the user has contacted the bot in private in the past or has sent a callback query to the bot via an inline button and doesn't have Forwarded Messages privacy enabled for the bot.
 *
 * You can find the list of programming and markup languages for which syntax highlighting is supported at {@link https://github.com/TelegramMessenger/libprisma#supported-languages | libprisma#supported-languages}.
 *
 * ##### Date-time entity formatting
 *
 * Date-time entity formatting is specified by a format string, which must adhere to the following regular expression: `r|w?[dD]?[tT]?`.
 *
 * If the format string is empty, the underlying text is displayed as-is; however, the user can still receive the underlying date in their local format. When populated, the format string determines the output based on the presence of the following control characters:
 *
 * - **`r`**: Displays the time relative to the current time. Cannot be combined with any other control characters.
 * - **`w`**: Displays the day of the week in the user's localized language.
 * - **`d`**: Displays the date in short form (e.g., “17.03.22”).
 * - **`D`**: Displays the date in long form (e.g., “March 17, 2022”).
 * - **`t`**: Displays the time in short form (e.g., “22:45”).
 * - **`T`**: Displays the time in long form (e.g., “22:45:00”).
 *
 * ##### MarkdownV2 style
 *
 * To use this mode, pass _MarkdownV2_ in the _parse_mode_ field. Use the following syntax in your message:
 *
 * ````markdown
 * *bold \*text*
 * _italic \*text_
 * __underline__
 * ~strikethrough~
 * ||spoiler||
 * *bold _italic bold ~italic bold strikethrough ||italic bold strikethrough spoiler||~ __underline italic bold___ bold*
 * [inline URL](http://www.example.com/)
 * [inline mention of a user](tg://user?id=123456789)
 * ![👍](tg://emoji?id=5368324170671202286)
 * ![22:45 tomorrow](tg://time?unix=1647531900&format=wDT)
 * ![22:45 tomorrow](tg://time?unix=1647531900&format=t)
 * ![22:45 tomorrow](tg://time?unix=1647531900&format=r)
 * ![22:45 tomorrow](tg://time?unix=1647531900)
 * `inline fixed-width code`
 * ```
 * pre-formatted fixed-width code block
 * ```
 * ```python
 * pre-formatted fixed-width code block written in the Python programming language
 * ```
 * >Block quotation started
 * >Block quotation continued
 * >Block quotation continued
 * >Block quotation continued
 * >The last line of the block quotation
 * **>The expandable block quotation started right after the previous block quotation
 * >It is separated from the previous block quotation by an empty bold entity
 * >Expandable block quotation continued
 * >Hidden by default part of the expandable block quotation started
 * >Expandable block quotation continued
 * >The last line of the expandable block quotation with the expandability mark||
 * ````
 *
 * Please note:
 *
 * - Any character with code between 1 and 126 inclusively can be escaped anywhere with a preceding '\\' character, in which case it is treated as an ordinary character and not a part of the markup. This implies that '\\' character usually must be escaped with a preceding '\\' character.
 * - Inside `pre` and `code` entities, all '`' and '\\' characters must be escaped with a preceding '\\' character.
 * - Inside the `(...)` part of the inline link and custom emoji definition, all ')' and '\\' must be escaped with a preceding '\\' character.
 * - In all other places characters '_', '*', '[', ']', '(', ')', '~', '`', '>', '#', '+', '-', '=', '|', '{', '}', '.', '!' must be escaped with the preceding character '\\'.
 * - In case of ambiguity between `italic` and `underline` entities `__` is always greedily treated from left to right as beginning or end of an `underline` entity, so instead of `___italic underline___` use `___italic underline_**__`, adding an empty bold entity as a separator.
 * - A valid emoji must be provided as an alternative value for the custom emoji. The emoji will be shown instead of the custom emoji in places where a custom emoji cannot be displayed (e.g., system notifications) or if the message is forwarded by a non-premium user. It is recommended to use the emoji from the **emoji** field of the custom emoji {@link Sticker | sticker}.
 * - Custom emoji entities can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
 * - See {@link https://core.telegram.org/bots/api#date-time-entity-formatting | date-time entity formatting} for more details about supported date-time formats.
 *
 * ##### HTML style
 *
 * To use this mode, pass _HTML_ in the _parse_mode_ field. The following tags are currently supported:
 *
 * ```html
 * <b>bold</b>, <strong>bold</strong>
 * <i>italic</i>, <em>italic</em>
 * <u>underline</u>, <ins>underline</ins>
 * <s>strikethrough</s>, <strike>strikethrough</strike>, <del>strikethrough</del>
 * <span class="tg-spoiler">spoiler</span>, <tg-spoiler>spoiler</tg-spoiler>
 * <b>bold <i>italic bold <s>italic bold strikethrough <span class="tg-spoiler">italic bold strikethrough spoiler</span></s> <u>underline italic bold</u></i> bold</b>
 * <a href="http://www.example.com/">inline URL</a>
 * <a href="tg://user?id=123456789">inline mention of a user</a>
 * <tg-emoji emoji-id="5368324170671202286">👍</tg-emoji>
 * <tg-time unix="1647531900" format="wDT">22:45 tomorrow</tg-time>
 * <tg-time unix="1647531900" format="t">22:45 tomorrow</tg-time>
 * <tg-time unix="1647531900" format="r">22:45 tomorrow</tg-time>
 * <tg-time unix="1647531900">22:45 tomorrow</tg-time>
 * <code>inline fixed-width code</code>
 * <pre>pre-formatted fixed-width code block</pre>
 * <pre><code class="language-python">pre-formatted fixed-width code block written in the Python programming language</code></pre>
 * <blockquote>Block quotation started
 * Block quotation continued
 * The last line of the block quotation</blockquote>
 * <blockquote expandable>Expandable block quotation started
 * Expandable block quotation continued
 * Expandable block quotation continued
 * Hidden by default part of the block quotation started
 * Expandable block quotation continued
 * The last line of the block quotation</blockquote>
 * ```
 *
 * Please note:
 *
 * - Only the tags mentioned above are currently supported.
 * - All `<`, `>` and `&` symbols that are not a part of a tag or an HTML entity must be replaced with the corresponding HTML entities (`<` with `&lt;`, `>` with `&gt;` and `&` with `&amp;`).
 * - All numerical HTML entities are supported.
 * - The API currently supports only the following named HTML entities: `&lt;`, `&gt;`, `&amp;` and `&quot;`.
 * - Use nested `pre` and `code` tags to define the programming language for a `pre` entity.
 * - Programming language can't be specified for standalone `code` tags.
 * - A valid emoji must be used as the content of the `tg-emoji` tag. The emoji will be shown instead of the custom emoji in places where a custom emoji cannot be displayed (e.g., system notifications) or if the message is forwarded by a non-premium user. It is recommended to use the emoji from the **emoji** field of the custom emoji {@link Sticker | sticker}.
 * - Custom emoji entities can only be used by bots that purchased additional usernames on {@link https://fragment.com | Fragment} or in the messages directly sent by the bot to private, group and supergroup chats if the owner of the bot has a Telegram Premium subscription.
 * - See {@link https://core.telegram.org/bots/api#date-time-entity-formatting | date-time entity formatting} for more details about supported date-time formats.
 *
 * ##### Markdown style
 *
 * This is a legacy mode, retained for backward compatibility. To use this mode, pass _Markdown_ in the _parse_mode_ field. Use the following syntax in your message:
 *
 * ````markdown
 * *bold text*
 * _italic text_
 * [inline URL](http://www.example.com/)
 * [inline mention of a user](tg://user?id=123456789)
 * `inline fixed-width code`
 * ```
 * pre-formatted fixed-width code block
 * ```
 * ```python
 * pre-formatted fixed-width code block written in the Python programming language
 * ```
 * ````
 *
 * Please note:
 *
 * - Entities must not be nested; use parse mode {@link https://core.telegram.org/bots/api#markdownv2-style | MarkdownV2} instead.
 * - There is no way to specify “underline”, “strikethrough”, “spoiler”, “blockquote”, “expandable_blockquote”, “custom_emoji”, and “date_time” entities; use parse mode {@link https://core.telegram.org/bots/api#markdownv2-style | MarkdownV2} instead.
 * - To escape characters '_', '*', '`', '[' outside of an entity, prepend the character '\\' before them.
 * - Escaping inside entities is not allowed, so the entity must be closed first and reopened again: use `_snake_\__case_` for italic `snake_case` and `*2*\**2=4*` for bold `2*2=4`.
 *
 * @see {@link https://core.telegram.org/bots/api#formatting-options}
 */
export type ParseMode = "MarkdownV2" | "HTML" | "Markdown";
export interface ApiMethods {
    /**
     * Use this method to forward messages of any kind. Service messages and messages with protected content can't be forwarded. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#forwardmessage}
     */
    forwardMessage(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be forwarded; required if the message is forwarded to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * Unique identifier for the chat where the original message was sent (or username of the target bot, supergroup, or channel in the format `@username`)
         */
        from_chat_id: number | string;
        /**
         * New start timestamp for the forwarded video in the message
         */
        video_start_timestamp?: number;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the forwarded message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; only available when forwarding to private chats
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Message identifier in the chat specified in _from_chat_id_
         */
        message_id: number;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to forward multiple messages of any kind. If some of the specified messages can't be found or forwarded, they are skipped. Service messages and messages with protected content can't be forwarded. Album grouping is kept for forwarded messages. On success, an Array of {@link MessageId} of the sent messages is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#forwardmessages}
     */
    forwardMessages(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the messages will be forwarded; required if the messages are forwarded to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * Unique identifier for the chat where the original messages were sent (or username of the target bot, supergroup, or channel in the format `@username`)
         */
        from_chat_id: number | string;
        /**
         * A list of 1-100 identifiers of messages in the chat _from_chat_id_ to forward. The identifiers must be specified in a strictly increasing order.
         */
        message_ids: number[];
        /**
         * Sends the messages {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the forwarded messages from forwarding and saving
         */
        protect_content?: boolean;
    }): MessageId[];
}
export interface ApiMethods {
    /**
     * Use this method to copy messages of any kind. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can't be copied. A quiz {@link Poll | poll} can be copied only if the value of the field _correct_option_ids_ is known to the bot. The method is analogous to the method {@link ApiMethods.forwardMessage | forwardMessage}, but the copied message doesn't have a link to the original message. Returns the {@link MessageId} of the sent message on success.
     *
     * @see {@link https://core.telegram.org/bots/api#copymessage}
     */
    copyMessage(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * Unique identifier for the chat where the original message was sent (or username of the target bot, supergroup, or channel in the format `@username`)
         */
        from_chat_id: number | string;
        /**
         * Message identifier in the chat specified in _from_chat_id_
         */
        message_id: number;
        /**
         * New start timestamp for the copied video in the message
         */
        video_start_timestamp?: number;
        /**
         * New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept.
         */
        caption?: string;
        /**
         * Mode for parsing entities in the new caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the new caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media. Ignored if a new caption isn't specified.
         */
        show_caption_above_media?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; only available when copying to private chats
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): MessageId;
}
export interface ApiMethods {
    /**
     * Use this method to copy messages of any kind. If some of the specified messages can't be found or copied, they are skipped. Service messages, paid media messages, giveaway messages, giveaway winners messages, invoice messages, and widget messages can't be copied. A quiz {@link Poll | poll} can be copied only if the value of the field _correct_option_ids_ is known to the bot. The method is analogous to the method {@link ApiMethods.forwardMessages | forwardMessages}, but the copied messages don't have a link to the original message. Album grouping is kept for copied messages. On success, an Array of {@link MessageId} of the sent messages is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#copymessages}
     */
    copyMessages(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the messages will be sent; required if the messages are sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * Unique identifier for the chat where the original messages were sent (or username of the target bot, supergroup, or channel in the format `@username`)
         */
        from_chat_id: number | string;
        /**
         * A list of 1-100 identifiers of messages in the chat _from_chat_id_ to copy. The identifiers must be specified in a strictly increasing order.
         */
        message_ids: number[];
        /**
         * Sends the messages {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent messages from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to copy the messages without their captions
         */
        remove_caption?: boolean;
    }): MessageId[];
}
export interface ApiMethods {
    /**
     * Use this method to send photos. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendphoto}
     */
    sendPhoto(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Photo to send. Pass a file_id as String to send a photo that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a photo from the Internet, or upload a new photo using multipart/form-data. The photo must be at most 10 MB in size. The photo's width and height must not exceed 10000 in total. Width and height ratio must be at most 20. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        photo: InputFile | string;
        /**
         * Photo caption (may also be used when resending photos by _file_id_), 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the photo caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media
         */
        show_caption_above_media?: boolean;
        /**
         * Pass `true` if the photo needs to be covered with a spoiler animation
         */
        has_spoiler?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send live photos. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendlivephoto}
     */
    sendLivePhoto(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Live photo video to send. The video must be no longer than 10 seconds and must not exceed 10 MB in size. Pass a file_id as String to send a video that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
         */
        live_photo: InputFile | string;
        /**
         * The static photo to send. Pass a file_id as String to send a photo that exists on the Telegram servers (recommended) or upload a new photo using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending live photos by a URL is currently unsupported.
         */
        photo: InputFile | string;
        /**
         * Live photo caption (may also be used when resending live photos by _file_id_), 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the live photo caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media
         */
        show_caption_above_media?: boolean;
        /**
         * Pass `true` if the live photo needs to be covered with a spoiler animation
         */
        has_spoiler?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send audio files, if you want Telegram clients to display them in the music player. Your audio must be in the .MP3 or .M4A format. On success, the sent {@link Message} is returned. Bots can currently send audio files of up to 50 MB in size; this limit may be changed in the future.
     *
     * For sending voice messages, use the {@link ApiMethods.sendVoice | sendVoice} method instead.
     *
     * @see {@link https://core.telegram.org/bots/api#sendaudio}
     */
    sendAudio(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Audio file to send. Pass a file_id as String to send an audio file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an audio file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        audio: InputFile | string;
        /**
         * Audio caption, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the audio caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Duration of the audio in seconds
         */
        duration?: number;
        /**
         * Performer
         */
        performer?: string;
        /**
         * Track name
         */
        title?: string;
        /**
         * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        thumbnail?: InputFile;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send general files. On success, the sent {@link Message} is returned. Bots can currently send files of any type of up to 50 MB in size; this limit may be changed in the future.
     *
     * @see {@link https://core.telegram.org/bots/api#senddocument}
     */
    sendDocument(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * File to send. Pass a file_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        document: InputFile | string;
        /**
         * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        thumbnail?: InputFile;
        /**
         * Document caption (may also be used when resending documents by _file_id_), 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the document caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Disables automatic server-side content type detection for files uploaded using multipart/form-data
         */
        disable_content_type_detection?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send video files; Telegram clients support MPEG4 videos (other formats may be sent as {@link Document}). On success, the sent {@link Message} is returned. Bots can currently send video files of up to 50 MB in size; this limit may be changed in the future.
     *
     * @see {@link https://core.telegram.org/bots/api#sendvideo}
     */
    sendVideo(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Video to send. Pass a file_id as String to send a video that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a video from the Internet, or upload a new video using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        video: InputFile | string;
        /**
         * Duration of sent video in seconds
         */
        duration?: number;
        /**
         * Video width
         */
        width?: number;
        /**
         * Video height
         */
        height?: number;
        /**
         * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        thumbnail?: InputFile;
        /**
         * Cover for the video in the message. Pass a file_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new one using multipart/form-data under \<file_attach_name> name. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        cover?: InputFile | string;
        /**
         * Start timestamp for the video in the message
         */
        start_timestamp?: number;
        /**
         * Video caption (may also be used when resending videos by _file_id_), 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the video caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media
         */
        show_caption_above_media?: boolean;
        /**
         * Pass `true` if the video needs to be covered with a spoiler animation
         */
        has_spoiler?: boolean;
        /**
         * Pass `true` if the uploaded video is suitable for streaming
         */
        supports_streaming?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send animation files (GIF or H.264/MPEG-4 AVC video without sound). On success, the sent {@link Message} is returned. Bots can currently send animation files of up to 50 MB in size; this limit may be changed in the future.
     *
     * @see {@link https://core.telegram.org/bots/api#sendanimation}
     */
    sendAnimation(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Animation to send. Pass a file_id as String to send an animation that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get an animation from the Internet, or upload a new animation using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        animation: InputFile | string;
        /**
         * Duration of sent animation in seconds
         */
        duration?: number;
        /**
         * Animation width
         */
        width?: number;
        /**
         * Animation height
         */
        height?: number;
        /**
         * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        thumbnail?: InputFile;
        /**
         * Animation caption (may also be used when resending animations by _file_id_), 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the animation caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media
         */
        show_caption_above_media?: boolean;
        /**
         * Pass `true` if the animation needs to be covered with a spoiler animation
         */
        has_spoiler?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send audio files, if you want Telegram clients to display the file as a playable voice message. For this to work, your audio must be in an .OGG file encoded with OPUS, or in .MP3 format, or in .M4A format (other formats may be sent as {@link Audio} or {@link Document}). On success, the sent {@link Message} is returned. Bots can currently send voice messages of up to 50 MB in size; this limit may be changed in the future.
     *
     * @see {@link https://core.telegram.org/bots/api#sendvoice}
     */
    sendVoice(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Audio file to send. Pass a file_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        voice: InputFile | string;
        /**
         * Voice message caption, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the voice message caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Duration of the voice message in seconds
         */
        duration?: number;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send a rounded square MPEG4 video up to 1 minute long. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendvideonote}
     */
    sendVideoNote(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Video note to send. Pass a file_id as String to send a video note that exists on the Telegram servers (recommended) or upload a new video using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Sending video notes by a URL is currently unsupported.
         */
        video_note: InputFile | string;
        /**
         * Duration of sent video in seconds
         */
        duration?: number;
        /**
         * Video width and height, i.e. diameter of the video message
         */
        length?: number;
        /**
         * Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can only be uploaded as a new file, so you can pass “attach://\<file_attach_name>” if the thumbnail was uploaded using multipart/form-data under \<file_attach_name>. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        thumbnail?: InputFile;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send a message with an {@link https://core.telegram.org/bots/widgets | HTML widget}. Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can't be forwarded. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendwidget}
     */
    sendWidget(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * HTML code of the widget, 1-32768 bytes. The code must not exceed 4096 bytes when compressed by zlib with the maximum compression level.
         */
        html: string;
        /**
         * Width of the widget in logical pixels; omit if the widget must occupy the whole width of the message bubble. The width is clamped by the app to the range from 200 to the maximum width of the message bubble.
         */
        width?: number;
        /**
         * Height of the widget in logical pixels; omit if the height of the widget isn't fixed. The height is clamped by the app to the range 50-600.
         */
        height?: number;
        /**
         * Public data of the widget, 0-1024 bytes, which will be available wherever the widget is shown. If the widget is shared, then all messages with it will have the same public data.
         */
        public_data?: string;
        /**
         * Data of the widget, which is specific to the message, 0-1024 bytes
         */
        chat_data?: string;
        /**
         * Widget caption, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the widget caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the widget
         */
        show_caption_above_media?: boolean;
        /**
         * Pass `true` to allow the widget to send queries to the bot
         */
        allow_queries?: boolean;
        /**
         * Pass `true` to create a shared widget, which can be sent again using the method {@link ApiMethods.sendSharedWidget | sendSharedWidget}
         */
        is_shared?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to resend a shared widget created by the bot. Currently, in the production environment, widgets can be sent only to private chats, and sent widgets automatically have protected content and therefore can't be forwarded. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendsharedwidget}
     */
    sendSharedWidget(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Unique identifier of the shared widget
         */
        widget_id: string;
        /**
         * Data of the widget, which is specific to the message, 0-1024 bytes
         */
        chat_data?: string;
        /**
         * Widget caption, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the widget caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the widget
         */
        show_caption_above_media?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send paid media. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendpaidmedia}
     */
    sendPaidMedia(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. If the chat is a channel, all Telegram Star proceeds from this media will be credited to the chat's balance. Otherwise, they will be credited to the bot's balance.
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * The number of Telegram Stars that must be paid to buy access to the media; 1-25000
         */
        star_count: number;
        /**
         * An Array describing the media to be sent; up to 10 items
         */
        media: InputPaidMedia[];
        /**
         * Bot-defined paid media payload, 0-128 bytes. This will not be displayed to the user; use it for your internal processes.
         */
        payload?: string;
        /**
         * Media caption, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the media caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media
         */
        show_caption_above_media?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send a group of photos, live photos, videos, documents or audios as an album. Documents and audio files can only be grouped in an album with messages of the same type. On success, an Array of {@link Message} objects that were sent is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendmediagroup}
     */
    sendMediaGroup(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the messages will be sent; required if the messages are sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An Array describing messages to be sent, must include 2-10 items
         */
        media:
            | Array<InputMediaAudio>
            | Array<InputMediaDocument>
            | Array<InputMediaLivePhoto | InputMediaPhoto | InputMediaVideo>;
        /**
         * Sends messages {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent messages from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
    }): Message[];
}
export interface ApiMethods {
    /**
     * Use this method to send a point on the map. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendlocation}
     */
    sendLocation(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Latitude of the location
         */
        latitude: number;
        /**
         * Longitude of the location
         */
        longitude: number;
        /**
         * The radius of uncertainty for the location, measured in meters; 0-1500
         */
        horizontal_accuracy?: number;
        /**
         * Period in seconds during which the location will be updated (see {@link https://telegram.org/blog/live-locations | Live Locations}), must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely. Must be 0 for ephemeral messages.
         */
        live_period?: number;
        /**
         * For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.
         */
        heading?: number;
        /**
         * For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.
         */
        proximity_alert_radius?: number;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send information about a venue. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendvenue}
     */
    sendVenue(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Latitude of the venue
         */
        latitude: number;
        /**
         * Longitude of the venue
         */
        longitude: number;
        /**
         * Name of the venue
         */
        title: string;
        /**
         * Address of the venue
         */
        address: string;
        /**
         * Foursquare identifier of the venue
         */
        foursquare_id?: string;
        /**
         * Foursquare type of the venue, if known. (For example, “arts_entertainment/default”, “arts_entertainment/aquarium” or “food/icecream”.)
         */
        foursquare_type?: string;
        /**
         * Google Places identifier of the venue
         */
        google_place_id?: string;
        /**
         * Google Places type of the venue. (See {@link https://developers.google.com/places/web-service/supported_types | supported types}.)
         */
        google_place_type?: string;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send phone contacts. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendcontact}
     */
    sendContact(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Contact's phone number
         */
        phone_number: string;
        /**
         * Contact's first name
         */
        first_name: string;
        /**
         * Contact's last name
         */
        last_name?: string;
        /**
         * Additional data about the contact in the form of a {@link https://en.wikipedia.org/wiki/VCard | vCard}, 0-2048 bytes
         */
        vcard?: string;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send a native poll. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendpoll}
     */
    sendPoll(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. Polls can't be sent to channel direct messages chats.
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Poll question, 1-300 characters
         */
        question: string;
        /**
         * Mode for parsing entities in the question. See {@link ParseMode | formatting options} for more details. Currently, only custom emoji entities are allowed.
         */
        question_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the poll question. It can be specified instead of _question_parse_mode_.
         */
        question_entities?: MessageEntity[];
        /**
         * A list of 1-12 answer options
         */
        options: InputPollOption[];
        /**
         * `true`, if the poll needs to be anonymous, defaults to `true`
         */
        is_anonymous?: boolean;
        /**
         * Poll type, “quiz” or “regular”, defaults to “regular”
         */
        type?: "regular" | "quiz";
        /**
         * Pass `true` if the poll allows multiple answers, defaults to `false`
         */
        allows_multiple_answers?: boolean;
        /**
         * Pass `true` if the poll allows changing the chosen answer options, defaults to `false` for quizzes and to `true` for regular polls
         */
        allows_revoting?: boolean;
        /**
         * Pass `true` if the poll options must be shown in random order
         */
        shuffle_options?: boolean;
        /**
         * Pass `true` if answer options can be added to the poll after creation; not supported for anonymous polls and quizzes
         */
        allow_adding_options?: boolean;
        /**
         * Pass `true` if poll results must be shown only after the poll closes
         */
        hide_results_until_closes?: boolean;
        /**
         * Pass `true` if voting is limited to users who have been members of the chat where the poll is being sent for more than 24 hours; for channel chats only
         */
        members_only?: boolean;
        /**
         * A list of 0-12 two-letter {@link https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 | ISO 3166-1 alpha-2} country codes indicating the countries from which users can vote in the poll; for channel chats only. Use “FT” as a country code to allow users with anonymous numbers to vote. If omitted or empty, then users from any country can participate in the poll.
         */
        country_codes?: string[];
        /**
         * A list of monotonically increasing 0-based identifiers of the correct answer options, required for polls in quiz mode
         */
        correct_option_ids?: number[];
        /**
         * Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing
         */
        explanation?: string;
        /**
         * Mode for parsing entities in the explanation. See {@link ParseMode | formatting options} for more details.
         */
        explanation_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the poll explanation. It can be specified instead of _explanation_parse_mode_.
         */
        explanation_entities?: MessageEntity[];
        /**
         * Media added to the quiz explanation
         */
        explanation_media?: InputPollMedia;
        /**
         * Amount of time in seconds the poll will be active after creation, 5-2628000. Can't be used together with _close_date_.
         */
        open_period?: number;
        /**
         * Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 2628000 seconds in the future. Can't be used together with _open_period_.
         */
        close_date?: number;
        /**
         * Pass `true` if the poll needs to be immediately closed. This can be useful for poll preview.
         */
        is_closed?: boolean;
        /**
         * Description of the poll to be sent, 0-1024 characters after entities parsing
         */
        description?: string;
        /**
         * Mode for parsing entities in the poll description. See {@link ParseMode | formatting options} for more details.
         */
        description_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the poll description, which can be specified instead of _description_parse_mode_
         */
        description_entities?: MessageEntity[];
        /**
         * Media added to the poll description
         */
        media?: InputPollMedia;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send a checklist on behalf of a connected business account. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendchecklist}
     */
    sendChecklist(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id: string;
        /**
         * Unique identifier for the target chat or username of the target bot in the format `@username`
         */
        chat_id: number | string;
        /**
         * An object for the checklist to send
         */
        checklist: InputChecklist;
        /**
         * Sends the message silently. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message
         */
        message_effect_id?: string;
        /**
         * An object for description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to send an animated emoji that will display a random value. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#senddice}
     */
    sendDice(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * Emoji on which the dice throw animation is based. Currently, must be one of “🎲”, “🎯”, “🏀”, “⚽”, “🎳”, or “🎰”. Dice can have values 1-6 for “🎲”, “🎯” and “🎳”, values 1-5 for “🏀” and “⚽”, and values 1-64 for “🎰”. Defaults to “🎲”.
         */
        emoji?: "🎲" | "🎯" | "🏀" | "⚽" | "🎳" | "🎰";
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to stream a partial message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call {@link ApiMethods.sendMessage | sendMessage} with the complete message to persist it in the user's chat. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#sendmessagedraft}
     */
    sendMessageDraft(args: {
        /**
         * Unique identifier for the target private chat
         */
        chat_id: number;
        /**
         * Unique identifier for the target message thread
         */
        message_thread_id?: number;
        /**
         * Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation.
         */
        draft_id: number;
        /**
         * Text of the message to be sent, 0-4096 characters after entities parsing. Pass an empty text to show a “Thinking…” placeholder.
         */
        text?: string;
        /**
         * Mode for parsing entities in the message text. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in message text, which can be specified instead of _parse_mode_
         */
        entities?: MessageEntity[];
        /**
         * Pass `true` to show the user a button to stop further drafts. The bot will receive an {@link Update} “stopped_message_generation” if the user presses the button.
         */
        can_stop?: boolean;
        /**
         * Pass `true` to keep the draft in the chat when the button is pressed. The draft will still disappear after a short time or if the bot sends a message. To fully preserve the partial draft, the bot should send it as a new message.
         */
        keep_on_stop?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method when you need to tell the user that something is happening on the bot's side. The status is set for 5 seconds or less (when a message arrives from your bot, Telegram clients clear its typing status). Returns `true` on success.
     *
     * > Example: The {@link https://t.me/imagebot | ImageBot} needs some time to process a request and upload the image. Instead of sending a text message along the lines of “Retrieving image, please wait…”, the bot may use {@link ApiMethods.sendChatAction | sendChatAction} with _action_ = _upload_photo_. The user will see a “sending photo” status for the bot.
     *
     * We only recommend using this method when a response from the bot will take a **noticeable** amount of time to arrive.
     *
     * @see {@link https://core.telegram.org/bots/api#sendchataction}
     */
    sendChatAction(args: {
        /**
         * Unique identifier of the business connection on behalf of which the action will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot or supergroup in the format `@username`. Channel chats and channel direct messages chats aren't supported.
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread or topic of a forum; for supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Type of action to broadcast. Choose one, depending on what the user is about to receive: _typing_ for {@link ApiMethods.sendMessage | text messages}, _upload_photo_ for {@link ApiMethods.sendPhoto | photos}, _record_video_ or _upload_video_ for {@link ApiMethods.sendVideo | videos}, _record_voice_ or _upload_voice_ for {@link ApiMethods.sendVoice | voice notes}, _upload_document_ for {@link ApiMethods.sendDocument | general files}, _choose_sticker_ for {@link ApiMethods.sendSticker | stickers}, _find_location_ for {@link ApiMethods.sendLocation | location data}, _record_video_note_ or _upload_video_note_ for {@link ApiMethods.sendVideoNote | video notes}.
         */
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
            | "upload_video_note";
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the chosen reactions on a message. Service messages of some types can't be reacted to. Automatically forwarded messages from a channel to its discussion group have the same available reactions as messages in the channel. Bots can't use paid reactions. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmessagereaction}
     */
    setMessageReaction(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the target message. If the message belongs to a media group, the reaction is set to the first non-deleted message in the group instead.
         */
        message_id: number;
        /**
         * A list of reaction types to set on the message. Currently, as non-premium users, bots can set up to one reaction per message. A custom emoji reaction can be used if it is either already present on the message or explicitly allowed by chat administrators. Paid reactions can't be used by bots.
         */
        reaction?: ReactionType[];
        /**
         * Pass `true` to set the reaction with a big animation
         */
        is_big?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get a list of profile pictures for a user. Returns a {@link UserProfilePhotos} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getuserprofilephotos}
     */
    getUserProfilePhotos(args: {
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Sequential number of the first photo to be returned. By default, all photos are returned.
         */
        offset?: number;
        /**
         * Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.
         */
        limit?: number;
    }): UserProfilePhotos;
}
export interface ApiMethods {
    /**
     * Use this method to get a list of profile audios for a user. Returns a {@link UserProfileAudios} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getuserprofileaudios}
     */
    getUserProfileAudios(args: {
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Sequential number of the first audio to be returned. By default, all audios are returned.
         */
        offset?: number;
        /**
         * Limits the number of audios to be retrieved. Values between 1-100 are accepted. Defaults to 100.
         */
        limit?: number;
    }): UserProfileAudios;
}
export interface ApiMethods {
    /**
     * Changes the emoji status for a given user that previously allowed the bot to manage their emoji status via the Mini App method {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | requestEmojiStatusAccess}. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setuseremojistatus}
     */
    setUserEmojiStatus(args: {
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Custom emoji identifier of the emoji status to set. Pass an empty string to remove the status.
         */
        emoji_status_custom_emoji_id?: string;
        /**
         * Expiration date of the emoji status, if any
         */
        emoji_status_expiration_date?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get basic information about a file and prepare it for downloading. For the moment, bots can download files of up to 20MB in size. On success, a {@link File} object is returned. The file can then be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`, where `<file_path>` is taken from the response. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling {@link ApiMethods.getFile | getFile} again.
     *
     * **Note:** This function may not preserve the original file name and MIME type. You should save the file's MIME type and name (if available) when the File object is received.
     *
     * @see {@link https://core.telegram.org/bots/api#getfile}
     */
    getFile(args: {
        /**
         * File identifier to get information about
         */
        file_id: string;
    }): File;
}
export interface ApiMethods {
    /**
     * Use this method to ban a user in a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the chat on their own using invite links, etc., unless {@link ApiMethods.unbanChatMember | unbanned} first. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#banchatmember}
     */
    banChatMember(args: {
        /**
         * Unique identifier for the target group or username of the target supergroup or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Date when the user will be unbanned; Unix time. If the user is banned for more than 366 days or less than 30 seconds from the current time, they are considered to be banned forever. Applied for supergroups and channels only.
         */
        until_date?: number;
        /**
         * Pass `true` to delete all messages from the chat for the user that is being removed. If `false`, the user will be able to see messages in the group that were sent before the user was removed. Always `true` for supergroups and channels.
         */
        revoke_messages?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to unban a previously banned user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter _only_if_banned_. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unbanchatmember}
     */
    unbanChatMember(args: {
        /**
         * Unique identifier for the target group or username of the target supergroup or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Do nothing if the user is not banned
         */
        only_if_banned?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate administrator rights. Pass `true` for all permissions to lift restrictions from a user. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#restrictchatmember}
     */
    restrictChatMember(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * An object for new user permissions
         */
        permissions: ChatPermissions;
        /**
         * Pass `true` if chat permissions are set independently. Otherwise, the _can_send_other_messages_ and _can_add_web_page_previews_ permissions will imply the _can_send_messages_, _can_send_audios_, _can_send_documents_, _can_send_photos_, _can_send_videos_, _can_send_video_notes_, and _can_send_voice_notes_ permissions; the _can_send_polls_ permission will imply the _can_send_messages_ permission.
         */
        use_independent_chat_permissions?: boolean;
        /**
         * Date when restrictions will be lifted for the user; Unix time. If the user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever.
         */
        until_date?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Pass `false` for all boolean parameters to demote a user. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#promotechatmember}
     */
    promoteChatMember(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Pass `true` if the administrator's presence in the chat is hidden
         */
        is_anonymous?: boolean;
        /**
         * Pass `true` if the administrator can access the chat event log, get boost list, see hidden supergroup and channel members, report spam messages, ignore slow mode, and send messages to the chat without paying Telegram Stars. Implied by any other administrator privilege.
         */
        can_manage_chat?: boolean;
        /**
         * Pass `true` if the administrator can delete messages of other users
         */
        can_delete_messages?: boolean;
        /**
         * Pass `true` if the administrator can manage video chats
         */
        can_manage_video_chats?: boolean;
        /**
         * Pass `true` if the administrator can restrict, ban or unban chat members, or access supergroup statistics. For backward compatibility, defaults to `true` for promotions of channel administrators.
         */
        can_restrict_members?: boolean;
        /**
         * Pass `true` if the administrator can add new administrators with a subset of their own privileges or demote administrators that they have promoted, directly or indirectly (promoted by administrators that were appointed by him)
         */
        can_promote_members?: boolean;
        /**
         * Pass `true` if the administrator can change the chat title, photo and other settings
         */
        can_change_info?: boolean;
        /**
         * Pass `true` if the administrator can invite new users to the chat
         */
        can_invite_users?: boolean;
        /**
         * Pass `true` if the administrator can post stories to the chat
         */
        can_post_stories?: boolean;
        /**
         * Pass `true` if the administrator can edit stories posted by other users, post stories to the chat page, pin chat stories, and access the chat's story archive
         */
        can_edit_stories?: boolean;
        /**
         * Pass `true` if the administrator can delete stories posted by other users
         */
        can_delete_stories?: boolean;
        /**
         * Pass `true` if the administrator can post messages in the channel, approve suggested posts, or access channel statistics; for channels only
         */
        can_post_messages?: boolean;
        /**
         * Pass `true` if the administrator can edit messages of other users and can pin messages; for channels only
         */
        can_edit_messages?: boolean;
        /**
         * Pass `true` if the administrator can pin messages; for supergroups only
         */
        can_pin_messages?: boolean;
        /**
         * Pass `true` if the user is allowed to create, rename, close, and reopen forum topics; for supergroups only
         */
        can_manage_topics?: boolean;
        /**
         * Pass `true` if the administrator can manage direct messages within the channel and decline suggested posts; for channels only
         */
        can_manage_direct_messages?: boolean;
        /**
         * Pass `true` if the administrator can edit the tags of regular members; for groups and supergroups only
         */
        can_manage_tags?: boolean;
        /**
         * Pass `true` if the administrator can manage chat welcome messages or directly send them in the case of bots
         */
        can_send_welcome_messages?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatadministratorcustomtitle}
     */
    setChatAdministratorCustomTitle(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * New custom title for the administrator; 0-16 characters, emoji are not allowed
         */
        custom_title: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set a tag for a regular member in a group or a supergroup. The bot must be an administrator in the chat for this to work and must have the _can_manage_tags_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatmembertag}
     */
    setChatMemberTag(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * New tag for the member; 0-16 characters, emoji are not allowed
         */
        tag?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to ban a channel chat in a supergroup or a channel. Until the chat is {@link ApiMethods.unbanChatSenderChat | unbanned}, the owner of the banned chat won't be able to send messages on behalf of **any of their channels**. The bot must be an administrator in the supergroup or channel for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#banchatsenderchat}
     */
    banChatSenderChat(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target sender chat
         */
        sender_chat_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to unban a previously banned channel chat in a supergroup or channel. The bot must be an administrator for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unbanchatsenderchat}
     */
    unbanChatSenderChat(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target sender chat
         */
        sender_chat_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the _can_restrict_members_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatpermissions}
     */
    setChatPermissions(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * An object for new default chat permissions
         */
        permissions: ChatPermissions;
        /**
         * Pass `true` if chat permissions are set independently. Otherwise, the _can_send_other_messages_ and _can_add_web_page_previews_ permissions will imply the _can_send_messages_, _can_send_audios_, _can_send_documents_, _can_send_photos_, _can_send_videos_, _can_send_video_notes_, and _can_send_voice_notes_ permissions; the _can_send_polls_ permission will imply the _can_send_messages_ permission.
         */
        use_independent_chat_permissions?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to generate a new primary invite link for a chat; any previously generated primary link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the new invite link as `string` on success.
     *
     * > Note: Each administrator in a chat generates their own invite links. Bots can't use invite links generated by other administrators. If you want your bot to work with invite links, it will need to generate its own link using {@link ApiMethods.exportChatInviteLink | exportChatInviteLink} or by calling the {@link ApiMethods.getChat | getChat} method. If your bot needs to generate a new primary invite link replacing its previous one, use {@link ApiMethods.exportChatInviteLink | exportChatInviteLink} again.
     *
     * @see {@link https://core.telegram.org/bots/api#exportchatinvitelink}
     */
    exportChatInviteLink(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
    }): string;
}
export interface ApiMethods {
    /**
     * Use this method to create an additional invite link for a chat. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. The link can be revoked using the method {@link ApiMethods.revokeChatInviteLink | revokeChatInviteLink}. Returns the new invite link as a {@link ChatInviteLink} object.
     *
     * @see {@link https://core.telegram.org/bots/api#createchatinvitelink}
     */
    createChatInviteLink(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Invite link name; 0-32 characters
         */
        name?: string;
        /**
         * Point in time (Unix timestamp) when the link will expire
         */
        expire_date?: number;
        /**
         * The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999
         */
        member_limit?: number;
        /**
         * `true`, if users joining the chat via the link need to be approved by chat administrators. If `true`, _member_limit_ can't be specified.
         */
        creates_join_request?: boolean;
    }): ChatInviteLink;
}
export interface ApiMethods {
    /**
     * Use this method to edit a non-primary invite link created by the bot. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the edited invite link as a {@link ChatInviteLink} object.
     *
     * @see {@link https://core.telegram.org/bots/api#editchatinvitelink}
     */
    editChatInviteLink(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * The invite link to edit
         */
        invite_link: string;
        /**
         * Invite link name; 0-32 characters
         */
        name?: string;
        /**
         * Point in time (Unix timestamp) when the link will expire
         */
        expire_date?: number;
        /**
         * The maximum number of users that can be members of the chat simultaneously after joining the chat via this invite link; 1-99999
         */
        member_limit?: number;
        /**
         * `true`, if users joining the chat via the link need to be approved by chat administrators. If `true`, _member_limit_ can't be specified.
         */
        creates_join_request?: boolean;
    }): ChatInviteLink;
}
export interface ApiMethods {
    /**
     * Use this method to create a {@link https://telegram.org/blog/superchannels-star-reactions-subscriptions#star-subscriptions | subscription invite link} for a channel chat. The bot must have the _can_invite_users_ administrator right. The link can be edited using the method {@link ApiMethods.editChatSubscriptionInviteLink | editChatSubscriptionInviteLink} or revoked using the method {@link ApiMethods.revokeChatInviteLink | revokeChatInviteLink}. Returns the new invite link as a {@link ChatInviteLink} object.
     *
     * @see {@link https://core.telegram.org/bots/api#createchatsubscriptioninvitelink}
     */
    createChatSubscriptionInviteLink(args: {
        /**
         * Unique identifier for the target channel chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Invite link name; 0-32 characters
         */
        name?: string;
        /**
         * The number of seconds the subscription will be active for before the next payment. Currently, it must always be 2592000 (30 days).
         */
        subscription_period: 2592000;
        /**
         * The amount of Telegram Stars a user must pay initially and after each subsequent subscription period to be a member of the chat; 1-10000
         */
        subscription_price: number;
    }): ChatInviteLink;
}
export interface ApiMethods {
    /**
     * Use this method to edit a subscription invite link created by the bot. The bot must have the _can_invite_users_ administrator right. Returns the edited invite link as a {@link ChatInviteLink} object.
     *
     * @see {@link https://core.telegram.org/bots/api#editchatsubscriptioninvitelink}
     */
    editChatSubscriptionInviteLink(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * The invite link to edit
         */
        invite_link: string;
        /**
         * Invite link name; 0-32 characters
         */
        name?: string;
    }): ChatInviteLink;
}
export interface ApiMethods {
    /**
     * Use this method to revoke an invite link created by the bot. If the primary link is revoked, a new link is automatically generated. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns the revoked invite link as a {@link ChatInviteLink} object.
     *
     * @see {@link https://core.telegram.org/bots/api#revokechatinvitelink}
     */
    revokeChatInviteLink(args: {
        /**
         * Unique identifier of the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * The invite link to revoke
         */
        invite_link: string;
    }): ChatInviteLink;
}
export interface ApiMethods {
    /**
     * Use this method to approve a chat join request. The bot must be an administrator in the chat for this to work and must have the _can_invite_users_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#approvechatjoinrequest}
     */
    approveChatJoinRequest(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to decline a chat join request. The bot must be an administrator in the chat for this to work and must have the _can_invite_users_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#declinechatjoinrequest}
     */
    declineChatJoinRequest(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to process a received chat join request query. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#answerchatjoinrequestquery}
     */
    answerChatJoinRequestQuery(args: {
        /**
         * Unique identifier of the join request query
         */
        chat_join_request_query_id: string;
        /**
         * Result of the query. Must be either “approve” to allow the user to join the chat, “decline” to disallow the user to join the chat, or “queue” to leave the decision to other administrators.
         */
        result: "approve" | "decline" | "queue";
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to process a received chat join request query by showing a Mini App to the user before deciding the outcome. Call {@link ApiMethods.answerChatJoinRequestQuery | answerChatJoinRequestQuery} to resolve the join request query based on the user interaction with the Mini App. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#sendchatjoinrequestwebapp}
     */
    sendChatJoinRequestWebApp(args: {
        /**
         * Unique identifier of the join request query
         */
        chat_join_request_query_id: string;
        /**
         * An HTTPS URL of a Web App to be opened with additional data as specified in {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | Initializing Web Apps}
         */
        web_app_url: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set a new profile photo for the chat. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatphoto}
     */
    setChatPhoto(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * New chat photo, uploaded using multipart/form-data
         */
        photo: InputFile;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete a chat photo. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletechatphoto}
     */
    deleteChatPhoto(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchattitle}
     */
    setChatTitle(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * New chat title, 1-128 characters
         */
        title: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatdescription}
     */
    setChatDescription(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * New chat description, 0-255 characters
         */
        description?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to add a message to the list of pinned messages in a chat. In private chats and channel direct messages chats, all non-service messages can be pinned. Conversely, the bot must be an administrator with the 'can_pin_messages' right or the 'can_edit_messages' right to pin messages in groups and channels respectively. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#pinchatmessage}
     */
    pinChatMessage(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be pinned
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of a message to pin
         */
        message_id: number;
        /**
         * Pass `true` if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats.
         */
        disable_notification?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to remove a message from the list of pinned messages in a chat. In private chats and channel direct messages chats, all messages can be unpinned. Conversely, the bot must be an administrator with the 'can_pin_messages' right or the 'can_edit_messages' right to unpin messages in groups and channels respectively. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unpinchatmessage}
     */
    unpinChatMessage(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be unpinned
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the message to unpin. Required if _business_connection_id_ is specified. If not specified, the most recent pinned message (by sending date) will be unpinned.
         */
        message_id?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to clear the list of pinned messages in a chat. In private chats and channel direct messages chats, no additional rights are required to unpin all pinned messages. Conversely, the bot must be an administrator with the 'can_pin_messages' right or the 'can_edit_messages' right to unpin all pinned messages in groups and channels respectively. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unpinallchatmessages}
     */
    unpinAllChatMessages(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method for your bot to leave a group, supergroup or channel. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#leavechat}
     */
    leaveChat(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`. Channel direct messages chats aren't supported; leave the corresponding channel instead.
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get up-to-date information about the chat. Returns a {@link ChatFullInfo} object on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getchat}
     */
    getChat(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`
         */
        chat_id: number | string;
    }): ChatFullInfo;
}
export interface ApiMethods {
    /**
     * Use this method to get a list of administrators in a chat. Returns an Array of {@link ChatMember} objects.
     *
     * @see {@link https://core.telegram.org/bots/api#getchatadministrators}
     */
    getChatAdministrators(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Pass `true` to additionally receive all bots that are administrators of the chat. By default, bots other than the current bot are omitted.
         */
        return_bots?: boolean;
    }): Array<ChatMemberOwner | ChatMemberAdministrator>;
}
export interface ApiMethods {
    /**
     * Use this method to get the number of members in a chat. Returns `number` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getchatmembercount}
     */
    getChatMemberCount(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`
         */
        chat_id: number | string;
    }): number;
}
export interface ApiMethods {
    /**
     * Use this method to get information about a member of a chat. The method is only guaranteed to work for other users if the bot is an administrator in the chat. Returns a {@link ChatMember} object on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getchatmember}
     */
    getChatMember(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
    }): ChatMember;
}
export interface ApiMethods {
    /**
     * Use this method to get the list of backdrops, which can be used as the background of a theme of the screen for sharing a link to a user or a chat. Requires no parameters. Returns a {@link ChatShareThemeBackdrops} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getchatsharethemebackdrops}
     */
    getChatShareThemeBackdrops(args: Empty): ChatShareThemeBackdrops;
}
export interface ApiMethods {
    /**
     * Use this method to get the last messages from the personal chat (i.e., the chat currently added to their profile) of a given user. On success, an Array of {@link Message} objects is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#getuserpersonalchatmessages}
     */
    getUserPersonalChatMessages(args: {
        /**
         * Unique identifier for the target user
         */
        user_id: number;
        /**
         * The maximum number of messages to return; 1-20
         */
        limit: number;
    }): Message[];
}
export interface ApiMethods {
    /**
     * Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can_set_sticker_set_ optionally returned in {@link ApiMethods.getChat | getChat} requests to check if the bot can use this method. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatstickerset}
     */
    setChatStickerSet(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Name of the sticker set to be set as the group sticker set
         */
        sticker_set_name: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete a group sticker set from a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate administrator rights. Use the field _can_set_sticker_set_ optionally returned in {@link ApiMethods.getChat | getChat} requests to check if the bot can use this method. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletechatstickerset}
     */
    deleteChatStickerSet(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get custom emoji stickers, which can be used as a forum topic icon by any user. Requires no parameters. Returns an Array of {@link Sticker} objects.
     *
     * @see {@link https://core.telegram.org/bots/api#getforumtopiciconstickers}
     */
    getForumTopicIconStickers(args: Empty): Sticker[];
}
export interface ApiMethods {
    /**
     * Use this method to create a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. In the case of a private chat, a link to the topic can be created in the format `https://t.me/<bot_username>/<message_thread_id>`; the link opens the topic only for the user. Returns information about the created topic as a {@link ForumTopic} object.
     *
     * @see {@link https://core.telegram.org/bots/api#createforumtopic}
     */
    createForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Topic name, 1-128 characters
         */
        name: string;
        /**
         * Color of the topic icon in RGB format. Currently, must be one of 7322096 (0x6FB9F0), 16766590 (0xFFD67E), 13338331 (0xCB86DB), 9367192 (0x8EEE98), 16749490 (0xFF93B2), or 16478047 (0xFB6F5F).
         */
        icon_color?:
            | 0x6FB9F0
            | 0xFFD67E
            | 0xCB86DB
            | 0x8EEE98
            | 0xFF93B2
            | 0xFB6F5F;
        /**
         * Unique identifier of the custom emoji shown as the topic icon. Use {@link ApiMethods.getForumTopicIconStickers | getForumTopicIconStickers} to get all allowed custom emoji identifiers.
         */
        icon_custom_emoji_id?: string;
    }): ForumTopic;
}
export interface ApiMethods {
    /**
     * Use this method to edit the name and icon of a topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right, unless it is the creator of the topic. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#editforumtopic}
     */
    editForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread of the forum topic
         */
        message_thread_id: number;
        /**
         * New topic name, 0-128 characters. If not specified or empty, the current name of the topic will be kept.
         */
        name?: string;
        /**
         * New unique identifier of the custom emoji shown as the topic icon. Use {@link ApiMethods.getForumTopicIconStickers | getForumTopicIconStickers} to get all allowed custom emoji identifiers. Pass an empty string to remove the icon. If not specified, the current icon will be kept.
         */
        icon_custom_emoji_id?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to close an open topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right, unless it is the creator of the topic. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#closeforumtopic}
     */
    closeForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread of the forum topic
         */
        message_thread_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to reopen a closed topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right, unless it is the creator of the topic. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#reopenforumtopic}
     */
    reopenForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread of the forum topic
         */
        message_thread_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete a forum topic along with all its messages in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_delete_messages_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deleteforumtopic}
     */
    deleteForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread of the forum topic
         */
        message_thread_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to clear the list of pinned messages in a forum topic in a forum supergroup chat or a private chat with a user. In the case of a supergroup chat the bot must be an administrator in the chat for this to work and must have the _can_pin_messages_ administrator right in the supergroup. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unpinallforumtopicmessages}
     */
    unpinAllForumTopicMessages(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread of the forum topic
         */
        message_thread_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to edit the name of the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#editgeneralforumtopic}
     */
    editGeneralForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * New topic name, 1-128 characters
         */
        name: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to close an open 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#closegeneralforumtopic}
     */
    closeGeneralForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to reopen a closed 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. The topic will be automatically unhidden if it was hidden. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#reopengeneralforumtopic}
     */
    reopenGeneralForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to hide the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. The topic will be automatically closed if it was open. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#hidegeneralforumtopic}
     */
    hideGeneralForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to unhide the 'General' topic in a forum supergroup chat. The bot must be an administrator in the chat for this to work and must have the _can_manage_topics_ administrator right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unhidegeneralforumtopic}
     */
    unhideGeneralForumTopic(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to clear the list of pinned messages in a General forum topic. The bot must be an administrator in the chat for this to work and must have the _can_pin_messages_ administrator right in the supergroup. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#unpinallgeneralforumtopicmessages}
     */
    unpinAllGeneralForumTopicMessages(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to send answers to callback queries sent from {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboards} or {@link RichMessage | rich messages}. The answer will be displayed to the user as a notification at the top of the chat screen or as an alert. On success, `true` is returned.
     *
     * > Alternatively, the user can be redirected to the specified Game URL. For this option to work, you must first create a game for your bot via {@link https://t.me/botfather | \@BotFather} and accept the terms. Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.
     *
     * @see {@link https://core.telegram.org/bots/api#answercallbackquery}
     */
    answerCallbackQuery(args: {
        /**
         * Unique identifier for the query to be answered
         */
        callback_query_id: string;
        /**
         * Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters.
         */
        text?: string;
        /**
         * If `true`, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to `false`.
         */
        show_alert?: boolean;
        /**
         * URL that will be opened by the user's client. If you have created a {@link Game} and accepted the conditions via {@link https://t.me/botfather | \@BotFather}, specify the URL that opens your game - note that this will only work if the query comes from a {@link InlineKeyboardButton | _callback_game_} button.
         *
         * Otherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.
         */
        url?: string;
        /**
         * The maximum amount of time in seconds that the result of the callback query may be cached client-side. Defaults to 0.
         */
        cache_time?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to send an answer to a query from a widget. The query must be answered within 15 seconds. The answer is received only by the widget that sent the query and doesn't change data of the widget; use {@link ApiMethods.editMessageWidgetData | editMessageWidgetData} or {@link ApiMethods.editSharedWidgetData | editSharedWidgetData} to change it. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#answerwidgetquery}
     */
    answerWidgetQuery(args: {
        /**
         * Unique identifier for the query to be answered
         */
        widget_query_id: string;
        /**
         * Data to be returned to the widget, 0-1024 bytes
         */
        data?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to reply to a received guest message. On success, a {@link SentGuestMessage} object is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#answerguestquery}
     */
    answerGuestQuery(args: {
        /**
         * Unique identifier for the query to be answered
         */
        guest_query_id: string;
        /**
         * An object describing the message to be sent
         */
        result: InlineQueryResult;
    }): SentGuestMessage;
}
export interface ApiMethods {
    /**
     * Use this method to get the list of boosts added to a chat by a user. Requires administrator rights in the chat. Returns a {@link UserChatBoosts} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getuserchatboosts}
     */
    getUserChatBoosts(args: {
        /**
         * Unique identifier for the chat or username of the channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier of the target user
         */
        user_id: number;
    }): UserChatBoosts;
}
export interface ApiMethods {
    /**
     * Use this method to get information about the connection of the bot with a business account. Returns a {@link BusinessConnection} object on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getbusinessconnection}
     */
    getBusinessConnection(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
    }): BusinessConnection;
}
export interface ApiMethods {
    /**
     * Use this method to get the token of a managed bot. Returns the token as `string` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getmanagedbottoken}
     */
    getManagedBotToken(args: {
        /**
         * User identifier of the managed bot whose token will be returned
         */
        user_id: number;
    }): string;
}
export interface ApiMethods {
    /**
     * Use this method to revoke the current token of a managed bot and generate a new one. Returns the new token as `string` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#replacemanagedbottoken}
     */
    replaceManagedBotToken(args: {
        /**
         * User identifier of the managed bot whose token will be replaced
         */
        user_id: number;
    }): string;
}
export interface ApiMethods {
    /**
     * Use this method to get the access settings of a managed bot. Returns a {@link BotAccessSettings} object on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getmanagedbotaccesssettings}
     */
    getManagedBotAccessSettings(args: {
        /**
         * User identifier of the managed bot whose access settings will be returned
         */
        user_id: number;
    }): BotAccessSettings;
}
export interface ApiMethods {
    /**
     * Use this method to change the access settings of a managed bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmanagedbotaccesssettings}
     */
    setManagedBotAccessSettings(args: {
        /**
         * User identifier of the managed bot whose access settings will be changed
         */
        user_id: number;
        /**
         * Pass `true` if only selected users can access the bot. The bot's owner can always access it.
         */
        is_access_restricted: boolean;
        /**
         * A list of up to 10 identifiers of users who will have access to the bot in addition to its owner. Ignored if _is_access_restricted_ is `false`.
         */
        added_user_ids?: number[];
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the settings of the bot. Settings that aren't specified remain unchanged. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmysettings}
     */
    setMySettings(args: {
        /**
         * Pass `true` to enable {@link https://core.telegram.org/bots/api#inline-mode | inline mode} for the bot or `false` to disable it
         */
        supports_inline_queries?: boolean;
        /**
         * New placeholder for inline queries, which is shown in the input field after the bot's username. Pass an empty string to use the default placeholder.
         */
        inline_query_placeholder?: string;
        /**
         * Pass `true` to request the location of the user with every inline query to the bot or `false` to stop requesting it
         */
        needs_inline_query_location?: boolean;
        /**
         * Denominator of the share of {@link ChosenInlineResult | chosen inline results} received by the bot; the bot receives 1 out of _inline_feedback_share_denominator_ chosen results. Must be one of 1, 10, 100, or 1000. Pass 0 to stop receiving chosen inline results.
         */
        inline_feedback_share_denominator?: 0 | 1 | 10 | 100 | 1000;
        /**
         * Pass `true` to allow adding the bot to groups or `false` to disallow it
         */
        can_join_groups?: boolean;
        /**
         * Pass `true` to disable {@link https://core.telegram.org/bots/features#privacy-mode | privacy mode} for the bot or `false` to enable it
         */
        can_read_all_group_messages?: boolean;
        /**
         * Pass `true` to allow connecting the bot to user accounts to manage them or `false` to disallow it
         */
        can_connect_to_business?: boolean;
        /**
         * Pass `true` to allow creating other bots that will be controlled by the bot or `false` to disallow it
         */
        can_manage_bots?: boolean;
        /**
         * Pass `true` to allow guest queries to the bot from chats it isn't a member of or `false` to disallow them
         */
        supports_guest_queries?: boolean;
        /**
         * Pass `true` to allow assigning the bot to process join request queries or `false` to disallow it
         */
        supports_join_request_queries?: boolean;
        /**
         * Pass `true` to enable forum topic mode in private chats with the bot or `false` to disable it
         */
        has_topics_enabled?: boolean;
        /**
         * Pass `true` to allow users to create and delete topics in private chats with the bot or `false` to disallow it
         */
        allows_users_to_create_topics?: boolean;
        /**
         * Pass `true` to show topics in private chats with the bot in a sidebar or `false` to stop showing them in a sidebar
         */
        has_topic_sidebar?: boolean;
        /**
         * Pass `true` to allow the bot to communicate with other bots in groups, private chats, and through business accounts or `false` to disallow it
         */
        can_communicate_with_bots?: boolean;
        /**
         * Mode in which the bot receives {@link CallbackQuery | callback queries} from buttons in messages sent by the bot. Must be one of “default” (the field _message_ is always used and contains an {@link InaccessibleMessage} if the message is inaccessible to the bot), “auto” (the field _inline_message_id_ is used instead of the field _message_ if the message is inaccessible to the bot; the field _message_ can still contain an inaccessible message if the message has just been deleted), or “inline” (the field _inline_message_id_ is always used instead of the field _message_).
         */
        callback_query_mode?: "default" | "auto" | "inline";
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the list of the bot's commands. See {@link https://core.telegram.org/bots/features#commands | this manual} for more details about bot commands. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmycommands}
     */
    setMyCommands(args: {
        /**
         * A list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.
         */
        commands: BotCommand[];
        /**
         * An object, describing scope of users for which the commands are relevant. Defaults to {@link BotCommandScopeDefault}.
         */
        scope?: BotCommandScope;
        /**
         * A two-letter ISO 639-1 language code. If empty, commands will be applied to all users from the given scope, for whose language there are no dedicated commands.
         */
        language_code?: LanguageCode;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete the list of the bot's commands for the given scope and user language. After deletion, {@link https://core.telegram.org/bots/api#determining-list-of-commands | higher level commands} will be shown to affected users. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletemycommands}
     */
    deleteMyCommands(args: {
        /**
         * An object, describing scope of users for which the commands are relevant. Defaults to {@link BotCommandScopeDefault}.
         */
        scope?: BotCommandScope;
        /**
         * A two-letter ISO 639-1 language code. If empty, commands will be applied to all users from the given scope, for whose language there are no dedicated commands.
         */
        language_code?: LanguageCode;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current list of the bot's commands for the given scope and user language. Returns an Array of {@link BotCommand} objects. If commands aren't set, an empty list is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#getmycommands}
     */
    getMyCommands(args: {
        /**
         * An object, describing scope of users. Defaults to {@link BotCommandScopeDefault}.
         */
        scope?: BotCommandScope;
        /**
         * A two-letter ISO 639-1 language code or an empty string
         */
        language_code?: LanguageCode;
    }): BotCommand[];
}
export interface ApiMethods {
    /**
     * Use this method to change the bot's name. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmyname}
     */
    setMyName(args: {
        /**
         * New bot name; 0-64 characters. Pass an empty string to remove the dedicated name for the given language.
         */
        name?: string;
        /**
         * A two-letter ISO 639-1 language code. If empty, the name will be shown to all users for whose language there is no dedicated name.
         */
        language_code?: LanguageCode;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current bot name for the given user language. Returns {@link BotName} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getmyname}
     */
    getMyName(args: {
        /**
         * A two-letter ISO 639-1 language code or an empty string
         */
        language_code?: LanguageCode;
    }): BotName;
}
export interface ApiMethods {
    /**
     * Use this method to change the bot's description, which is shown in the chat with the bot if the chat is empty. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmydescription}
     */
    setMyDescription(args: {
        /**
         * New bot description; 0-512 characters. Pass an empty string to remove the dedicated description for the given language.
         */
        description?: string;
        /**
         * A two-letter ISO 639-1 language code. If empty, the description will be applied to all users for whose language there is no dedicated description.
         */
        language_code?: LanguageCode;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current bot description for the given user language. Returns {@link BotDescription} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getmydescription}
     */
    getMyDescription(args: {
        /**
         * A two-letter ISO 639-1 language code or an empty string
         */
        language_code?: LanguageCode;
    }): BotDescription;
}
export interface ApiMethods {
    /**
     * Use this method to change the bot's short description, which is shown on the bot's profile page and is sent together with the link when users share the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmyshortdescription}
     */
    setMyShortDescription(args: {
        /**
         * New short description for the bot; 0-120 characters. Pass an empty string to remove the dedicated short description for the given language.
         */
        short_description?: string;
        /**
         * A two-letter ISO 639-1 language code. If empty, the short description will be applied to all users for whose language there is no dedicated short description.
         */
        language_code?: LanguageCode;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current bot short description for the given user language. Returns {@link BotShortDescription} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getmyshortdescription}
     */
    getMyShortDescription(args: {
        /**
         * A two-letter ISO 639-1 language code or an empty string
         */
        language_code?: LanguageCode;
    }): BotShortDescription;
}
export interface ApiMethods {
    /**
     * Changes the profile photo of the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmyprofilephoto}
     */
    setMyProfilePhoto(args: {
        /**
         * The new profile photo to set
         */
        photo: InputProfilePhoto;
    }): true;
}
export interface ApiMethods {
    /**
     * Removes the profile photo of the bot. Requires no parameters. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#removemyprofilephoto}
     */
    removeMyProfilePhoto(args: Empty): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the bot's menu button in a private chat, or the default menu button. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setchatmenubutton}
     */
    setChatMenuButton(args: {
        /**
         * Unique identifier for the target private chat. If not specified, the bot's default menu button will be changed.
         */
        chat_id?: number;
        /**
         * An object for the bot's new menu button. Defaults to {@link MenuButtonDefault}.
         */
        menu_button?: MenuButton;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current value of the bot's menu button in a private chat, or the default menu button. Returns {@link MenuButton} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getchatmenubutton}
     */
    getChatMenuButton(args: {
        /**
         * Unique identifier for the target private chat. If not specified, the bot's default menu button will be returned.
         */
        chat_id?: number;
    }): MenuButton;
}
export interface ApiMethods {
    /**
     * Use this method to change the default administrator rights requested by the bot when it's added as an administrator to groups or channels. These rights will be suggested to users, but they are free to modify the list before adding the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setmydefaultadministratorrights}
     */
    setMyDefaultAdministratorRights(args: {
        /**
         * An object describing new default administrator rights. If not specified, the default administrator rights will be cleared.
         */
        rights?: ChatAdministratorRights;
        /**
         * Pass `true` to change the default administrator rights of the bot in channels. Otherwise, the default administrator rights of the bot for groups and supergroups will be changed.
         */
        for_channels?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to get the current default administrator rights of the bot. Returns {@link ChatAdministratorRights} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getmydefaultadministratorrights}
     */
    getMyDefaultAdministratorRights(args: {
        /**
         * Pass `true` to get the default administrator rights of the bot in channels. Otherwise, the default administrator rights of the bot for groups and supergroups will be returned.
         */
        for_channels?: boolean;
    }): ChatAdministratorRights;
}
export interface ApiMethods {
    /**
     * Returns the list of gifts that can be sent by the bot to users and channel chats. Requires no parameters. Returns a {@link Gifts} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getavailablegifts}
     */
    getAvailableGifts(args: Empty): Gifts;
}
export interface ApiMethods {
    /**
     * Sends a gift to the given user or channel chat. The gift can't be converted to Telegram Stars by the receiver. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#sendgift}
     */
    sendGift(args: {
        /**
         * Required if _chat_id_ is not specified. Unique identifier of the target user who will receive the gift.
         */
        user_id?: number;
        /**
         * Required if _user_id_ is not specified. Unique identifier for the chat that will receive the gift or username of the channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Identifier of the gift; limited gifts can't be sent to channel chats
         */
        gift_id: string;
        /**
         * Pass `true` to pay for the gift upgrade from the bot's balance, thereby making the upgrade free for the receiver
         */
        pay_for_upgrade?: boolean;
        /**
         * Text that will be shown along with the gift; 0-128 characters
         */
        text?: string;
        /**
         * Mode for parsing entities in the text. See {@link ParseMode | formatting options} for more details. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom_emoji”, and “date_time” are ignored.
         */
        text_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the gift text. It can be specified instead of _text_parse_mode_. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom_emoji”, and “date_time” are ignored.
         */
        text_entities?: MessageEntity[];
    }): true;
}
export interface ApiMethods {
    /**
     * Gifts a Telegram Premium subscription to the given user. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#giftpremiumsubscription}
     */
    giftPremiumSubscription(args: {
        /**
         * Unique identifier of the target user who will receive a Telegram Premium subscription
         */
        user_id: number;
        /**
         * Number of months the Telegram Premium subscription will be active for the user; must be one of 3, 6, or 12
         */
        month_count: 3 | 6 | 12;
        /**
         * Number of Telegram Stars to pay for the Telegram Premium subscription; must be 1000 for 3 months, 1500 for 6 months, and 2500 for 12 months
         */
        star_count: 1000 | 1500 | 2500;
        /**
         * Text that will be shown along with the service message about the subscription; 0-128 characters
         */
        text?: string;
        /**
         * Mode for parsing entities in the text. See {@link ParseMode | formatting options} for more details. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom_emoji”, and “date_time” are ignored.
         */
        text_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the gift text. It can be specified instead of _text_parse_mode_. Entities other than “bold”, “italic”, “underline”, “strikethrough”, “spoiler”, “custom_emoji”, and “date_time” are ignored.
         */
        text_entities?: MessageEntity[];
    }): true;
}
export interface ApiMethods {
    /**
     * Verifies a user {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} which is represented by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#verifyuser}
     */
    verifyUser(args: {
        /**
         * Unique identifier of the target user
         */
        user_id: number;
        /**
         * Custom description for the verification; 0-70 characters. Must be empty if the organization isn't allowed to provide a custom verification description.
         */
        custom_description?: string;
        /**
         * Mode for parsing entities in the custom description. See {@link ParseMode | formatting options} for more details. Only “text_link” entities are supported.
         */
        custom_description_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the custom description, which can be specified instead of _custom_description_parse_mode_. Only “text_link” entities are supported.
         */
        custom_description_entities?: MessageEntity.TextLink[];
    }): true;
}
export interface ApiMethods {
    /**
     * Verifies a chat {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} which is represented by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#verifychat}
     */
    verifyChat(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`. Channel direct messages chats can't be verified.
         */
        chat_id: number | string;
        /**
         * Custom description for the verification; 0-70 characters. Must be empty if the organization isn't allowed to provide a custom verification description.
         */
        custom_description?: string;
        /**
         * Mode for parsing entities in the custom description. See {@link ParseMode | formatting options} for more details. Only “text_link” entities are supported.
         */
        custom_description_parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the custom description, which can be specified instead of _custom_description_parse_mode_. Only “text_link” entities are supported.
         */
        custom_description_entities?: MessageEntity.TextLink[];
    }): true;
}
export interface ApiMethods {
    /**
     * Removes verification from a user who is currently verified {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} represented by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#removeuserverification}
     */
    removeUserVerification(args: {
        /**
         * Unique identifier of the target user
         */
        user_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Removes verification from a chat that is currently verified {@link https://telegram.org/verify#third-party-verification | on behalf of the organization} represented by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#removechatverification}
     */
    removeChatVerification(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
    }): true;
}
export interface ApiMethods {
    /**
     * Marks an incoming message as read on behalf of a business account. Requires the _can_read_messages_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#readbusinessmessage}
     */
    readBusinessMessage(args: {
        /**
         * Unique identifier of the business connection on behalf of which to read the message
         */
        business_connection_id: string;
        /**
         * Unique identifier of the chat in which the message was received. The chat must have been active in the last 24 hours.
         */
        chat_id: number;
        /**
         * Unique identifier of the message to mark as read
         */
        message_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Deletes messages on behalf of a business account. Requires the _can_delete_sent_messages_ business bot right to delete messages sent by the bot itself, or the _can_delete_all_messages_ business bot right to delete any message. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletebusinessmessages}
     */
    deleteBusinessMessages(args: {
        /**
         * Unique identifier of the business connection on behalf of which to delete the messages
         */
        business_connection_id: string;
        /**
         * A list of 1-100 identifiers of messages to delete. All messages must be from the same chat. See {@link ApiMethods.deleteMessage | deleteMessage} for limitations on which messages can be deleted.
         */
        message_ids: number[];
    }): true;
}
export interface ApiMethods {
    /**
     * Changes the first and last name of a managed business account. Requires the _can_edit_name_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountname}
     */
    setBusinessAccountName(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * The new value of the first name for the business account; 1-64 characters
         */
        first_name: string;
        /**
         * The new value of the last name for the business account; 0-64 characters
         */
        last_name?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Changes the username of a managed business account. Requires the _can_edit_username_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountusername}
     */
    setBusinessAccountUsername(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * The new value of the username for the business account; 0-32 characters
         */
        username?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Changes the bio of a managed business account. Requires the _can_edit_bio_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountbio}
     */
    setBusinessAccountBio(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * The new value of the bio for the business account; 0-140 characters
         */
        bio?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Changes the profile photo of a managed business account. Requires the _can_edit_profile_photo_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountprofilephoto}
     */
    setBusinessAccountProfilePhoto(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * The new profile photo to set
         */
        photo: InputProfilePhoto;
        /**
         * Pass `true` to set the public photo, which will be visible even if the main photo is hidden by the business account's privacy settings. An account can have only one public photo.
         */
        is_public?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Removes the current profile photo of a managed business account. Requires the _can_edit_profile_photo_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#removebusinessaccountprofilephoto}
     */
    removeBusinessAccountProfilePhoto(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Pass `true` to remove the public photo, which is visible even if the main photo is hidden by the business account's privacy settings. After the main photo is removed, the previous profile photo (if present) becomes the main photo.
         */
        is_public?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Changes the privacy settings pertaining to incoming gifts in a managed business account. Requires the _can_change_gift_settings_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setbusinessaccountgiftsettings}
     */
    setBusinessAccountGiftSettings(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Pass `true` if a button for sending a gift to the user or by the business account must always be shown in the input field
         */
        show_gift_button: boolean;
        /**
         * Types of gifts accepted by the business account
         */
        accepted_gift_types: AcceptedGiftTypes;
    }): true;
}
export interface ApiMethods {
    /**
     * Returns the amount of Telegram Stars owned by a managed business account. Requires the _can_view_gifts_and_stars_ business bot right. Returns {@link StarAmount} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getbusinessaccountstarbalance}
     */
    getBusinessAccountStarBalance(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
    }): StarAmount;
}
export interface ApiMethods {
    /**
     * Transfers Telegram Stars from the business account balance to the bot's balance. Requires the _can_transfer_stars_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#transferbusinessaccountstars}
     */
    transferBusinessAccountStars(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Number of Telegram Stars to transfer; 1-10000
         */
        star_count: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Returns the gifts received and owned by a managed business account. Requires the _can_view_gifts_and_stars_ business bot right. Returns {@link OwnedGifts} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getbusinessaccountgifts}
     */
    getBusinessAccountGifts(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Pass `true` to exclude gifts that aren't saved to the account's profile page
         */
        exclude_unsaved?: boolean;
        /**
         * Pass `true` to exclude gifts that are saved to the account's profile page
         */
        exclude_saved?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased an unlimited number of times
         */
        exclude_unlimited?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased a limited number of times and can be upgraded to unique
         */
        exclude_limited_upgradable?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased a limited number of times and can't be upgraded to unique
         */
        exclude_limited_non_upgradable?: boolean;
        /**
         * Pass `true` to exclude unique gifts
         */
        exclude_unique?: boolean;
        /**
         * Pass `true` to exclude gifts that were assigned from the TON blockchain and can't be resold or transferred in Telegram
         */
        exclude_from_blockchain?: boolean;
        /**
         * Pass `true` to sort results by gift price instead of send date. Sorting is applied before pagination.
         */
        sort_by_price?: boolean;
        /**
         * Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results
         */
        offset?: string;
        /**
         * The maximum number of gifts to be returned; 1-100. Defaults to 100.
         */
        limit?: number;
    }): OwnedGifts;
}
export interface ApiMethods {
    /**
     * Returns the gifts owned and hosted by a user. Returns {@link OwnedGifts} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getusergifts}
     */
    getUserGifts(args: {
        /**
         * Unique identifier of the user
         */
        user_id: number;
        /**
         * Pass `true` to exclude gifts that can be purchased an unlimited number of times
         */
        exclude_unlimited?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased a limited number of times and can be upgraded to unique
         */
        exclude_limited_upgradable?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased a limited number of times and can't be upgraded to unique
         */
        exclude_limited_non_upgradable?: boolean;
        /**
         * Pass `true` to exclude gifts that were assigned from the TON blockchain and can't be resold or transferred in Telegram
         */
        exclude_from_blockchain?: boolean;
        /**
         * Pass `true` to exclude unique gifts
         */
        exclude_unique?: boolean;
        /**
         * Pass `true` to sort results by gift price instead of send date. Sorting is applied before pagination.
         */
        sort_by_price?: boolean;
        /**
         * Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results
         */
        offset?: string;
        /**
         * The maximum number of gifts to be returned; 1-100. Defaults to 100.
         */
        limit?: number;
    }): OwnedGifts;
}
export interface ApiMethods {
    /**
     * Returns the gifts owned by a chat. Returns {@link OwnedGifts} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getchatgifts}
     */
    getChatGifts(args: {
        /**
         * Unique identifier for the target chat or username of the target channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Pass `true` to exclude gifts that aren't saved to the chat's profile page. Always `true`, unless the bot has the _can_post_messages_ administrator right in the channel.
         */
        exclude_unsaved?: boolean;
        /**
         * Pass `true` to exclude gifts that are saved to the chat's profile page. Always `false`, unless the bot has the _can_post_messages_ administrator right in the channel.
         */
        exclude_saved?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased an unlimited number of times
         */
        exclude_unlimited?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased a limited number of times and can be upgraded to unique
         */
        exclude_limited_upgradable?: boolean;
        /**
         * Pass `true` to exclude gifts that can be purchased a limited number of times and can't be upgraded to unique
         */
        exclude_limited_non_upgradable?: boolean;
        /**
         * Pass `true` to exclude gifts that were assigned from the TON blockchain and can't be resold or transferred in Telegram
         */
        exclude_from_blockchain?: boolean;
        /**
         * Pass `true` to exclude unique gifts
         */
        exclude_unique?: boolean;
        /**
         * Pass `true` to sort results by gift price instead of send date. Sorting is applied before pagination.
         */
        sort_by_price?: boolean;
        /**
         * Offset of the first entry to return as received from the previous request; use an empty string to get the first chunk of results
         */
        offset?: string;
        /**
         * The maximum number of gifts to be returned; 1-100. Defaults to 100.
         */
        limit?: number;
    }): OwnedGifts;
}
export interface ApiMethods {
    /**
     * Use this method to get information about a unique gift by its name. Returns a {@link UniqueGift} object on success.
     *
     * @see {@link https://core.telegram.org/bots/api#getuniquegift}
     */
    getUniqueGift(args: {
        /**
         * Unique name of the gift
         */
        name: string;
    }): UniqueGift;
}
export interface ApiMethods {
    /**
     * Converts a given regular gift to Telegram Stars. Requires the _can_convert_gifts_to_stars_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#convertgifttostars}
     */
    convertGiftToStars(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the regular gift that should be converted to Telegram Stars
         */
        owned_gift_id: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Upgrades a given regular gift to a unique gift. Requires the _can_transfer_and_upgrade_gifts_ business bot right. Additionally requires the _can_transfer_stars_ business bot right if the upgrade is paid. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#upgradegift}
     */
    upgradeGift(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the regular gift that should be upgraded to a unique one
         */
        owned_gift_id: string;
        /**
         * Pass `true` to keep the original gift text, sender and receiver in the upgraded gift
         */
        keep_original_details?: boolean;
        /**
         * The amount of Telegram Stars that will be paid for the upgrade from the business account balance. If `gift.prepaid_upgrade_star_count > 0`, then pass 0; otherwise, the _can_transfer_stars_ business bot right is required and `gift.upgrade_star_count` must be passed.
         */
        star_count?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Transfers an owned unique gift to another user. Requires the _can_transfer_and_upgrade_gifts_ business bot right. Requires the _can_transfer_stars_ business bot right if the transfer is paid. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#transfergift}
     */
    transferGift(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the unique gift that should be transferred
         */
        owned_gift_id: string;
        /**
         * Unique identifier of the chat which will own the gift. The chat must have been active in the last 24 hours.
         */
        new_owner_chat_id: number;
        /**
         * The amount of Telegram Stars that will be paid for the transfer from the business account balance. If positive, then the _can_transfer_stars_ business bot right is required.
         */
        star_count?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Deletes a regular gift owned by a managed business account without receiving Telegram Stars for it. Requires the _can_convert_gifts_to_stars_ business bot right. The gift can be deleted only if it isn't limited (the field _total_count_ of the {@link Gift} is omitted) and wasn't refunded. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletebusinessaccountgift}
     */
    deleteBusinessAccountGift(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the regular gift that should be deleted
         */
        owned_gift_id: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Posts a story on behalf of a managed business account. Requires the _can_manage_stories_ business bot right. Returns {@link Story} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#poststory}
     */
    postStory(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Content of the story
         */
        content: InputStoryContent;
        /**
         * Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400`
         */
        active_period: 21600 | 43200 | 86400 | 172800;
        /**
         * Caption of the story, 0-2048 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the story caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * A list of clickable areas to be shown on the story
         */
        areas?: StoryArea[];
        /**
         * Pass `true` to keep the story accessible after it expires
         */
        post_to_chat_page?: boolean;
        /**
         * Pass `true` if the content of the story must be protected from forwarding and screenshotting
         */
        protect_content?: boolean;
    }): Story;
}
export interface ApiMethods {
    /**
     * Reposts a story on behalf of a business account from another business account. Both business accounts must be managed by the same bot, and the story on the source account must have been posted (or reposted) by the bot. Requires the _can_manage_stories_ business bot right for both business accounts. Returns {@link Story} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#repoststory}
     */
    repostStory(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the chat which posted the story that should be reposted
         */
        from_chat_id: number;
        /**
         * Unique identifier of the story that should be reposted
         */
        from_story_id: number;
        /**
         * Period after which the story is moved to the archive, in seconds; must be one of `6 * 3600`, `12 * 3600`, `86400`, or `2 * 86400`
         */
        active_period: 21600 | 43200 | 86400 | 172800;
        /**
         * Pass `true` to keep the story accessible after it expires
         */
        post_to_chat_page?: boolean;
        /**
         * Pass `true` if the content of the story must be protected from forwarding and screenshotting
         */
        protect_content?: boolean;
    }): Story;
}
export interface ApiMethods {
    /**
     * Edits a story previously posted by the bot on behalf of a managed business account. Requires the _can_manage_stories_ business bot right. Returns {@link Story} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#editstory}
     */
    editStory(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the story to edit
         */
        story_id: number;
        /**
         * Content of the story
         */
        content: InputStoryContent;
        /**
         * Caption of the story, 0-2048 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the story caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * A list of clickable areas to be shown on the story
         */
        areas?: StoryArea[];
    }): Story;
}
export interface ApiMethods {
    /**
     * Deletes a story previously posted by the bot on behalf of a managed business account. Requires the _can_manage_stories_ business bot right. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletestory}
     */
    deleteStory(args: {
        /**
         * Unique identifier of the business connection
         */
        business_connection_id: string;
        /**
         * Unique identifier of the story to delete
         */
        story_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set the result of an interaction with a {@link https://core.telegram.org/bots/webapps | Web App} and send a corresponding message on behalf of the user to the chat from which the query originated. On success, a {@link SentWebAppMessage} object is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#answerwebappquery}
     */
    answerWebAppQuery(args: {
        /**
         * Unique identifier for the query to be answered
         */
        web_app_query_id: string;
        /**
         * An object describing the message to be sent
         */
        result: InlineQueryResult;
    }): SentWebAppMessage;
}
export interface ApiMethods {
    /**
     * Stores a message that can be sent by a user of a Mini App. Returns a {@link PreparedInlineMessage} object.
     *
     * @see {@link https://core.telegram.org/bots/api#savepreparedinlinemessage}
     */
    savePreparedInlineMessage(args: {
        /**
         * Unique identifier of the target user that can use the prepared message
         */
        user_id: number;
        /**
         * An object describing the message to be sent
         */
        result: InlineQueryResult;
        /**
         * Pass `true` if the message can be sent to private chats with users
         */
        allow_user_chats?: boolean;
        /**
         * Pass `true` if the message can be sent to private chats with bots
         */
        allow_bot_chats?: boolean;
        /**
         * Pass `true` if the message can be sent to group and supergroup chats
         */
        allow_group_chats?: boolean;
        /**
         * Pass `true` if the message can be sent to channel chats
         */
        allow_channel_chats?: boolean;
    }): PreparedInlineMessage;
}
export interface ApiMethods {
    /**
     * Stores a keyboard button that can be used by a user within a Mini App. Returns a {@link PreparedKeyboardButton} object.
     *
     * @see {@link https://core.telegram.org/bots/api#savepreparedkeyboardbutton}
     */
    savePreparedKeyboardButton(args: {
        /**
         * Unique identifier of the target user that can use the button
         */
        user_id: number;
        /**
         * An object describing the button to be saved. The button must be of the type _request_users_, _request_chat_, or _request_managed_bot_.
         */
        button:
            | KeyboardButton.WithRequestUsers
            | KeyboardButton.WithRequestChat
            | KeyboardButton.WithRequestManagedBot;
    }): PreparedKeyboardButton;
}
// === UPDATING MESSAGES ===
export interface ApiMethods {
    /**
     * Use this method to edit text, rich and {@link https://core.telegram.org/bots/api#games | game} messages. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagetext}
     */
    editMessageText(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message to edit.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * New text of the message, 1-4096 characters after entity parsing; required if _rich_message_ isn't specified
         */
        text?: string;
        /**
         * Mode for parsing entities in the message text. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in message text, which can be specified instead of _parse_mode_
         */
        entities?: MessageEntity[];
        /**
         * Link preview generation options for the message
         */
        link_preview_options?: LinkPreviewOptions;
        /**
         * New rich content of the message; required if _text_ isn't specified. Direct upload of new files and explicit upload of files by a URL aren't supported when an inline message is edited.
         */
        rich_message?: InputRichMessage;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagecaption}
     */
    editMessageCaption(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message to edit.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * New caption of the message, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the message caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media. Supported only for animation, live photo, paid media, photo, video and widget messages.
         */
        show_caption_above_media?: boolean;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to edit animation, audio, document, live photo, photo, or video messages, or to replace a text or a rich message with media. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo, a live photo, or a video otherwise. When an inline message is edited, a new file can't be uploaded; use a previously uploaded file via its file_id or specify a URL. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagemedia}
     */
    editMessageMedia(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message to edit.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * An object for the new media content of the message
         */
        media: InputMedia;
        /**
         * An object for a new {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to edit live location messages. A location can be edited until its _live_period_ expires or editing is explicitly disabled by a call to {@link ApiMethods.stopMessageLiveLocation | stopMessageLiveLocation}. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagelivelocation}
     */
    editMessageLiveLocation(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message to edit.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * Latitude of new location
         */
        latitude: number;
        /**
         * Longitude of new location
         */
        longitude: number;
        /**
         * New period in seconds during which the location can be updated, starting from the message send date. If 0x7FFFFFFF is specified, then the location can be updated forever. Otherwise, the new value must not exceed the current _live_period_ by more than a day, and the live location expiration date must remain within the next 90 days. If not specified, then _live_period_ remains unchanged.
         */
        live_period?: number;
        /**
         * The radius of uncertainty for the location, measured in meters; 0-1500
         */
        horizontal_accuracy?: number;
        /**
         * Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.
         */
        heading?: number;
        /**
         * The maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.
         */
        proximity_alert_radius?: number;
        /**
         * An object for a new {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to stop updating a live location message before _live_period_ expires. On success, if the message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#stopmessagelivelocation}
     */
    stopMessageLiveLocation(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message with live location to stop.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * An object for a new {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to edit a checklist on behalf of a connected business account. On success, the edited {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagechecklist}
     */
    editMessageChecklist(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id: string;
        /**
         * Unique identifier for the target chat or username of the target bot in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message
         */
        message_id: number;
        /**
         * An object for the new checklist
         */
        checklist: InputChecklist;
        /**
         * An object for the new {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard} for the message
         */
        reply_markup?: InlineKeyboardMarkup;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to edit data of a widget in a message sent by the bot or via the bot (for inline bots). Public data of a shared widget can be changed at most once per second. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagewidgetdata}
     */
    editMessageWidgetData(args: {
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target supergroup in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message with the widget.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data. If omitted, then the public data isn't changed.
         */
        public_data?: string;
        /**
         * New data of the widget, which is specific to the message, 0-1024 bytes; pass an empty string to remove the data. If omitted, then the data isn't changed.
         */
        chat_data?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to edit public data of a shared widget created by the bot. A shared widget can be edited at most once per second. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editsharedwidgetdata}
     */
    editSharedWidgetData(args: {
        /**
         * Unique identifier of the shared widget
         */
        widget_id: string;
        /**
         * New public data of the widget, 0-1024 bytes; pass an empty string to remove the public data
         */
        public_data: string;
        /**
         * The maximum amount of time in seconds that the public data of the widget may be cached client-side; 5-3600. If omitted, then the current value is kept, which is 30 by default.
         */
        cache_time?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited {@link Message} is returned; otherwise, `true` is returned. Note that business messages that were not sent by the bot and do not contain an inline keyboard can only be edited within **48 hours** from the time they were sent.
     *
     * @see {@link https://core.telegram.org/bots/api#editmessagereplymarkup}
     */
    editMessageReplyMarkup(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`.
         */
        chat_id?: number | string;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the message to edit.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to stop a poll which was sent by the bot. On success, the stopped {@link Poll} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#stoppoll}
     */
    stopPoll(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message to be edited was sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the original message with the poll
         */
        message_id: number;
        /**
         * An object for a new message {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): Poll;
}
export interface ApiMethods {
    /**
     * Use this method to edit an ephemeral text or rich message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagetext}
     */
    editEphemeralMessageText(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the user who received the message
         */
        receiver_user_id: number;
        /**
         * Identifier of the ephemeral message to edit
         */
        ephemeral_message_id: number;
        /**
         * New text of the message, 1-4096 characters after entity parsing; required if _rich_message_ isn't specified
         */
        text?: string;
        /**
         * Mode for parsing entities in the message text. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in message text, which can be specified instead of _parse_mode_
         */
        entities?: MessageEntity[];
        /**
         * New rich content of the message; required if _text_ isn't specified
         */
        rich_message?: InputRichMessage;
        /**
         * Link preview generation options for the message
         */
        link_preview_options?: LinkPreviewOptions;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to edit the media of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagemedia}
     */
    editEphemeralMessageMedia(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the user who received the message
         */
        receiver_user_id: number;
        /**
         * Identifier of the ephemeral message to edit
         */
        ephemeral_message_id: number;
        /**
         * An object for the new media content of the message
         */
        media: InputMedia;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to edit the caption of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagecaption}
     */
    editEphemeralMessageCaption(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the user who received the message
         */
        receiver_user_id: number;
        /**
         * Identifier of the ephemeral message to edit
         */
        ephemeral_message_id: number;
        /**
         * New caption of the message, 0-1024 characters after entities parsing
         */
        caption?: string;
        /**
         * Mode for parsing entities in the message caption. See {@link ParseMode | formatting options} for more details.
         */
        parse_mode?: ParseMode;
        /**
         * A list of special entities that appear in the caption, which can be specified instead of _parse_mode_
         */
        caption_entities?: MessageEntity[];
        /**
         * Pass `true` if the caption must be shown above the message media. Supported only for animation, live photo, photo and video messages.
         */
        show_caption_above_media?: boolean;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to edit only the reply markup of an ephemeral message. Note that it is not guaranteed that the user will receive the message edit event, especially if they are offline. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#editephemeralmessagereplymarkup}
     */
    editEphemeralMessageReplyMarkup(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the user who received the message
         */
        receiver_user_id: number;
        /**
         * Identifier of the ephemeral message to edit
         */
        ephemeral_message_id: number;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}
         */
        reply_markup?: InlineKeyboardMarkup;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to approve a suggested post in a direct messages chat. The bot must have the 'can_post_messages' administrator right in the corresponding channel chat. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#approvesuggestedpost}
     */
    approveSuggestedPost(args: {
        /**
         * Unique identifier for the target direct messages chat
         */
        chat_id: number;
        /**
         * Identifier of a suggested post message to approve
         */
        message_id: number;
        /**
         * Point in time (Unix timestamp) when the post is expected to be published; omit if the date has already been specified when the suggested post was created. If specified, then the date must not be more than 2678400 seconds (30 days) in the future.
         */
        send_date?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to decline a suggested post in a direct messages chat. The bot must have the 'can_manage_direct_messages' administrator right in the corresponding channel chat. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#declinesuggestedpost}
     */
    declineSuggestedPost(args: {
        /**
         * Unique identifier for the target direct messages chat
         */
        chat_id: number;
        /**
         * Identifier of a suggested post message to decline
         */
        message_id: number;
        /**
         * Comment for the creator of the suggested post; 0-128 characters
         */
        comment?: string;
    }): true;
}
export interface ApiMethods {
    /**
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
     * @see {@link https://core.telegram.org/bots/api#deletemessage}
     */
    deleteMessage(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the message to delete
         */
        message_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete multiple messages simultaneously. If some of the specified messages can't be found, they are skipped. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessages}
     */
    deleteMessages(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * A list of 1-100 identifiers of messages to delete. See {@link ApiMethods.deleteMessage | deleteMessage} for limitations on which messages can be deleted.
         */
        message_ids: number[];
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete an ephemeral message. Note that it is not guaranteed that the user will receive the message deletion event, especially if they are offline. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deleteephemeralmessage}
     */
    deleteEphemeralMessage(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the user who received the message
         */
        receiver_user_id: number;
        /**
         * Identifier of the ephemeral message to delete
         */
        ephemeral_message_id: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to remove a reaction from a message in a group or a supergroup chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletemessagereaction}
     */
    deleteMessageReaction(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the target message
         */
        message_id: number;
        /**
         * Identifier of the user whose reaction will be removed, if the reaction was added by a user
         */
        user_id?: number;
        /**
         * Identifier of the chat whose reaction will be removed, if the reaction was added by a chat
         */
        actor_chat_id?: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to remove up to 10000 recent reactions in a group or a supergroup chat added by a given user or chat. The bot must have the 'can_delete_messages' administrator right in the chat. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deleteallmessagereactions}
     */
    deleteAllMessageReactions(args: {
        /**
         * Unique identifier for the target chat or username of the target supergroup in the format `@username`
         */
        chat_id: number | string;
        /**
         * Identifier of the user whose reactions will be removed, if the reactions were added by a user
         */
        user_id?: number;
        /**
         * Identifier of the chat whose reactions will be removed, if the reactions were added by a chat
         */
        actor_chat_id?: number;
    }): true;
}
// === STICKERS ===
/**
 * This object represents a sticker.
 *
 * @see {@link https://core.telegram.org/bots/api#sticker}
 */
export interface Sticker {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * Type of the sticker, currently one of “regular”, “mask”, “custom_emoji”. The type of the sticker is independent from its format, which is determined by the fields _is_animated_ and _is_video_.
     */
    type: "regular" | "mask" | "custom_emoji";
    /**
     * Sticker width
     */
    width: number;
    /**
     * Sticker height
     */
    height: number;
    /**
     * `true`, if the sticker is {@link https://telegram.org/blog/animated-stickers | animated}
     */
    is_animated: boolean;
    /**
     * `true`, if the sticker is a {@link https://telegram.org/blog/video-stickers-better-reactions | video sticker}
     */
    is_video: boolean;
    /**
     * Sticker thumbnail in the .WEBP or .JPG format
     */
    thumbnail?: PhotoSize;
    /**
     * Emoji associated with the sticker
     */
    emoji?: string;
    /**
     * Name of the sticker set to which the sticker belongs
     */
    set_name?: string;
    /**
     * For premium regular stickers, premium animation for the sticker
     */
    premium_animation?: File;
    /**
     * For mask stickers, the position where the mask should be placed
     */
    mask_position?: MaskPosition;
    /**
     * For custom emoji stickers, unique identifier of the custom emoji
     */
    custom_emoji_id?: string;
    /**
     * `true`, if the sticker must be repainted to a text color in messages, the color of the Telegram Premium badge in emoji status, white color on chat photos, or another appropriate color in other places
     */
    needs_repainting?: true;
    /**
     * File size in bytes
     */
    file_size?: number;
}
/**
 * This object represents a sticker set.
 *
 * @see {@link https://core.telegram.org/bots/api#stickerset}
 */
export interface StickerSet {
    /**
     * Sticker set name
     */
    name: string;
    /**
     * Sticker set title
     */
    title: string;
    /**
     * Type of stickers in the set, currently one of “regular”, “mask”, “custom_emoji”
     */
    sticker_type: "regular" | "mask" | "custom_emoji";
    /**
     * List of all set stickers
     */
    stickers: Sticker[];
    /**
     * Sticker set thumbnail in the .WEBP, .TGS, or .WEBM format
     */
    thumbnail?: PhotoSize;
}
/**
 * This object describes the position on faces where a mask should be placed by default.
 *
 * @see {@link https://core.telegram.org/bots/api#maskposition}
 */
export interface MaskPosition {
    /**
     * The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.
     */
    point: "forehead" | "eyes" | "mouth" | "chin";
    /**
     * Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place the mask just to the left of the default mask position.
     */
    x_shift: number;
    /**
     * Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.
     */
    y_shift: number;
    /**
     * Mask scaling coefficient. For example, 2.0 means double size.
     */
    scale: number;
}
/**
 * This object describes a sticker to be added to a sticker set.
 *
 * @see {@link https://core.telegram.org/bots/api#inputsticker}
 */
export interface InputSticker {
    /**
     * The added sticker. Pass a _file_id_ as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or pass “attach://\<file_attach_name>” to upload a new file using multipart/form-data under \<file_attach_name> name. Animated and video stickers can't be uploaded via HTTP URL. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
     */
    sticker: InputFile | string;
    /**
     * Format of the added sticker, must be one of “static” for a **.WEBP** or **.PNG** image, “animated” for a **.TGS** animation, “video” for a **.WEBM** video
     */
    format: "static" | "animated" | "video";
    /**
     * List of 1-20 emoji associated with the sticker
     */
    emoji_list: string[];
    /**
     * Position where the mask should be placed on faces. For “mask” stickers only.
     */
    mask_position?: MaskPosition;
    /**
     * List of 0-20 search keywords for the sticker with a total length of up to 64 characters. For “regular” and “custom_emoji” stickers only.
     */
    keywords?: string[];
}
export interface ApiMethods {
    /**
     * Use this method to send static .WEBP, {@link https://telegram.org/blog/animated-stickers | animated} .TGS, or {@link https://telegram.org/blog/video-stickers-better-reactions | video} .WEBM stickers. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendsticker}
     */
    sendSticker(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * Sticker to send. Pass a file_id as String to send a file that exists on the Telegram servers (recommended), pass an HTTP URL as a String for Telegram to get a .WEBP sticker from the Internet, or upload a new .WEBP, .TGS, or .WEBM sticker using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Video and animated stickers can't be sent via an HTTP URL.
         */
        sticker: InputFile | string;
        /**
         * Emoji associated with the sticker; only for just uploaded stickers
         */
        emoji?: string;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to get a sticker set. On success, a {@link StickerSet} object is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#getstickerset}
     */
    getStickerSet(args: {
        /**
         * Name of the sticker set
         */
        name: string;
    }): StickerSet;
}
export interface ApiMethods {
    /**
     * Use this method to get information about custom emoji stickers by their identifiers. Returns an Array of {@link Sticker} objects.
     *
     * @see {@link https://core.telegram.org/bots/api#getcustomemojistickers}
     */
    getCustomEmojiStickers(args: {
        /**
         * A list of custom emoji identifiers. At most 200 custom emoji identifiers can be specified.
         */
        custom_emoji_ids: string[];
    }): Sticker[];
}
export interface ApiMethods {
    /**
     * Use this method to upload a file with a sticker for later use in the {@link ApiMethods.createNewStickerSet | createNewStickerSet}, {@link ApiMethods.addStickerToSet | addStickerToSet}, or {@link ApiMethods.replaceStickerInSet | replaceStickerInSet} methods (the file can be used multiple times). Returns the uploaded {@link File} on success.
     *
     * @see {@link https://core.telegram.org/bots/api#uploadstickerfile}
     */
    uploadStickerFile(args: {
        /**
         * User identifier of sticker file owner
         */
        user_id: number;
        /**
         * A file with the sticker in .WEBP, .PNG, .TGS, or .WEBM format. See {@link https://core.telegram.org/stickers | https://core.telegram.org/stickers} for technical requirements. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}
         */
        sticker: InputFile;
        /**
         * Format of the sticker, must be one of “static”, “animated”, “video”
         */
        sticker_format: "static" | "animated" | "video";
    }): File;
}
export interface ApiMethods {
    /**
     * Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#createnewstickerset}
     */
    createNewStickerSet(args: {
        /**
         * User identifier of created sticker set owner
         */
        user_id: number;
        /**
         * Short name of sticker set, to be used in `t.me/addstickers/` URLs (e.g., _animals_). Can contain only English letters, digits and underscores. Must begin with a letter, can't contain consecutive underscores and must end in `"_by_<bot_username>"`. `<bot_username>` is case insensitive. 1-64 characters.
         */
        name: string;
        /**
         * Sticker set title, 1-64 characters
         */
        title: string;
        /**
         * A list of 1-50 initial stickers to be added to the sticker set
         */
        stickers: InputSticker[];
        /**
         * Type of stickers in the set, pass “regular”, “mask”, or “custom_emoji”. By default, a regular sticker set is created.
         */
        sticker_type?: "regular" | "mask" | "custom_emoji";
        /**
         * Pass `true` if stickers in the sticker set must be repainted to the color of text when used in messages, the accent color if used as emoji status, white on chat photos, or another appropriate color based on context; for custom emoji sticker sets only
         */
        needs_repainting?: boolean;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to add a new sticker to a set created by the bot. Emoji sticker sets can have up to 200 stickers. Other sticker sets can have up to 120 stickers. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#addstickertoset}
     */
    addStickerToSet(args: {
        /**
         * User identifier of sticker set owner
         */
        user_id: number;
        /**
         * Sticker set name
         */
        name: string;
        /**
         * An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set isn't changed.
         */
        sticker: InputSticker;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to move a sticker in a set created by the bot to a specific position. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setstickerpositioninset}
     */
    setStickerPositionInSet(args: {
        /**
         * File identifier of the sticker
         */
        sticker: string;
        /**
         * New sticker position in the set, zero-based
         */
        position: number;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete a sticker from a set created by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletestickerfromset}
     */
    deleteStickerFromSet(args: {
        /**
         * File identifier of the sticker
         */
        sticker: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to replace an existing sticker in a sticker set with a new one. The method is equivalent to calling {@link ApiMethods.deleteStickerFromSet | deleteStickerFromSet}, then {@link ApiMethods.addStickerToSet | addStickerToSet}, then {@link ApiMethods.setStickerPositionInSet | setStickerPositionInSet}. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#replacestickerinset}
     */
    replaceStickerInSet(args: {
        /**
         * User identifier of the sticker set owner
         */
        user_id: number;
        /**
         * Sticker set name
         */
        name: string;
        /**
         * File identifier of the replaced sticker
         */
        old_sticker: string;
        /**
         * An object with information about the added sticker. If exactly the same sticker had already been added to the set, then the set remains unchanged.
         */
        sticker: InputSticker;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the list of emoji assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setstickeremojilist}
     */
    setStickerEmojiList(args: {
        /**
         * File identifier of the sticker
         */
        sticker: string;
        /**
         * A list of 1-20 emoji associated with the sticker
         */
        emoji_list: string[];
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change search keywords assigned to a regular or custom emoji sticker. The sticker must belong to a sticker set created by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setstickerkeywords}
     */
    setStickerKeywords(args: {
        /**
         * File identifier of the sticker
         */
        sticker: string;
        /**
         * A list of 0-20 search keywords for the sticker with a total length of up to 64 characters
         */
        keywords?: string[];
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to change the {@link MaskPosition | mask position} of a mask sticker. The sticker must belong to a sticker set that was created by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setstickermaskposition}
     */
    setStickerMaskPosition(args: {
        /**
         * File identifier of the sticker
         */
        sticker: string;
        /**
         * An object with the position where the mask should be placed on faces. Omit the parameter to remove the mask position.
         */
        mask_position?: MaskPosition;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set the title of a created sticker set. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setstickersettitle}
     */
    setStickerSetTitle(args: {
        /**
         * Sticker set name
         */
        name: string;
        /**
         * Sticker set title, 1-64 characters
         */
        title: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set the thumbnail of a regular or mask sticker set. The format of the thumbnail file must match the format of the stickers in the set. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setstickersetthumbnail}
     */
    setStickerSetThumbnail(args: {
        /**
         * Sticker set name
         */
        name: string;
        /**
         * User identifier of the sticker set owner
         */
        user_id: number;
        /**
         * A **.WEBP** or **.PNG** image with the thumbnail, must be up to 128 kilobytes in size and have a width and height of exactly 100px, or a **.TGS** animation with a thumbnail up to 32 kilobytes in size (see {@link https://core.telegram.org/stickers#animation-requirements | https://core.telegram.org/stickers#animation-requirements} for animated sticker technical requirements), or a **.WEBM** video with the thumbnail up to 32 kilobytes in size; see {@link https://core.telegram.org/stickers#video-requirements | https://core.telegram.org/stickers#video-requirements} for video sticker technical requirements. Pass a _file_id_ as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. {@link https://core.telegram.org/bots/api#sending-files | More information on Sending Files »}. Animated and video sticker set thumbnails can't be uploaded via HTTP URL. If omitted, then the thumbnail is dropped and the first sticker is used as the thumbnail.
         */
        thumbnail?: InputFile | string;
        /**
         * Format of the thumbnail, must be one of “static” for a **.WEBP** or **.PNG** image, “animated” for a **.TGS** animation, or “video” for a **.WEBM** video
         */
        format: "static" | "animated" | "video";
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to set the thumbnail of a custom emoji sticker set. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#setcustomemojistickersetthumbnail}
     */
    setCustomEmojiStickerSetThumbnail(args: {
        /**
         * Sticker set name
         */
        name: string;
        /**
         * Custom emoji identifier of a sticker from the sticker set; pass an empty string to drop the thumbnail and use the first sticker as the thumbnail
         */
        custom_emoji_id?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Use this method to delete a sticker set that was created by the bot. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#deletestickerset}
     */
    deleteStickerSet(args: {
        /**
         * Sticker set name
         */
        name: string;
    }): true;
}
// === RICH MESSAGES ===
/**
 * Rich formatted message.
 *
 * @see {@link https://core.telegram.org/bots/api#richmessage}
 */
export interface RichMessage {
    /**
     * Content of the message
     */
    blocks: RichBlock[];
    /**
     * `true`, if the rich message must be shown right-to-left
     */
    is_rtl?: boolean;
}
/**
 * Describes a rich message to be sent. Exactly **one** of the fields _html_, _markdown_, or _blocks_ must be used.
 *
 * #### Rich Message Formatting Options
 *
 * {@link InputRichMessage | Rich messages} support advanced structured formatting options like headings, lists, tables, media, block quotations, collapsible blocks, footnotes, and formulas. Telegram clients will render them accordingly. You can specify rich message content using {@link https://core.telegram.org/bots/api#rich-markdown-style | Markdown-style} or {@link https://core.telegram.org/bots/api#rich-html-style | HTML-style} formatting, or explicit {@link InputRichBlock | blocks}.
 *
 * Plain URLs, e-mail addresses, username mentions, hashtags, cashtags, bot commands, phone numbers, and bank card numbers are detected automatically. To disable automatic entity detection, pass `true` in the _skip_entity_detection_ field. Note that Telegram clients will display an alert to the user before opening an inline link ('Open this link?' together with the full URL).
 *
 * When {@link https://core.telegram.org/bots/api#rich-markdown-style | Markdown-style} or {@link https://core.telegram.org/bots/api#rich-html-style | HTML-style} formatting is used, you can use links in the form `tg://photo?id=...`, `tg://video?id=...`, `tg://document?id=...`, and `tg://audio?id=...` instead of an HTTP URL to reuse previously uploaded files or upload a new file.
 *
 * ##### Rich Message Limits
 *
 * Rich messages are subject to the following limits:
 *
 * - Up to **32768 UTF-8 characters** in the rich message text, including custom emoji alternative text and formula source.
 * - Up to **500 blocks**, including nested blocks, list items, ordered list items, table rows, quotation blocks, and details blocks.
 * - Up to **16 levels** of nested formatting and blocks.
 * - Up to **50 media attachments** in total.
 * - Up to **20 columns** in a table.
 *
 * ##### Rich Markdown style
 *
 * To use this mode, pass rich message content in the _markdown_ field. Use the following syntax in your message:
 *
 * ````markdown
 * **bold text**
 * __bold text__
 * *italic text*
 * _italic text_
 * ~~strikethrough text~~
 * `inline fixed-width code`
 * ==marked text==
 * ||spoiler||
 *
 * [inline URL](https://t.me/)
 * [inline e-mail](mailto:user@example.com)
 * [inline phone number](tel:+123456789)
 * [inline mention of a user](tg://user?id=123456789)
 * ![👍](tg://emoji?id=5368324170671202286)
 * ![22:45 tomorrow](tg://time?unix=1647531900&format=wDT)
 * $x^2 + y^2$
 * \#hashtag $USD +12345678901, card: 4242 4242 4242 4242, https://t.me t.me a@t.me /command @username
 * all the text above was on the same line
 *
 * # Heading 1
 * ## Heading 2
 * ### Heading 3
 * #### Heading 4
 * ##### Heading 5
 * ###### Heading 6
 *
 * Paragraph text
 *
 * ```python
 * print('pre-formatted fixed-width code block written in the Python programming language')
 * ```
 *
 * ---
 *
 * - unordered list item
 * * unordered list item
 * + unordered list item
 *
 * 1. ordered list item
 * 2. ordered list item
 *
 * - [ ] task list item
 * - [x] completed task list item
 *
 * >Block quotation started
 * >
 * >Block quotation continued on the next line
 * >Block quotation continued on the same line
 * >
 * >The last line of the block quotation
 *
 * ![](https://telegram.org/example/photo.jpg)
 * ![](https://telegram.org/example/video.mp4)
 * ![](https://telegram.org/example/audio.mp3)
 * ![](https://telegram.org/example/audio.ogg)
 * ![](https://telegram.org/example/animation.gif)
 * ![](https://telegram.org/example/document.zip)
 *
 * ![](https://telegram.org/example/photo.jpg "Photo caption")
 * ![](https://telegram.org/example/video.mp4 "Video caption")
 * ![](https://telegram.org/example/audio.mp3 "Audio caption")
 * ![](https://telegram.org/example/audio.ogg "Voice note caption")
 * ![](https://telegram.org/example/animation.gif "Animation caption")
 * ![](https://telegram.org/example/document.zip "Document caption")
 *
 * | Header 1 | Header 2 |
 * |:---------|:--------:|
 * | left     | center   |
 *
 * Text with a reference[^id1] and another one[^id2].
 *
 * [^id1]: Definition of the first footnote.
 * [^id2]: Definition of the second footnote.
 *
 * $$E = mc^2$$
 *
 * ```math
 * E = mc^2
 * ```
 *
 * ## Example Nested Syntax Report for _Q1_
 * Intro with <u>underlined text</u>, ==marked text==, and $x^2 + y^2$.
 * **Bold _italic <u>underlined italic bold</u> italic_ bold**
 * <u>In inline tags, nested **markdown** is parsed</u>
 * >Quote with **bold text, ~~strikethrough, and <tg-spoiler>spoiler</tg-spoiler>~~**, plus [a link](https://t.me/).
 *
 * - List item with `code`, <sup>superscript</sup>, <sub>subscript</sub>, and a footnote[^note]
 * - Another item with **bold <tg-spoiler><code>spoiler code</code></tg-spoiler>**
 * - Another item with ~~strikethrough and <ins>inserted text</ins>~~
 *
 * | Metric | Value |
 * |:-------|------:|
 * | Speed  | **42** <sup>ms</sup> |
 * | Status | <tg-spoiler>ready</tg-spoiler> |
 *
 * [^note]: Footnote with _italic text_ and <u>HTML underline</u>.
 *
 * ---
 *
 * # Details blocks can contain Markdown content:
 *
 * <details open><summary>Summary with **bold text**</summary>
 *
 * ### Details heading
 * - List item with _italic text_
 * - List item with <tg-spoiler>spoiler</tg-spoiler>
 *
 * </details>
 *
 * # Collages and slideshows can contain Markdown media blocks:
 *
 * <tg-collage>
 *
 * ![](https://telegram.org/example/photo.jpg)
 * ![](https://telegram.org/example/video.mp4)
 *
 * </tg-collage>
 *
 * <tg-slideshow>
 *
 * ![](https://telegram.org/example/photo.jpg)
 * ![](https://telegram.org/example/video.mp4)
 *
 * </tg-slideshow>
 * ````
 *
 * For formatting features that don't have Markdown syntax, use {@link https://core.telegram.org/bots/api#rich-html-style | HTML tags}:
 *
 * ```html
 * <u>underlined text</u>, <ins>underlined text</ins>
 * <sub>subscript text</sub>
 * <sup>superscript text</sup>
 * <a name="chapter-1"></a>
 * <aside>Pull quote<cite>The Author</cite></aside>
 * <details open><summary>Title</summary>Content</details>
 * <tg-map lat="41.9" long="12.5" zoom="14"/>
 * <tg-collage><img src="https://telegram.org/example/photo.jpg"/><figcaption>Caption<cite>The Author</cite></figcaption></tg-collage>
 * <tg-slideshow><img src="https://telegram.org/example/photo.jpg"/><video src="https://telegram.org/example/video.mp4"/><figcaption>Slideshow caption<cite>The Author</cite></figcaption></tg-slideshow>
 * <p>Inline buttons:
 *   <tg-button type="url" style="success" url="https://t.me">url</tg-button>
 *   <tg-button type="url" url="tg://user?id=777000">user</tg-button>
 *   <tg-button type="callback_data" style="link" data="callback">callback with the date <tg-time unix="1647531900" format="wDT">22:45 tomorrow</tg-time> and the custom emoji <tg-emoji emoji-id="5368324170671202286"></tg-emoji></tg-button>
 *   <tg-button type="web_app" style="danger" url="https://telegram.org">Mini App (private chats only)</tg-button>
 *   <tg-button type="login_url" url="https://t.me" forward-text="forward text" request-write-access>login (requires domain set up via @BotFather)</tg-button>
 *   <tg-button type="switch_inline_query" style="primary" query="inline">inline</tg-button>
 *   <tg-button type="switch_inline_query_current_chat" query="inline 2">inline 2</tg-button>
 *   <tg-button type="switch_inline_query_chosen_chat" query="inline 3" allow-user-chats allow-bot-chats allow-group-chats allow-channel-chats>inline 3</tg-button>
 *   <tg-button type="copy_text" text="...copy">Copy</tg-button>
 *   <tg-button type="disabled">Disabled</tg-button>
 * </p>
 * <tg-button-row align="left">
 *   <tg-button type="url" url="https://t.me">url</tg-button>
 *   <tg-button type="url" style="success" url="tg://user?id=777000">user</tg-button>
 *   <tg-button type="callback_data" style="link" data="callback">callback</tg-button>
 * </tg-button-row>
 * <tg-button-row align="center">
 *   <tg-button type="web_app" url="https://telegram.org">Mini App (private chats only)</tg-button>
 * </tg-button-row>
 * <tg-button-row align="center">
 *   <tg-button type="login_url" style="danger" url="https://t.me" forward-text="forward text" request-write-access>login (requires domain set up via @BotFather)</tg-button>
 * </tg-button-row>
 * <tg-button-row align="right">
 *   <tg-button type="switch_inline_query" query="inline">inline</tg-button>
 *   <tg-button type="switch_inline_query_current_chat" query="inline 2">inline 2</tg-button>
 *   <tg-button type="switch_inline_query_chosen_chat" query="inline 3" allow-user-chats allow-group-chats allow-channel-chats>inline 3</tg-button>
 * </tg-button-row>
 * <tg-button-row>
 *   <tg-button type="copy_text" text="...copy">Copy</tg-button>
 *   <tg-button type="disabled" style="primary">Disabled</tg-button>
 * </tg-button-row>
 * ```
 *
 * Additionally, you can use the following tag in {@link ApiMethods.sendRichMessageDraft | sendRichMessageDraft}:
 *
 * ```html
 * <tg-thinking>Thinking...</tg-thinking>
 * ```
 *
 * Please note:
 *
 * - Rich Markdown is compatible with GitHub Flavored Markdown where possible and can contain arbitrary HTML. Supported rich message HTML tags are parsed as described in {@link https://core.telegram.org/bots/api#rich-html-style | Rich HTML style}.
 * - Media can be specified only as a separate block.
 * - Media blocks support only HTTP and HTTPS URLs.
 * - Media type is determined by the MIME type and the URL of the media.
 * - In media syntax, the optional title after the URL is used as the caption; for example,  displays “Photo caption” under the media.
 * - Table cells can contain only inline formatting.
 * - Formula source is treated as raw LaTeX.
 * - Markdown isn't parsed inside block HTML tags other than \<details>, \<tg-collage> and \<tg-slideshow>; therefore, only HTML tags can be used there.
 * - See {@link https://core.telegram.org/bots/api#date-time-entity-formatting | date-time entity formatting} for more details about supported date-time formats.
 *
 * ##### Rich HTML style
 *
 * To use this mode, pass rich message content in the _html_ field. The following tags are currently supported:
 *
 * ```html
 * <a name="chapter-0"></a>
 * <b>bold text</b>, <strong>bold text</strong>
 * <i>italic text</i>, <em>italic text</em>
 * <u>underlined text</u>, <ins>underlined text</ins>
 * <s>strikethrough text</s>, <strike>strikethrough text</strike>, <del>strikethrough text</del>
 * <code>inline fixed-width code</code>
 * <mark>marked text</mark>
 * <sub>subscript text</sub>
 * <sup>superscript text</sup>
 * <tg-spoiler>spoiler</tg-spoiler>
 *
 * <a href="#note-1">Reference</a>
 * <a href="https://t.me/">inline URL</a>
 * <a href="mailto:user@example.com">inline e-mail</a>
 * <a href="tel:+123456789">inline phone number</a>
 * <a href="tg://user?id=123456789">inline mention of a user</a>
 * <a href="#chapter-1">in-document link</a>
 * <a name="chapter-1"></a>
 *
 * <tg-reference name="note-1">Referenced text</tg-reference>
 * <tg-emoji emoji-id="5368324170671202286">👍</tg-emoji>
 * <img src="tg://emoji?id=5368324170671202286" alt="👍"/>
 * <tg-time unix="1647531900" format="wDT">22:45 tomorrow</tg-time>
 * <tg-math>x^2 + y^2</tg-math>
 *
 * #hashtag $USD +12345678901, card: 4242 4242 4242 4242, https://t.me t.me a@t.me /command @username
 *
 * all the text above was on the same line
 *
 * <h1>Heading 1</h1>
 * <h2>Heading 2</h2>
 * <h3>Heading 3</h3>
 * <h4>Heading 4</h4>
 * <h5>Heading 5</h5>
 * <h6>Heading 6</h6>
 *
 * <a name="chapter-2"></a>
 *
 * <p>Paragraph text</p>
 * <pre>pre-formatted fixed-width code block</pre>
 * <pre><code class="language-python">  print('pre-formatted fixed-width code block written in the Python programming language')</code></pre>
 * <footer>Footer text</footer>
 * <hr/>
 * <ul><li>unordered list item</li></ul>
 * <ol><li>ordered list item</li></ol>
 * <ol start="3" type="a" reversed><li>ordered list item</li></ol>
 * <ol><li value="7" type="i">ordered list item with explicit number</li></ol>
 * <ul>
 * <li><input type="checkbox" checked>Checked checkbox</li>
 * <li><input type="checkbox">Unchecked checkbox</li>
 * </ul>
 *
 * <blockquote>Block quotation started<br>Block quotation continued<br>The last line of the block quotation<cite>The Author</cite></blockquote>
 * <blockquote expandable>Expandable block quotation started<br>Expandable block quotation continued<br>Expandable block quotation continued<br>Expandable block quotation continued<br>The last line of the expandable block quotation<cite>The Author</cite></blockquote>
 * <aside>Pull quote<cite>The Author</cite></aside>
 *
 * <img src="https://telegram.org/example/photo.jpg"/>
 * <video src="https://telegram.org/example/video.mp4"></video>
 * <audio src="https://telegram.org/example/audio.mp3"></audio>
 * <audio src="https://telegram.org/example/audio.ogg"></audio>
 * <video src="https://telegram.org/example/animation.gif"></video>
 * <tg-document src="https://telegram.org/example/document.zip"></tg-document>
 *
 * <figure><img src="https://telegram.org/example/photo.jpg" tg-spoiler/><figcaption>Photo caption<cite>Photo credit</cite></figcaption></figure>
 * <figure><video src="https://telegram.org/example/video.mp4" tg-spoiler></video><figcaption>Video caption</figcaption></figure>
 * <figure><audio src="https://telegram.org/example/audio.mp3"></audio><figcaption>Audio caption</figcaption></figure>
 * <figure><audio src="https://telegram.org/example/audio.ogg"></audio><figcaption>Voice note caption</figcaption></figure>
 * <figure><video src="https://telegram.org/example/animation.gif" tg-spoiler></video><figcaption>Animation caption</figcaption></figure>
 * <figure><tg-document src="https://telegram.org/example/document.zip"></tg-document><figcaption>Document caption</figcaption></figure>
 *
 * <tg-map lat="41.9" long="12.5" zoom="14"/>
 * <figure><tg-map lat="41.9" long="12.5" zoom="14"/><figcaption>Map caption</figcaption></figure>
 *
 * <tg-collage><img src="https://telegram.org/example/photo.jpg"/><video src="https://telegram.org/example/video.mp4"/></tg-collage>
 * <tg-collage><video src="https://telegram.org/example/video.mp4"/><img src="https://telegram.org/example/photo.jpg"/><figcaption>Collage caption</figcaption></tg-collage>
 * <tg-slideshow><img src="https://telegram.org/example/photo.jpg"/><video src="https://telegram.org/example/video.mp4"/></tg-slideshow>
 * <tg-slideshow><video src="https://telegram.org/example/video.mp4"/><img src="https://telegram.org/example/photo.jpg"/><figcaption>Slideshow caption</figcaption></tg-slideshow>
 *
 * <table><tr><th>Header 1</th><th>Header 2</th></tr><tr><td>Value 1</td><td>Value 2</td></tr></table>
 * <table bordered striped compact><caption>Table caption</caption>
 * <tr><td colspan="2" rowspan="2" align="left">Value</td><td align="center">Value2</td><td align="right">Value3</td></tr>
 * <tr><td valign="top">Value4</td><td valign="middle">Value5</td><td valign="bottom">Value6</td></tr>
 * <tr><td>Value7</td></tr></table>
 *
 * <details><summary>Title</summary>Content</details>
 * <details open><summary>Title</summary>Content</details>
 * <tg-math-block>E = mc^2</tg-math-block>
 * <p>Inline buttons:
 *   <tg-button type="url" style="success" url="https://t.me">url</tg-button>
 *   <tg-button type="url" url="tg://user?id=777000">user</tg-button>
 *   <tg-button type="callback_data" style="link" data="callback">callback with the date <tg-time unix="1647531900" format="wDT">22:45 tomorrow</tg-time> and the custom emoji <tg-emoji emoji-id="5368324170671202286"></tg-emoji></tg-button>
 *   <tg-button type="web_app" style="danger" url="https://telegram.org">Mini App (private chats only)</tg-button>
 *   <tg-button type="login_url" url="https://t.me" forward-text="forward text" request-write-access>login (requires domain set up via @BotFather)</tg-button>
 *   <tg-button type="switch_inline_query" style="primary" query="inline">inline</tg-button>
 *   <tg-button type="switch_inline_query_current_chat" query="inline 2">inline 2</tg-button>
 *   <tg-button type="switch_inline_query_chosen_chat" query="inline 3" allow-user-chats allow-bot-chats allow-group-chats allow-channel-chats>inline 3</tg-button>
 *   <tg-button type="copy_text" text="...copy">Copy</tg-button>
 *   <tg-button type="disabled">Disabled</tg-button>
 * </p>
 * <tg-button-row align="left">
 *   <tg-button type="url" url="https://t.me">url</tg-button>
 *   <tg-button type="url" style="success" url="tg://user?id=777000">user</tg-button>
 *   <tg-button type="callback_data" style="link" data="callback">callback</tg-button>
 * </tg-button-row>
 * <tg-button-row align="center">
 *   <tg-button type="web_app" url="https://telegram.org">Mini App (private chats only)</tg-button>
 * </tg-button-row>
 * <tg-button-row align="center">
 *   <tg-button type="login_url" style="danger" url="https://t.me" forward-text="forward text" request-write-access>login (requires domain set up via @BotFather)</tg-button>
 * </tg-button-row>
 * <tg-button-row align="right">
 *   <tg-button type="switch_inline_query" query="inline">inline</tg-button>
 *   <tg-button type="switch_inline_query_current_chat" query="inline 2">inline 2</tg-button>
 *   <tg-button type="switch_inline_query_chosen_chat" query="inline 3" allow-user-chats allow-group-chats allow-channel-chats>inline 3</tg-button>
 * </tg-button-row>
 * <tg-button-row>
 *   <tg-button type="copy_text" text="...copy">Copy</tg-button>
 *   <tg-button type="disabled" style="primary">Disabled</tg-button>
 * </tg-button-row>
 * ```
 *
 * Additionally, you can use the following tag in {@link ApiMethods.sendRichMessageDraft | sendRichMessageDraft}:
 *
 * ```html
 * <tg-thinking>Thinking...</tg-thinking>
 * ```
 *
 * Please note:
 *
 * - Only the tags mentioned above are currently supported.
 * - All numerical HTML entities are supported.
 * - The API currently supports only the following named HTML entities: `&lt;`, `&gt;`, `&amp;`, `&quot;`, `&apos;`, `&nbsp;`, `&hellip;`, `&mdash;`, `&ndash;`, `&lsquo;`, `&rsquo;`, `&ldquo;` and `&rdquo;`.
 * - Use nested `pre` and `code` tags to define the programming language for a pre-formatted block.
 * - Programming language can't be specified for standalone `code` tags.
 * - Links `mailto:...`, `tel:...`, and `tg://user?id=...` are rendered as e-mail links, phone links, and inline mentions respectively. Other supported links are rendered as regular inline links.
 * - Images, videos, and audio files can be specified only as separate media blocks.
 * - Media blocks support only HTTP and HTTPS URLs.
 * - An empty `<a name="..."></a>` on its own creates an anchor that can be linked to with `<a href="#...">...</a>`.
 * - In `<figcaption>`, you can use `<cite>` tags to specify caption credit.
 * - Use `<tg-reference name="...">...</tg-reference>` to define referenced text that can be linked to with `<a href="#...">...</a>`.
 * - The body of a `<details>` tag can contain rich message content. If the `open` attribute is specified, the block is expanded by default.
 * - Formula source is treated as raw LaTeX.
 * - See {@link https://core.telegram.org/bots/api#date-time-entity-formatting | date-time entity formatting} for more details about supported date-time formats.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichmessage}
 */
export interface InputRichMessage {
    /**
     * Content of the rich message to send described as a list of blocks
     */
    blocks?: InputRichBlock[];
    /**
     * Content of the rich message to send described using HTML formatting. See {@link https://core.telegram.org/bots/api#rich-message-formatting-options | rich message formatting options} for more details. Use the _media_ field to specify the media used in the message.
     */
    html?: string;
    /**
     * Content of the rich message to send described using Markdown formatting. See {@link https://core.telegram.org/bots/api#rich-message-formatting-options | rich message formatting options} for more details. Use the _media_ field to specify the media used in the message.
     */
    markdown?: string;
    /**
     * List of media that are specified in the _markdown_ or _html_ fields using `tg://photo?id=`, `tg://video?id=`, `tg://document?id=`, and `tg://audio?id=` links
     */
    media?: InputRichMessageMedia[];
    /**
     * Pass `true` if the rich message must be shown right-to-left
     */
    is_rtl?: boolean;
    /**
     * Pass `true` to skip automatic detection of entities (e.g., URLs, email addresses, username mentions, hashtags, cashtags, bot commands, or phone numbers) in the text
     */
    skip_entity_detection?: boolean;
}
/**
 * Describes a media element embedded in an outgoing rich message.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichmessagemedia}
 */
export interface InputRichMessageMedia {
    /**
     * Unique identifier of the media used in a `tg://photo?id=`, `tg://video?id=`, `tg://document?id=`, or `tg://audio?id=` link. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.
     */
    id: string;
    /**
     * The media to be sent. Everything except the media itself and its properties is ignored.
     */
    media:
        | InputMediaAnimation
        | InputMediaAudio
        | InputMediaDocument
        | InputMediaPhoto
        | InputMediaVideo
        | InputMediaVoiceNote;
}
export interface ApiMethods {
    /**
     * Use this method to send rich messages. If the message contains a block with a media element, then the bot must have the right to send the media to the chat. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendrichmessage}
     */
    sendRichMessage(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent. The bot can send rich messages on behalf of a business account only if the corresponding user can send rich messages.
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`; required unless the message is sent as an ephemeral reply to a callback query
         */
        chat_id?: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * An object containing the parameters of the ephemeral message to send
         */
        ephemeral_message_parameters?: EphemeralMessageParameters;
        /**
         * The message to be sent
         */
        rich_message: InputRichMessage;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * Additional interface options. An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}, {@link https://core.telegram.org/bots/features#keyboards | custom reply keyboard}, instructions to remove a reply keyboard or to force a reply from the user.
         */
        reply_markup?:
            | InlineKeyboardMarkup
            | ReplyKeyboardMarkup
            | ReplyKeyboardRemove
            | ForceReply;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to stream a partial rich message to a user while the message is being generated. Note that the streamed draft is ephemeral and acts as a temporary 30-second preview - once the output is finalized, you **must** call {@link ApiMethods.sendRichMessage | sendRichMessage} with the complete message to persist it in the user's chat. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#sendrichmessagedraft}
     */
    sendRichMessageDraft(args: {
        /**
         * Unique identifier for the target private chat
         */
        chat_id: number;
        /**
         * Unique identifier for the target message thread
         */
        message_thread_id?: number;
        /**
         * Unique identifier of the message draft; must be non-zero. Changes to drafts with the same identifier are animated. Otherwise, the draft is replaced without animation.
         */
        draft_id: number;
        /**
         * The partial message to be streamed. Direct upload of new files and explicit upload of files by a URL aren't supported.
         */
        rich_message: InputRichMessage;
        /**
         * Pass `true` to show the user a button to stop further drafts. The bot will receive an {@link Update} “stopped_message_generation” if the user presses the button.
         */
        can_stop?: boolean;
        /**
         * Pass `true` to keep the draft in the chat when the button is pressed. The draft will still disappear after a short time or if the bot sends a message. To fully preserve the partial draft, the bot should send it as a new message.
         */
        keep_on_stop?: boolean;
    }): true;
}
/**
 * This object represents a button in a {@link RichMessage}. Exactly one of the fields other than _text_ and _style_ must be used to specify the type of the button.
 *
 * @see {@link https://core.telegram.org/bots/api#richmessagebutton}
 */
export interface RichMessageButton {
    /**
     * Text of the button. May contain only plain text, {@link RichTextCustomEmoji} and {@link RichTextDateTime} entities.
     */
    text: RichText;
    /**
     * Style of the button. Must be one of “danger”, “success”, “primary”, or “link” (the button is shown as a regular link without borders). Apps may use theme-specific colors for the button background and text based on the style. The style “link” is allowed only for callback buttons.
     */
    style?: "danger" | "success" | "primary" | "link";
    /**
     * HTTP or tg:// URL to be opened when the button is pressed. Links `tg://user?id=<user_id>` can be used to mention a user by their identifier without using a username, if this is allowed by their privacy settings.
     */
    url?: string;
    /**
     * Data to be sent in a {@link CallbackQuery | callback query} to the bot when the button is pressed, 1-64 bytes
     */
    callback_data?: string;
    /**
     * Description of the {@link https://core.telegram.org/bots/webapps | Web App} that will be launched when the user presses the button. The Web App will be able to send an arbitrary message on behalf of the user using the method {@link ApiMethods.answerWebAppQuery | answerWebAppQuery}. Available only in private chats between a user and the bot. Not supported for messages sent on behalf of a business account.
     */
    web_app?: WebAppInfo;
    /**
     * An HTTPS URL used to automatically authorize the user. Can be used as a replacement for the {@link https://core.telegram.org/widgets/login | Telegram Login Widget}. Not supported for ephemeral messages.
     */
    login_url?: Omit<LoginUrl, "bot_username">;
    /**
     * If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. May be empty, in which case just the bot's username will be inserted. Not supported for messages sent in channel direct messages chats and on behalf of a business account.
     */
    switch_inline_query?: string;
    /**
     * If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. May be empty, in which case only the bot's username will be inserted. Not supported in channels and for messages sent in channel direct messages chats and on behalf of a business account.
     */
    switch_inline_query_current_chat?: string;
    /**
     * If set, pressing the button will prompt the user to select one of their chats of the specified type, open that chat and insert the bot's username and the specified inline query in the input field. Not supported for messages sent in channel direct messages chats and on behalf of a business account.
     */
    switch_inline_query_chosen_chat?: SwitchInlineQueryChosenChat;
    /**
     * A button that copies the specified text to the clipboard
     */
    copy_text?: CopyTextButton;
    /**
     * If set, then the button is disabled and does nothing
     */
    disabled?: DisabledButton;
}
/**
 * This object represents a rich formatted text. Currently, it can be either a String for plain text, an Array of {@link RichText}, or any of the following types:
 *
 * - {@link RichTextBold}
 * - {@link RichTextItalic}
 * - {@link RichTextUnderline}
 * - {@link RichTextStrikethrough}
 * - {@link RichTextSpoiler}
 * - {@link RichTextDateTime}
 * - {@link RichTextTextMention}
 * - {@link RichTextSubscript}
 * - {@link RichTextSuperscript}
 * - {@link RichTextMarked}
 * - {@link RichTextCode}
 * - {@link RichTextCustomEmoji}
 * - {@link RichTextMathematicalExpression}
 * - {@link RichTextUrl}
 * - {@link RichTextEmailAddress}
 * - {@link RichTextPhoneNumber}
 * - {@link RichTextBankCardNumber}
 * - {@link RichTextTonAddress}
 * - {@link RichTextMention}
 * - {@link RichTextHashtag}
 * - {@link RichTextCashtag}
 * - {@link RichTextBotCommand}
 * - {@link RichTextButton}
 * - {@link RichTextAnchor}
 * - {@link RichTextAnchorLink}
 * - {@link RichTextReference}
 * - {@link RichTextReferenceLink}
 *
 * @see {@link https://core.telegram.org/bots/api#richtext}
 */
export type RichText =
    | string
    | RichText[]
    | RichTextBold
    | RichTextItalic
    | RichTextUnderline
    | RichTextStrikethrough
    | RichTextSpoiler
    | RichTextDateTime
    | RichTextTextMention
    | RichTextSubscript
    | RichTextSuperscript
    | RichTextMarked
    | RichTextCode
    | RichTextCustomEmoji
    | RichTextMathematicalExpression
    | RichTextUrl
    | RichTextEmailAddress
    | RichTextPhoneNumber
    | RichTextBankCardNumber
    | RichTextTonAddress
    | RichTextMention
    | RichTextHashtag
    | RichTextCashtag
    | RichTextBotCommand
    | RichTextButton
    | RichTextAnchor
    | RichTextAnchorLink
    | RichTextReference
    | RichTextReferenceLink;
/**
 * A bold text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextbold}
 */
export interface RichTextBold {
    /**
     * Type of the rich text, always “bold”
     */
    type: "bold";
    /**
     * The text
     */
    text: RichText;
}
/**
 * An italicized text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextitalic}
 */
export interface RichTextItalic {
    /**
     * Type of the rich text, always “italic”
     */
    type: "italic";
    /**
     * The text
     */
    text: RichText;
}
/**
 * An underlined text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextunderline}
 */
export interface RichTextUnderline {
    /**
     * Type of the rich text, always “underline”
     */
    type: "underline";
    /**
     * The text
     */
    text: RichText;
}
/**
 * A strikethrough text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextstrikethrough}
 */
export interface RichTextStrikethrough {
    /**
     * Type of the rich text, always “strikethrough”
     */
    type: "strikethrough";
    /**
     * The text
     */
    text: RichText;
}
/**
 * A text covered by a spoiler.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextspoiler}
 */
export interface RichTextSpoiler {
    /**
     * Type of the rich text, always “spoiler”
     */
    type: "spoiler";
    /**
     * The text
     */
    text: RichText;
}
/**
 * Formatted date and time.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextdatetime}
 */
export interface RichTextDateTime {
    /**
     * Type of the rich text, always “date_time”
     */
    type: "date_time";
    /**
     * The text
     */
    text: RichText;
    /**
     * The Unix time associated with the entity
     */
    unix_time: number;
    /**
     * The string that defines the formatting of the date and time. See {@link https://core.telegram.org/bots/api#date-time-entity-formatting | date-time entity formatting} for more details.
     */
    date_time_format: "r" | `${"w" | ""}${"d" | "D" | ""}${"t" | "T" | ""}`;
}
/**
 * A mention of a Telegram user by their identifier.
 *
 * @see {@link https://core.telegram.org/bots/api#richtexttextmention}
 */
export interface RichTextTextMention {
    /**
     * Type of the rich text, always “text_mention”
     */
    type: "text_mention";
    /**
     * The text
     */
    text: RichText;
    /**
     * The mentioned user
     */
    user: User;
}
/**
 * A subscript text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextsubscript}
 */
export interface RichTextSubscript {
    /**
     * Type of the rich text, always “subscript”
     */
    type: "subscript";
    /**
     * The text
     */
    text: RichText;
}
/**
 * A superscript text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextsuperscript}
 */
export interface RichTextSuperscript {
    /**
     * Type of the rich text, always “superscript”
     */
    type: "superscript";
    /**
     * The text
     */
    text: RichText;
}
/**
 * A marked text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextmarked}
 */
export interface RichTextMarked {
    /**
     * Type of the rich text, always “marked”
     */
    type: "marked";
    /**
     * The text
     */
    text: RichText;
}
/**
 * A monowidth text.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextcode}
 */
export interface RichTextCode {
    /**
     * Type of the rich text, always “code”
     */
    type: "code";
    /**
     * The text
     */
    text: RichText;
}
/**
 * A custom emoji.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextcustomemoji}
 */
export interface RichTextCustomEmoji {
    /**
     * Type of the rich text, always “custom_emoji”
     */
    type: "custom_emoji";
    /**
     * Unique identifier of the custom emoji. Use {@link ApiMethods.getCustomEmojiStickers | getCustomEmojiStickers} to get full information about the sticker.
     */
    custom_emoji_id: string;
    /**
     * Alternative emoji for the custom emoji
     */
    alternative_text: string;
}
/**
 * A mathematical expression.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextmathematicalexpression}
 */
export interface RichTextMathematicalExpression {
    /**
     * Type of the rich text, always “mathematical_expression”
     */
    type: "mathematical_expression";
    /**
     * The expression in LaTeX format
     */
    expression: string;
}
/**
 * A text with a link.
 *
 * @see {@link https://core.telegram.org/bots/api#richtexturl}
 */
export interface RichTextUrl {
    /**
     * Type of the rich text, always “url”
     */
    type: "url";
    /**
     * The text
     */
    text: RichText;
    /**
     * URL of the link
     */
    url: string;
}
/**
 * A text with an email address.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextemailaddress}
 */
export interface RichTextEmailAddress {
    /**
     * Type of the rich text, always “email_address”
     */
    type: "email_address";
    /**
     * The text
     */
    text: RichText;
    /**
     * The email address
     */
    email_address: string;
}
/**
 * A text with a phone number.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextphonenumber}
 */
export interface RichTextPhoneNumber {
    /**
     * Type of the rich text, always “phone_number”
     */
    type: "phone_number";
    /**
     * The text
     */
    text: RichText;
    /**
     * The phone number
     */
    phone_number: string;
}
/**
 * A text with a bank card number.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextbankcardnumber}
 */
export interface RichTextBankCardNumber {
    /**
     * Type of the rich text, always “bank_card_number”
     */
    type: "bank_card_number";
    /**
     * The text
     */
    text: RichText;
    /**
     * The bank card number
     */
    bank_card_number: string;
}
/**
 * An address in the TON blockchain.
 *
 * @see {@link https://core.telegram.org/bots/api#richtexttonaddress}
 */
export interface RichTextTonAddress {
    /**
     * Type of the rich text, always “ton_address”
     */
    type: "ton_address";
    /**
     * Text of the address
     */
    text: RichText;
    /**
     * The address
     */
    address: string;
}
/**
 * A mention by a username.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextmention}
 */
export interface RichTextMention {
    /**
     * Type of the rich text, always “mention”
     */
    type: "mention";
    /**
     * The text
     */
    text: RichText;
    /**
     * The username
     */
    username: string;
}
/**
 * A hashtag.
 *
 * @see {@link https://core.telegram.org/bots/api#richtexthashtag}
 */
export interface RichTextHashtag {
    /**
     * Type of the rich text, always “hashtag”
     */
    type: "hashtag";
    /**
     * The text
     */
    text: RichText;
    /**
     * The hashtag
     */
    hashtag: string;
}
/**
 * A cashtag.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextcashtag}
 */
export interface RichTextCashtag {
    /**
     * Type of the rich text, always “cashtag”
     */
    type: "cashtag";
    /**
     * The text
     */
    text: RichText;
    /**
     * The cashtag
     */
    cashtag: string;
}
/**
 * A bot command.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextbotcommand}
 */
export interface RichTextBotCommand {
    /**
     * Type of the rich text, always “bot_command”
     */
    type: "bot_command";
    /**
     * The text
     */
    text: RichText;
    /**
     * The bot command
     */
    bot_command: string;
}
/**
 * A button.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextbutton}
 */
export interface RichTextButton {
    /**
     * Type of the rich text, always “button”
     */
    type: "button";
    /**
     * The button
     */
    button: RichMessageButton;
}
/**
 * An anchor.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextanchor}
 */
export interface RichTextAnchor {
    /**
     * Type of the rich text, always “anchor”
     */
    type: "anchor";
    /**
     * The name of the anchor
     */
    name: string;
}
/**
 * A link to an anchor.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextanchorlink}
 */
export interface RichTextAnchorLink {
    /**
     * Type of the rich text, always “anchor_link”
     */
    type: "anchor_link";
    /**
     * The link text
     */
    text: RichText;
    /**
     * The name of the anchor. If the name is empty, then the link brings the user back to the top of the message.
     */
    anchor_name: string;
}
/**
 * A reference.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextreference}
 */
export interface RichTextReference {
    /**
     * Type of the rich text, always “reference”
     */
    type: "reference";
    /**
     * Text of the reference
     */
    text: RichText;
    /**
     * The name of the reference
     */
    name: string;
}
/**
 * A link to a reference.
 *
 * @see {@link https://core.telegram.org/bots/api#richtextreferencelink}
 */
export interface RichTextReferenceLink {
    /**
     * Type of the rich text, always “reference_link”
     */
    type: "reference_link";
    /**
     * The link text
     */
    text: RichText;
    /**
     * The name of the reference
     */
    reference_name: string;
}
/**
 * Caption of a rich formatted block.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockcaption}
 */
export interface RichBlockCaption {
    /**
     * Block caption
     */
    text: RichText;
    /**
     * Block credit which corresponds to the HTML tag \<cite>
     */
    credit?: RichText;
}
/**
 * Cell in a table.
 *
 * @see {@link https://core.telegram.org/bots/api#richblocktablecell}
 */
export interface RichBlockTableCell {
    /**
     * Text in the cell. If omitted, then the cell is invisible.
     */
    text?: RichText;
    /**
     * `true`, if the cell is a header cell
     */
    is_header?: true;
    /**
     * The number of columns the cell spans if it is bigger than 1
     */
    colspan?: number;
    /**
     * The number of rows the cell spans if it is bigger than 1
     */
    rowspan?: number;
    /**
     * Horizontal cell content alignment. Currently, must be one of “left”, “center”, or “right”.
     */
    align: "left" | "center" | "right";
    /**
     * Vertical cell content alignment. Currently, must be one of “top”, “middle”, or “bottom”.
     */
    valign: "top" | "middle" | "bottom";
}
/**
 * An item of a list.
 *
 * @see {@link https://core.telegram.org/bots/api#richblocklistitem}
 */
export interface RichBlockListItem {
    /**
     * Label of the item
     */
    label: string;
    /**
     * The content of the item
     */
    blocks: RichBlock[];
    /**
     * `true`, if the item has a checkbox
     */
    has_checkbox?: true;
    /**
     * `true`, if the item has a checked checkbox
     */
    is_checked?: true;
    /**
     * For ordered lists, the numeric value of the item label
     */
    value?: number;
    /**
     * For ordered lists, the type of the item label; must be one of “a” for lowercase letters, “A” for uppercase letters, “i” for lowercase Roman numerals, “I” for uppercase Roman numerals, or “1” for decimal numbers
     */
    type?: "a" | "A" | "i" | "I" | "1";
}
/**
 * This object represents a block in a rich formatted message. Currently, it can be any of the following types:
 *
 * - {@link RichBlockParagraph}
 * - {@link RichBlockSectionHeading}
 * - {@link RichBlockPreformatted}
 * - {@link RichBlockFooter}
 * - {@link RichBlockDivider}
 * - {@link RichBlockMathematicalExpression}
 * - {@link RichBlockAnchor}
 * - {@link RichBlockList}
 * - {@link RichBlockBlockQuotation}
 * - {@link RichBlockExpandableBlockQuotation}
 * - {@link RichBlockPullQuotation}
 * - {@link RichBlockCollage}
 * - {@link RichBlockSlideshow}
 * - {@link RichBlockTable}
 * - {@link RichBlockDetails}
 * - {@link RichBlockMap}
 * - {@link RichBlockButtons}
 * - {@link RichBlockAnimation}
 * - {@link RichBlockAudio}
 * - {@link RichBlockDocument}
 * - {@link RichBlockPhoto}
 * - {@link RichBlockVideo}
 * - {@link RichBlockVoiceNote}
 * - {@link RichBlockThinking}
 *
 * @see {@link https://core.telegram.org/bots/api#richblock}
 */
export type RichBlock =
    | RichBlockParagraph
    | RichBlockSectionHeading
    | RichBlockPreformatted
    | RichBlockFooter
    | RichBlockDivider
    | RichBlockMathematicalExpression
    | RichBlockAnchor
    | RichBlockList
    | RichBlockBlockQuotation
    | RichBlockExpandableBlockQuotation
    | RichBlockPullQuotation
    | RichBlockCollage
    | RichBlockSlideshow
    | RichBlockTable
    | RichBlockDetails
    | RichBlockMap
    | RichBlockButtons
    | RichBlockAnimation
    | RichBlockAudio
    | RichBlockDocument
    | RichBlockPhoto
    | RichBlockVideo
    | RichBlockVoiceNote
    | RichBlockThinking;
/**
 * A text paragraph, corresponding to the HTML tag `<p>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockparagraph}
 */
export interface RichBlockParagraph {
    /**
     * Type of the block, always “paragraph”
     */
    type: "paragraph";
    /**
     * Text of the block
     */
    text: RichText;
}
/**
 * A section heading, corresponding to the HTML tags `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, or `<h6>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblocksectionheading}
 */
export interface RichBlockSectionHeading {
    /**
     * Type of the block, always “heading”
     */
    type: "heading";
    /**
     * Text of the block
     */
    text: RichText;
    /**
     * Relative size of the text font; 1-6, 1 is the largest, 6 is the smallest
     */
    size: 1 | 2 | 3 | 4 | 5 | 6;
}
/**
 * A preformatted text block, corresponding to the nested HTML tags `<pre>` and `<code>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockpreformatted}
 */
export interface RichBlockPreformatted {
    /**
     * Type of the block, always “pre”
     */
    type: "pre";
    /**
     * Text of the block
     */
    text: RichText;
    /**
     * The programming language of the text
     */
    language?: string;
}
/**
 * A footer, corresponding to the HTML tag `<footer>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockfooter}
 */
export interface RichBlockFooter {
    /**
     * Type of the block, always “footer”
     */
    type: "footer";
    /**
     * Text of the block
     */
    text: RichText;
}
/**
 * A divider, corresponding to the HTML tag `<hr/>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockdivider}
 */
export interface RichBlockDivider {
    /**
     * Type of the block, always “divider”
     */
    type: "divider";
}
/**
 * A block with a mathematical expression in LaTeX format, corresponding to the custom HTML tag `<tg-math-block>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockmathematicalexpression}
 */
export interface RichBlockMathematicalExpression {
    /**
     * Type of the block, always “mathematical_expression”
     */
    type: "mathematical_expression";
    /**
     * The mathematical expression in LaTeX format
     */
    expression: string;
}
/**
 * A block with an anchor, corresponding to the HTML tag `<a>` with the attribute `name`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockanchor}
 */
export interface RichBlockAnchor {
    /**
     * Type of the block, always “anchor”
     */
    type: "anchor";
    /**
     * The name of the anchor
     */
    name: string;
}
/**
 * A list of blocks, corresponding to the HTML tag `<ul>` or `<ol>` with multiple nested tags `<li>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblocklist}
 */
export interface RichBlockList {
    /**
     * Type of the block, always “list”
     */
    type: "list";
    /**
     * Items of the list
     */
    items: RichBlockListItem[];
}
/**
 * A block quotation, corresponding to the HTML tag `<blockquote>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockblockquotation}
 */
export interface RichBlockBlockQuotation {
    /**
     * Type of the block, always “blockquote”
     */
    type: "blockquote";
    /**
     * Content of the block
     */
    blocks: RichBlock[];
    /**
     * Credit of the block
     */
    credit?: RichText;
}
/**
 * A block quotation, corresponding to the HTML tag `<blockquote>` with the custom attribute `"expandable"`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockexpandableblockquotation}
 */
export interface RichBlockExpandableBlockQuotation {
    /**
     * Type of the block, always “expandable_blockquote”
     */
    type: "expandable_blockquote";
    /**
     * Content of the block
     */
    blocks: RichBlock[];
    /**
     * Credit of the block
     */
    credit?: RichText;
}
/**
 * A quotation with centered text, loosely corresponding to the HTML tag `<aside>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockpullquotation}
 */
export interface RichBlockPullQuotation {
    /**
     * Type of the block, always “pullquote”
     */
    type: "pullquote";
    /**
     * Text of the block
     */
    text: RichText;
    /**
     * Credit of the block
     */
    credit?: RichText;
}
/**
 * A collage, corresponding to the custom HTML tag `<tg-collage>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockcollage}
 */
export interface RichBlockCollage {
    /**
     * Type of the block, always “collage”
     */
    type: "collage";
    /**
     * Elements of the collage
     */
    blocks: RichBlock[];
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A slideshow, corresponding to the custom HTML tag `<tg-slideshow>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockslideshow}
 */
export interface RichBlockSlideshow {
    /**
     * Type of the block, always “slideshow”
     */
    type: "slideshow";
    /**
     * Elements of the slideshow
     */
    blocks: RichBlock[];
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A table, corresponding to the HTML tag `<table>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblocktable}
 */
export interface RichBlockTable {
    /**
     * Type of the block, always “table”
     */
    type: "table";
    /**
     * Cells of the table
     */
    cells: RichBlockTableCell[][];
    /**
     * `true`, if the table has borders
     */
    is_bordered?: true;
    /**
     * `true`, if the table is striped
     */
    is_striped?: true;
    /**
     * `true`, if table cells have smaller indents
     */
    is_compact?: true;
    /**
     * Caption of the table
     */
    caption?: RichText;
}
/**
 * An expandable block for details disclosure, corresponding to the HTML tag `<details>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockdetails}
 */
export interface RichBlockDetails {
    /**
     * Type of the block, always “details”
     */
    type: "details";
    /**
     * Always shown summary of the block
     */
    summary: RichText;
    /**
     * Content of the block
     */
    blocks: RichBlock[];
    /**
     * `true`, if the content of the block is visible by default
     */
    is_open?: true;
}
/**
 * A block with a map, corresponding to the custom HTML tag `<tg-map>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockmap}
 */
export interface RichBlockMap {
    /**
     * Type of the block, always “map”
     */
    type: "map";
    /**
     * Location of the center of the map
     */
    location: Location;
    /**
     * Map zoom level
     */
    zoom: number;
    /**
     * Expected width of the map
     */
    width: number;
    /**
     * Expected height of the map
     */
    height: number;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block containing a list of buttons that are shown in one row, corresponding to the custom HTML tag `<tg-button-row>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockbuttons}
 */
export interface RichBlockButtons {
    /**
     * Type of the block, always “buttons”
     */
    type: "buttons";
    /**
     * The buttons
     */
    buttons: RichMessageButton[];
    /**
     * Horizontal alignment of the buttons. Currently, must be one of “left”, “center”, or “right”.
     */
    align?: "left" | "center" | "right";
}
/**
 * A block with an animation, corresponding to the HTML tag `<video>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockanimation}
 */
export interface RichBlockAnimation {
    /**
     * Type of the block, always “animation”
     */
    type: "animation";
    /**
     * The animation
     */
    animation: Animation;
    /**
     * `true`, if the media preview is covered by a spoiler animation
     */
    has_spoiler?: true;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a music file, corresponding to the HTML tag `<audio>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockaudio}
 */
export interface RichBlockAudio {
    /**
     * Type of the block, always “audio”
     */
    type: "audio";
    /**
     * The audio
     */
    audio: Audio;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a general file, corresponding to the custom HTML tag `<tg-document>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockdocument}
 */
export interface RichBlockDocument {
    /**
     * Type of the block, always “document”
     */
    type: "document";
    /**
     * The document
     */
    document: Document;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a photo, corresponding to the HTML tag `<img>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockphoto}
 */
export interface RichBlockPhoto {
    /**
     * Type of the block, always “photo”
     */
    type: "photo";
    /**
     * Available sizes of the photo
     */
    photo: PhotoSize[];
    /**
     * `true`, if the media preview is covered by a spoiler animation
     */
    has_spoiler?: true;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a video, corresponding to the HTML tag `<video>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockvideo}
 */
export interface RichBlockVideo {
    /**
     * Type of the block, always “video”
     */
    type: "video";
    /**
     * The video
     */
    video: Video;
    /**
     * `true`, if the media preview is covered by a spoiler animation
     */
    has_spoiler?: true;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a voice note, corresponding to the HTML tag `<audio>`.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockvoicenote}
 */
export interface RichBlockVoiceNote {
    /**
     * Type of the block, always “voice_note”
     */
    type: "voice_note";
    /**
     * The voice note
     */
    voice_note: Voice;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a “Thinking…” placeholder, corresponding to the custom HTML tag `<tg-thinking>`. The block may be used only in {@link ApiMethods.sendRichMessageDraft | sendRichMessageDraft}; therefore, it can't be received in messages. See {@link https://t.me/addemoji/AIActions | https://t.me/addemoji/AIActions} for examples of custom emoji that are recommended for usage in the block.
 *
 * @see {@link https://core.telegram.org/bots/api#richblockthinking}
 */
export interface RichBlockThinking {
    /**
     * Type of the block, always “thinking”
     */
    type: "thinking";
    /**
     * Text of the block. See {@link https://t.me/addemoji/AIActions | https://t.me/addemoji/AIActions} for examples of custom emoji that are recommended for usage in the block.
     */
    text: RichText;
}
/**
 * An item of a list to be sent.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblocklistitem}
 */
export interface InputRichBlockListItem {
    /**
     * The content of the item
     */
    blocks: InputRichBlock[];
    /**
     * Pass `true` if the item has a checkbox
     */
    has_checkbox?: true;
    /**
     * Pass `true` if the item has a checked checkbox
     */
    is_checked?: true;
    /**
     * For ordered lists, the numeric value of the item label
     */
    value?: number;
    /**
     * For ordered lists, the type of the item label; must be one of “a” for lowercase letters, “A” for uppercase letters, “i” for lowercase Roman numerals, “I” for uppercase Roman numerals, or “1” for decimal numbers
     */
    type?: "a" | "A" | "i" | "I" | "1";
}
/**
 * This object represents a block in a rich formatted message to be sent. Currently, it can be any of the following types:
 *
 * - {@link InputRichBlockParagraph}
 * - {@link InputRichBlockSectionHeading}
 * - {@link InputRichBlockPreformatted}
 * - {@link InputRichBlockFooter}
 * - {@link InputRichBlockDivider}
 * - {@link InputRichBlockMathematicalExpression}
 * - {@link InputRichBlockAnchor}
 * - {@link InputRichBlockList}
 * - {@link InputRichBlockBlockQuotation}
 * - {@link InputRichBlockExpandableBlockQuotation}
 * - {@link InputRichBlockPullQuotation}
 * - {@link InputRichBlockCollage}
 * - {@link InputRichBlockSlideshow}
 * - {@link InputRichBlockTable}
 * - {@link InputRichBlockDetails}
 * - {@link InputRichBlockMap}
 * - {@link InputRichBlockButtons}
 * - {@link InputRichBlockAnimation}
 * - {@link InputRichBlockAudio}
 * - {@link InputRichBlockDocument}
 * - {@link InputRichBlockPhoto}
 * - {@link InputRichBlockVideo}
 * - {@link InputRichBlockVoiceNote}
 * - {@link InputRichBlockThinking}
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblock}
 */
export type InputRichBlock =
    | InputRichBlockParagraph
    | InputRichBlockSectionHeading
    | InputRichBlockPreformatted
    | InputRichBlockFooter
    | InputRichBlockDivider
    | InputRichBlockMathematicalExpression
    | InputRichBlockAnchor
    | InputRichBlockList
    | InputRichBlockBlockQuotation
    | InputRichBlockExpandableBlockQuotation
    | InputRichBlockPullQuotation
    | InputRichBlockCollage
    | InputRichBlockSlideshow
    | InputRichBlockTable
    | InputRichBlockDetails
    | InputRichBlockMap
    | InputRichBlockButtons
    | InputRichBlockAnimation
    | InputRichBlockAudio
    | InputRichBlockDocument
    | InputRichBlockPhoto
    | InputRichBlockVideo
    | InputRichBlockVoiceNote
    | InputRichBlockThinking;
/**
 * A text paragraph, corresponding to the HTML tag `<p>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockparagraph}
 */
export interface InputRichBlockParagraph {
    /**
     * Type of the block, always “paragraph”
     */
    type: "paragraph";
    /**
     * Text of the block
     */
    text: RichText;
}
/**
 * A section heading, corresponding to the HTML tags `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, or `<h6>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblocksectionheading}
 */
export interface InputRichBlockSectionHeading {
    /**
     * Type of the block, always “heading”
     */
    type: "heading";
    /**
     * Text of the block
     */
    text: RichText;
    /**
     * Relative size of the text font; 1-6, 1 is the largest, 6 is the smallest
     */
    size: 1 | 2 | 3 | 4 | 5 | 6;
}
/**
 * A preformatted text block, corresponding to the nested HTML tags `<pre>` and `<code>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockpreformatted}
 */
export interface InputRichBlockPreformatted {
    /**
     * Type of the block, always “pre”
     */
    type: "pre";
    /**
     * Text of the block
     */
    text: RichText;
    /**
     * The programming language of the text
     */
    language?: string;
}
/**
 * A footer, corresponding to the HTML tag `<footer>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockfooter}
 */
export interface InputRichBlockFooter {
    /**
     * Type of the block, always “footer”
     */
    type: "footer";
    /**
     * Text of the block
     */
    text: RichText;
}
/**
 * A divider, corresponding to the HTML tag `<hr/>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockdivider}
 */
export interface InputRichBlockDivider {
    /**
     * Type of the block, always “divider”
     */
    type: "divider";
}
/**
 * A block with a mathematical expression in LaTeX format, corresponding to the custom HTML tag `<tg-math-block>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockmathematicalexpression}
 */
export interface InputRichBlockMathematicalExpression {
    /**
     * Type of the block, always “mathematical_expression”
     */
    type: "mathematical_expression";
    /**
     * The mathematical expression in LaTeX format
     */
    expression: string;
}
/**
 * A block with an anchor, corresponding to the HTML tag `<a>` with the attribute `name`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockanchor}
 */
export interface InputRichBlockAnchor {
    /**
     * Type of the block, always “anchor”
     */
    type: "anchor";
    /**
     * The name of the anchor
     */
    name: string;
}
/**
 * A list of blocks, corresponding to the HTML tag `<ul>` or `<ol>` with multiple nested tags `<li>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblocklist}
 */
export interface InputRichBlockList {
    /**
     * Type of the block, always “list”
     */
    type: "list";
    /**
     * Items of the list
     */
    items: InputRichBlockListItem[];
}
/**
 * A block quotation, corresponding to the HTML tag `<blockquote>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockblockquotation}
 */
export interface InputRichBlockBlockQuotation {
    /**
     * Type of the block, always “blockquote”
     */
    type: "blockquote";
    /**
     * Content of the block
     */
    blocks: InputRichBlock[];
    /**
     * Credit of the block
     */
    credit?: RichText;
}
/**
 * A block quotation, corresponding to the HTML tag `<blockquote>` with the custom attribute `"expandable"`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockexpandableblockquotation}
 */
export interface InputRichBlockExpandableBlockQuotation {
    /**
     * Type of the block, always “expandable_blockquote”
     */
    type: "expandable_blockquote";
    /**
     * Content of the block
     */
    blocks: InputRichBlock[];
    /**
     * Credit of the block
     */
    credit?: RichText;
}
/**
 * A quotation with centered text, loosely corresponding to the HTML tag `<aside>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockpullquotation}
 */
export interface InputRichBlockPullQuotation {
    /**
     * Type of the block, always “pullquote”
     */
    type: "pullquote";
    /**
     * Text of the block
     */
    text: RichText;
    /**
     * Credit of the block
     */
    credit?: RichText;
}
/**
 * A collage, corresponding to the custom HTML tag `<tg-collage>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockcollage}
 */
export interface InputRichBlockCollage {
    /**
     * Type of the block, always “collage”
     */
    type: "collage";
    /**
     * Elements of the collage
     */
    blocks: InputRichBlock[];
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A slideshow, corresponding to the custom HTML tag `<tg-slideshow>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockslideshow}
 */
export interface InputRichBlockSlideshow {
    /**
     * Type of the block, always “slideshow”
     */
    type: "slideshow";
    /**
     * Elements of the slideshow
     */
    blocks: InputRichBlock[];
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A table, corresponding to the HTML tag `<table>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblocktable}
 */
export interface InputRichBlockTable {
    /**
     * Type of the block, always “table”
     */
    type: "table";
    /**
     * Cells of the table
     */
    cells: RichBlockTableCell[][];
    /**
     * Pass `true` if the table has borders
     */
    is_bordered?: true;
    /**
     * Pass `true` if the table is striped
     */
    is_striped?: true;
    /**
     * Pass `true` if table cells must have smaller indents
     */
    is_compact?: true;
    /**
     * Caption of the table
     */
    caption?: RichText;
}
/**
 * An expandable block for details disclosure, corresponding to the HTML tag `<details>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockdetails}
 */
export interface InputRichBlockDetails {
    /**
     * Type of the block, always “details”
     */
    type: "details";
    /**
     * Always shown summary of the block
     */
    summary: RichText;
    /**
     * Content of the block
     */
    blocks: InputRichBlock[];
    /**
     * Pass `true` if the content of the block is visible by default
     */
    is_open?: true;
}
/**
 * A block with a map, corresponding to the custom HTML tag `<tg-map>`. The map's width and height must not exceed 10000 in total. The width and height ratio must be at most 20.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockmap}
 */
export interface InputRichBlockMap {
    /**
     * Type of the block, always “map”
     */
    type: "map";
    /**
     * Location of the center of the map
     */
    location: Location;
    /**
     * Map zoom level; 0-24
     */
    zoom?: number;
    /**
     * Map width; 0-10000
     */
    width?: number;
    /**
     * Map height; 0-10000
     */
    height?: number;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block containing a list of buttons that are shown in one row, corresponding to the custom HTML tag `<tg-button-row>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockbuttons}
 */
export interface InputRichBlockButtons {
    /**
     * Type of the block, always “buttons”
     */
    type: "buttons";
    /**
     * List of 1-8 buttons to send
     */
    buttons: RichMessageButton[];
    /**
     * Horizontal alignment of the buttons. Currently, must be one of “left”, “center”, or “right”.
     */
    align?: "left" | "center" | "right";
}
/**
 * A block with an animation, corresponding to the HTML tag `<video>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockanimation}
 */
export interface InputRichBlockAnimation {
    /**
     * Type of the block, always “animation”
     */
    type: "animation";
    /**
     * The animation. Caption is ignored.
     */
    animation: InputMediaAnimation;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a music file, corresponding to the HTML tag `<audio>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockaudio}
 */
export interface InputRichBlockAudio {
    /**
     * Type of the block, always “audio”
     */
    type: "audio";
    /**
     * The audio. Caption is ignored.
     */
    audio: InputMediaAudio;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a general file, corresponding to the custom HTML tag `<tg-document>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockdocument}
 */
export interface InputRichBlockDocument {
    /**
     * Type of the block, always “document”
     */
    type: "document";
    /**
     * The document. Caption is ignored.
     */
    document: InputMediaDocument;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a photo, corresponding to the HTML tag `<img>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockphoto}
 */
export interface InputRichBlockPhoto {
    /**
     * Type of the block, always “photo”
     */
    type: "photo";
    /**
     * The photo. Caption is ignored.
     */
    photo: InputMediaPhoto;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a video, corresponding to the HTML tag `<video>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockvideo}
 */
export interface InputRichBlockVideo {
    /**
     * Type of the block, always “video”
     */
    type: "video";
    /**
     * The video. Caption is ignored.
     */
    video: InputMediaVideo;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a voice note, corresponding to the HTML tag `<audio>`.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockvoicenote}
 */
export interface InputRichBlockVoiceNote {
    /**
     * Type of the block, always “voice_note”
     */
    type: "voice_note";
    /**
     * The voice note. Caption is ignored.
     */
    voice_note: InputMediaVoiceNote;
    /**
     * Caption of the block
     */
    caption?: RichBlockCaption;
}
/**
 * A block with a “Thinking…” placeholder, corresponding to the custom HTML tag `<tg-thinking>`. The block may be used only in {@link ApiMethods.sendRichMessageDraft | sendRichMessageDraft}; therefore, it can't be received in messages. See {@link https://t.me/addemoji/AIActions | https://t.me/addemoji/AIActions} for examples of custom emoji that are recommended for usage in the block.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichblockthinking}
 */
export interface InputRichBlockThinking {
    /**
     * Type of the block, always “thinking”
     */
    type: "thinking";
    /**
     * Text of the block. See {@link https://t.me/addemoji/AIActions | https://t.me/addemoji/AIActions} for examples of custom emoji that are recommended for usage in the block.
     */
    text: RichText;
}
// === INLINE MODE ===
/**
 * This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequery}
 */
export interface InlineQuery {
    /**
     * Unique identifier for this query
     */
    id: string;
    /**
     * Sender
     */
    from: User;
    /**
     * Text of the query (up to 256 characters)
     */
    query: string;
    /**
     * Offset of the results to be returned, can be controlled by the bot
     */
    offset: string;
    /**
     * Type of the chat from which the inline query was sent. Can be either “sender” for a private chat with the inline query sender, “private”, “group”, “supergroup”, or “channel”. The chat type should always be known for requests sent from official clients and most third-party clients, unless the request was sent from a secret chat.
     */
    chat_type?: "sender" | "private" | "group" | "supergroup" | "channel";
    /**
     * Sender location, only for bots that enabled user location requests via {@link https://t.me/botfather | \@BotFather} or using the parameter _needs_inline_query_location_ of the method {@link ApiMethods.setMySettings | setMySettings}
     */
    location?: Location;
}
export interface ApiMethods {
    /**
     * Use this method to send answers to an inline query. On success, `true` is returned.
     *
     * No more than **50** results per query are allowed.
     *
     * @see {@link https://core.telegram.org/bots/api#answerinlinequery}
     */
    answerInlineQuery(args: {
        /**
         * Unique identifier for the answered query
         */
        inline_query_id: string;
        /**
         * An Array of results for the inline query
         */
        results: InlineQueryResult[];
        /**
         * The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.
         */
        cache_time?: number;
        /**
         * Pass `true` if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query.
         */
        is_personal?: boolean;
        /**
         * Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.
         */
        next_offset?: string;
        /**
         * An object describing a button to be shown above inline query results
         */
        button?: InlineQueryResultsButton;
    }): true;
}
/**
 * This object represents a button to be shown above inline query results. You **must** use exactly one of the optional fields.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultsbutton}
 */
export interface InlineQueryResultsButton {
    /**
     * Label text on the button
     */
    text: string;
    /**
     * Description of the {@link https://core.telegram.org/bots/webapps | Web App} that will be launched when the user presses the button. The Web App will be able to switch back to the inline mode using the method {@link https://core.telegram.org/bots/webapps#initializing-mini-apps | switchInlineQuery} inside the Web App.
     */
    web_app?: WebAppInfo;
    /**
     * {@link https://core.telegram.org/bots/features#deep-linking | Deep-linking} parameter for the /start message sent to the bot when a user presses the button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.
     *
     * _Example:_ An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an OAuth link. Once done, the bot can offer a {@link InlineKeyboardMarkup | _switch_inline_} button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.
     */
    start_parameter?: string;
}
/**
 * This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:
 *
 * - {@link InlineQueryResultCachedAudio}
 * - {@link InlineQueryResultCachedDocument}
 * - {@link InlineQueryResultCachedGif}
 * - {@link InlineQueryResultCachedMpeg4Gif}
 * - {@link InlineQueryResultCachedPhoto}
 * - {@link InlineQueryResultCachedSticker}
 * - {@link InlineQueryResultCachedVideo}
 * - {@link InlineQueryResultCachedVoice}
 * - {@link InlineQueryResultArticle}
 * - {@link InlineQueryResultAudio}
 * - {@link InlineQueryResultContact}
 * - {@link InlineQueryResultGame}
 * - {@link InlineQueryResultDocument}
 * - {@link InlineQueryResultGif}
 * - {@link InlineQueryResultLocation}
 * - {@link InlineQueryResultMpeg4Gif}
 * - {@link InlineQueryResultPhoto}
 * - {@link InlineQueryResultVenue}
 * - {@link InlineQueryResultVideo}
 * - {@link InlineQueryResultVoice}
 *
 * **Note:** All URLs passed in inline query results will be available to end users and therefore must be assumed to be **public**.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresult}
 */
export type InlineQueryResult =
    | InlineQueryResultCachedAudio
    | InlineQueryResultCachedDocument
    | InlineQueryResultCachedGif
    | InlineQueryResultCachedMpeg4Gif
    | InlineQueryResultCachedPhoto
    | InlineQueryResultCachedSticker
    | InlineQueryResultCachedVideo
    | InlineQueryResultCachedVoice
    | InlineQueryResultArticle
    | InlineQueryResultAudio
    | InlineQueryResultContact
    | InlineQueryResultGame
    | InlineQueryResultDocument
    | InlineQueryResultGif
    | InlineQueryResultLocation
    | InlineQueryResultMpeg4Gif
    | InlineQueryResultPhoto
    | InlineQueryResultVenue
    | InlineQueryResultVideo
    | InlineQueryResultVoice;
/**
 * Represents a link to an article or web page.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultarticle}
 */
export interface InlineQueryResultArticle {
    /**
     * Type of the result, must be _article_
     */
    type: "article";
    /**
     * Unique identifier for this result, 1-64 Bytes
     */
    id: string;
    /**
     * Title of the result
     */
    title: string;
    /**
     * Content of the message to be sent
     */
    input_message_content: InputMessageContent;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * URL of the result
     */
    url?: string;
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * Url of the thumbnail for the result
     */
    thumbnail_url?: string;
    /**
     * Thumbnail width
     */
    thumbnail_width?: number;
    /**
     * Thumbnail height
     */
    thumbnail_height?: number;
}
/**
 * Represents a link to a photo. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the photo.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultphoto}
 */
export interface InlineQueryResultPhoto {
    /**
     * Type of the result, must be _photo_
     */
    type: "photo";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid URL of the photo. Photo must be in **JPEG** format. Photo size must not exceed 5MB.
     */
    photo_url: string;
    /**
     * URL of the thumbnail for the photo
     */
    thumbnail_url: string;
    /**
     * Width of the photo
     */
    photo_width?: number;
    /**
     * Height of the photo
     */
    photo_height?: number;
    /**
     * Title for the result
     */
    title?: string;
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * Caption of the photo to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the photo caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the photo
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the animation.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultgif}
 */
export interface InlineQueryResultGif {
    /**
     * Type of the result, must be _gif_
     */
    type: "gif";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid URL for the GIF file
     */
    gif_url: string;
    /**
     * Width of the GIF
     */
    gif_width?: number;
    /**
     * Height of the GIF
     */
    gif_height?: number;
    /**
     * Duration of the GIF in seconds
     */
    gif_duration?: number;
    /**
     * URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result
     */
    thumbnail_url: string;
    /**
     * MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”.
     */
    thumbnail_mime_type?: "image/jpeg" | "image/gif" | "video/mp4";
    /**
     * Title for the result
     */
    title?: string;
    /**
     * Caption of the GIF file to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the GIF animation
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the animation.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultmpeg4gif}
 */
export interface InlineQueryResultMpeg4Gif {
    /**
     * Type of the result, must be _mpeg4_gif_
     */
    type: "mpeg4_gif";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid URL for the MPEG4 file
     */
    mpeg4_url: string;
    /**
     * Video width
     */
    mpeg4_width?: number;
    /**
     * Video height
     */
    mpeg4_height?: number;
    /**
     * Video duration in seconds
     */
    mpeg4_duration?: number;
    /**
     * URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result
     */
    thumbnail_url: string;
    /**
     * MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”.
     */
    thumbnail_mime_type?: "image/jpeg" | "image/gif" | "video/mp4";
    /**
     * Title for the result
     */
    title?: string;
    /**
     * Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the video animation
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the video.
 *
 * > If an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using _input_message_content_.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultvideo}
 */
export interface InlineQueryResultVideo {
    /**
     * Type of the result, must be _video_
     */
    type: "video";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid URL for the embedded video player or video file
     */
    video_url: string;
    /**
     * MIME type of the content of the video URL, “text/html” or “video/mp4”
     */
    mime_type: "text/html" | "video/mp4";
    /**
     * URL of the thumbnail (JPEG only) for the video
     */
    thumbnail_url: string;
    /**
     * Title for the result
     */
    title: string;
    /**
     * Caption of the video to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the video caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * Video width
     */
    video_width?: number;
    /**
     * Video height
     */
    video_height?: number;
    /**
     * Video duration in seconds
     */
    video_duration?: number;
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the video. This field is **required** if InlineQueryResultVideo is used to send an HTML page as a result (e.g., a YouTube video).
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the audio.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultaudio}
 */
export interface InlineQueryResultAudio {
    /**
     * Type of the result, must be _audio_
     */
    type: "audio";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid URL for the audio file
     */
    audio_url: string;
    /**
     * Title
     */
    title: string;
    /**
     * Caption, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the audio caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Performer
     */
    performer?: string;
    /**
     * Audio duration in seconds
     */
    audio_duration?: number;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the audio
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the voice message.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultvoice}
 */
export interface InlineQueryResultVoice {
    /**
     * Type of the result, must be _voice_
     */
    type: "voice";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid URL for the voice recording
     */
    voice_url: string;
    /**
     * Recording title
     */
    title: string;
    /**
     * Caption, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the voice message caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Recording duration in seconds
     */
    voice_duration?: number;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the voice recording
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultdocument}
 */
export interface InlineQueryResultDocument {
    /**
     * Type of the result, must be _document_
     */
    type: "document";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * Title for the result
     */
    title: string;
    /**
     * Caption of the document to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the document caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * A valid URL for the file
     */
    document_url: string;
    /**
     * MIME type of the content of the file, either “application/pdf” or “application/zip”
     */
    mime_type: "application/pdf" | "application/zip";
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the file
     */
    input_message_content?: InputMessageContent;
    /**
     * URL of the thumbnail (JPEG only) for the file
     */
    thumbnail_url?: string;
    /**
     * Thumbnail width
     */
    thumbnail_width?: number;
    /**
     * Thumbnail height
     */
    thumbnail_height?: number;
}
/**
 * Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the location.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultlocation}
 */
export interface InlineQueryResultLocation {
    /**
     * Type of the result, must be _location_
     */
    type: "location";
    /**
     * Unique identifier for this result, 1-64 Bytes
     */
    id: string;
    /**
     * Location latitude in degrees
     */
    latitude: number;
    /**
     * Location longitude in degrees
     */
    longitude: number;
    /**
     * Location title
     */
    title: string;
    /**
     * The radius of uncertainty for the location, measured in meters; 0-1500
     */
    horizontal_accuracy?: number;
    /**
     * Period in seconds during which the location can be updated, must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely
     */
    live_period?: number;
    /**
     * For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.
     */
    heading?: number;
    /**
     * For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.
     */
    proximity_alert_radius?: number;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the location
     */
    input_message_content?: InputMessageContent;
    /**
     * Url of the thumbnail for the result
     */
    thumbnail_url?: string;
    /**
     * Thumbnail width
     */
    thumbnail_width?: number;
    /**
     * Thumbnail height
     */
    thumbnail_height?: number;
}
/**
 * Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the venue.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultvenue}
 */
export interface InlineQueryResultVenue {
    /**
     * Type of the result, must be _venue_
     */
    type: "venue";
    /**
     * Unique identifier for this result, 1-64 Bytes
     */
    id: string;
    /**
     * Latitude of the venue location in degrees
     */
    latitude: number;
    /**
     * Longitude of the venue location in degrees
     */
    longitude: number;
    /**
     * Title of the venue
     */
    title: string;
    /**
     * Address of the venue
     */
    address: string;
    /**
     * Foursquare identifier of the venue if known
     */
    foursquare_id?: string;
    /**
     * Foursquare type of the venue, if known. (For example, “arts_entertainment/default”, “arts_entertainment/aquarium” or “food/icecream”.)
     */
    foursquare_type?: string;
    /**
     * Google Places identifier of the venue
     */
    google_place_id?: string;
    /**
     * Google Places type of the venue. (See {@link https://developers.google.com/places/web-service/supported_types | supported types}.)
     */
    google_place_type?: string;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the venue
     */
    input_message_content?: InputMessageContent;
    /**
     * Url of the thumbnail for the result
     */
    thumbnail_url?: string;
    /**
     * Thumbnail width
     */
    thumbnail_width?: number;
    /**
     * Thumbnail height
     */
    thumbnail_height?: number;
}
/**
 * Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the contact.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcontact}
 */
export interface InlineQueryResultContact {
    /**
     * Type of the result, must be _contact_
     */
    type: "contact";
    /**
     * Unique identifier for this result, 1-64 Bytes
     */
    id: string;
    /**
     * Contact's phone number
     */
    phone_number: string;
    /**
     * Contact's first name
     */
    first_name: string;
    /**
     * Contact's last name
     */
    last_name?: string;
    /**
     * Additional data about the contact in the form of a {@link https://en.wikipedia.org/wiki/VCard | vCard}, 0-2048 bytes
     */
    vcard?: string;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the contact
     */
    input_message_content?: InputMessageContent;
    /**
     * Url of the thumbnail for the result
     */
    thumbnail_url?: string;
    /**
     * Thumbnail width
     */
    thumbnail_width?: number;
    /**
     * Thumbnail height
     */
    thumbnail_height?: number;
}
/**
 * Represents a {@link Game}.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultgame}
 */
export interface InlineQueryResultGame {
    /**
     * Type of the result, must be _game_
     */
    type: "game";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * Short name of the game
     */
    game_short_name: string;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
}
/**
 * Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the photo.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedphoto}
 */
export interface InlineQueryResultCachedPhoto {
    /**
     * Type of the result, must be _photo_
     */
    type: "photo";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier of the photo
     */
    photo_file_id: string;
    /**
     * Title for the result
     */
    title?: string;
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * Caption of the photo to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the photo caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the photo
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the animation.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedgif}
 */
export interface InlineQueryResultCachedGif {
    /**
     * Type of the result, must be _gif_
     */
    type: "gif";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier for the GIF file
     */
    gif_file_id: string;
    /**
     * Title for the result
     */
    title?: string;
    /**
     * Caption of the GIF file to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the GIF animation
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the animation.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedmpeg4gif}
 */
export interface InlineQueryResultCachedMpeg4Gif {
    /**
     * Type of the result, must be _mpeg4_gif_
     */
    type: "mpeg4_gif";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier for the MPEG4 file
     */
    mpeg4_file_id: string;
    /**
     * Title for the result
     */
    title?: string;
    /**
     * Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the video animation
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the sticker.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedsticker}
 */
export interface InlineQueryResultCachedSticker {
    /**
     * Type of the result, must be _sticker_
     */
    type: "sticker";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier of the sticker
     */
    sticker_file_id: string;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the sticker
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the file.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcacheddocument}
 */
export interface InlineQueryResultCachedDocument {
    /**
     * Type of the result, must be _document_
     */
    type: "document";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * Title for the result
     */
    title: string;
    /**
     * A valid file identifier for the file
     */
    document_file_id: string;
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * Caption of the document to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the document caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the file
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the video.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedvideo}
 */
export interface InlineQueryResultCachedVideo {
    /**
     * Type of the result, must be _video_
     */
    type: "video";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier for the video file
     */
    video_file_id: string;
    /**
     * Title for the result
     */
    title: string;
    /**
     * Short description of the result
     */
    description?: string;
    /**
     * Caption of the video to be sent, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the video caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the message media
     */
    show_caption_above_media?: boolean;
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the video
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the voice message.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedvoice}
 */
export interface InlineQueryResultCachedVoice {
    /**
     * Type of the result, must be _voice_
     */
    type: "voice";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier for the voice message
     */
    voice_file_id: string;
    /**
     * Voice message title
     */
    title: string;
    /**
     * Caption, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the voice message caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the voice message
     */
    input_message_content?: InputMessageContent;
}
/**
 * Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use _input_message_content_ to send a message with the specified content instead of the audio.
 *
 * @see {@link https://core.telegram.org/bots/api#inlinequeryresultcachedaudio}
 */
export interface InlineQueryResultCachedAudio {
    /**
     * Type of the result, must be _audio_
     */
    type: "audio";
    /**
     * Unique identifier for this result, 1-64 bytes
     */
    id: string;
    /**
     * A valid file identifier for the audio file
     */
    audio_file_id: string;
    /**
     * Caption, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the audio caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * {@link https://core.telegram.org/bots/features#inline-keyboards | Inline keyboard} attached to the message
     */
    reply_markup?: InlineKeyboardMarkup;
    /**
     * Content of the message to be sent instead of the audio
     */
    input_message_content?: InputMessageContent;
}
/**
 * This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following types:
 *
 * - {@link InputTextMessageContent}
 * - {@link InputRichMessageContent}
 * - {@link InputLocationMessageContent}
 * - {@link InputVenueMessageContent}
 * - {@link InputContactMessageContent}
 * - {@link InputInvoiceMessageContent}
 * - {@link InputWidgetMessageContent}
 * - {@link InputSharedWidgetMessageContent}
 *
 * @see {@link https://core.telegram.org/bots/api#inputmessagecontent}
 */
export type InputMessageContent =
    | InputTextMessageContent
    | InputRichMessageContent
    | InputLocationMessageContent
    | InputVenueMessageContent
    | InputContactMessageContent
    | InputInvoiceMessageContent
    | InputWidgetMessageContent
    | InputSharedWidgetMessageContent;
/**
 * Represents the {@link InputMessageContent | content} of a text message to be sent as the result of an inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#inputtextmessagecontent}
 */
export interface InputTextMessageContent {
    /**
     * Text of the message to be sent, 1-4096 characters
     */
    message_text: string;
    /**
     * Mode for parsing entities in the message text. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in message text, which can be specified instead of _parse_mode_
     */
    entities?: MessageEntity[];
    /**
     * Link preview generation options for the message
     */
    link_preview_options?: LinkPreviewOptions;
}
/**
 * Represents the {@link InputMessageContent | content} of a rich message to be sent as the result of an inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#inputrichmessagecontent}
 */
export interface InputRichMessageContent {
    /**
     * The message to be sent. Only previously uploaded files may be used in the message.
     */
    rich_message: InputRichMessage;
}
/**
 * Represents the {@link InputMessageContent | content} of a location message to be sent as the result of an inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#inputlocationmessagecontent}
 */
export interface InputLocationMessageContent {
    /**
     * Latitude of the location in degrees
     */
    latitude: number;
    /**
     * Longitude of the location in degrees
     */
    longitude: number;
    /**
     * The radius of uncertainty for the location, measured in meters; 0-1500
     */
    horizontal_accuracy?: number;
    /**
     * Period in seconds during which the location can be updated, must be between 60 and 86400, or 0x7FFFFFFF for live locations that can be edited indefinitely
     */
    live_period?: number;
    /**
     * For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.
     */
    heading?: number;
    /**
     * For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.
     */
    proximity_alert_radius?: number;
}
/**
 * Represents the {@link InputMessageContent | content} of a venue message to be sent as the result of an inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#inputvenuemessagecontent}
 */
export interface InputVenueMessageContent {
    /**
     * Latitude of the venue in degrees
     */
    latitude: number;
    /**
     * Longitude of the venue in degrees
     */
    longitude: number;
    /**
     * Name of the venue
     */
    title: string;
    /**
     * Address of the venue
     */
    address: string;
    /**
     * Foursquare identifier of the venue, if known
     */
    foursquare_id?: string;
    /**
     * Foursquare type of the venue, if known. (For example, “arts_entertainment/default”, “arts_entertainment/aquarium” or “food/icecream”.)
     */
    foursquare_type?: string;
    /**
     * Google Places identifier of the venue
     */
    google_place_id?: string;
    /**
     * Google Places type of the venue. (See {@link https://developers.google.com/places/web-service/supported_types | supported types}.)
     */
    google_place_type?: string;
}
/**
 * Represents the {@link InputMessageContent | content} of a contact message to be sent as the result of an inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#inputcontactmessagecontent}
 */
export interface InputContactMessageContent {
    /**
     * Contact's phone number
     */
    phone_number: string;
    /**
     * Contact's first name
     */
    first_name: string;
    /**
     * Contact's last name
     */
    last_name?: string;
    /**
     * Additional data about the contact in the form of a {@link https://en.wikipedia.org/wiki/VCard | vCard}, 0-2048 bytes
     */
    vcard?: string;
}
/**
 * Represents the {@link InputMessageContent | content} of an invoice message to be sent as the result of an inline query.
 *
 * @see {@link https://core.telegram.org/bots/api#inputinvoicemessagecontent}
 */
export interface InputInvoiceMessageContent {
    /**
     * Product name, 1-32 characters
     */
    title: string;
    /**
     * Product description, 1-255 characters
     */
    description: string;
    /**
     * Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes.
     */
    payload: string;
    /**
     * Payment provider token, obtained via {@link https://t.me/botfather | \@BotFather}. Pass an empty string for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    provider_token?: string;
    /**
     * Three-letter ISO 4217 currency code, see {@link https://core.telegram.org/bots/payments#supported-currencies | more on currencies}. Pass “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    currency: string;
    /**
     * Price breakdown, a list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    prices: LabeledPrice[];
    /**
     * The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    max_tip_amount?: number;
    /**
     * An Array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max_tip_amount_.
     */
    suggested_tip_amounts?: number[];
    /**
     * An object for data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider.
     */
    provider_data?: string;
    /**
     * URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service.
     */
    photo_url?: string;
    /**
     * Photo size in bytes
     */
    photo_size?: number;
    /**
     * Photo width
     */
    photo_width?: number;
    /**
     * Photo height
     */
    photo_height?: number;
    /**
     * Pass `true` if you require the user's full name to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    need_name?: boolean;
    /**
     * Pass `true` if you require the user's phone number to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    need_phone_number?: boolean;
    /**
     * Pass `true` if you require the user's email address to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    need_email?: boolean;
    /**
     * Pass `true` if you require the user's shipping address to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    need_shipping_address?: boolean;
    /**
     * Pass `true` if the user's phone number should be sent to the provider. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    send_phone_number_to_provider?: boolean;
    /**
     * Pass `true` if the user's email address should be sent to the provider. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    send_email_to_provider?: boolean;
    /**
     * Pass `true` if the final price depends on the shipping method. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
     */
    is_flexible?: boolean;
}
/**
 * Represents the {@link InputMessageContent | content} of a message with an {@link https://core.telegram.org/bots/widgets | HTML widget} to be sent as the result of an inline query. Currently, widgets can't be sent in response to inline queries in the production environment.
 *
 * @see {@link https://core.telegram.org/bots/api#inputwidgetmessagecontent}
 */
export interface InputWidgetMessageContent {
    /**
     * HTML code of the widget, 1-32768 bytes. The code must not exceed 4096 bytes when compressed by zlib with the maximum compression level.
     */
    html: string;
    /**
     * Width of the widget in logical pixels; omit if the widget must occupy the whole width of the message bubble. The width is clamped by the app to the range from 200 to the maximum width of the message bubble.
     */
    width?: number;
    /**
     * Height of the widget in logical pixels; omit if the height of the widget isn't fixed. The height is clamped by the app to the range 50-600.
     */
    height?: number;
    /**
     * Public data of the widget, 0-1024 bytes, which will be available wherever the widget is shown. If the widget is shared, then all messages with it will have the same public data.
     */
    public_data?: string;
    /**
     * Data of the widget, which is specific to the message, 0-1024 bytes
     */
    chat_data?: string;
    /**
     * Widget caption, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the widget caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the widget
     */
    show_caption_above_media?: boolean;
    /**
     * Pass `true` to allow the widget to send queries to the bot
     */
    allow_queries?: boolean;
    /**
     * Pass `true` to create a shared widget. Each message sent from the result creates a separate shared widget, whose identifier is received by the bot only in the field _widget_id_ of queries from the widget. To send an existing shared widget in response to an inline query, use {@link InputSharedWidgetMessageContent} instead.
     */
    is_shared?: boolean;
}
/**
 * Represents the {@link InputMessageContent | content} of a message with a shared widget to be sent as the result of an inline query. Currently, widgets can't be sent in response to inline queries in the production environment.
 *
 * @see {@link https://core.telegram.org/bots/api#inputsharedwidgetmessagecontent}
 */
export interface InputSharedWidgetMessageContent {
    /**
     * Unique identifier of the shared widget created by the bot
     */
    widget_id: string;
    /**
     * Data of the widget, which is specific to the message, 0-1024 bytes
     */
    chat_data?: string;
    /**
     * Widget caption, 0-1024 characters after entities parsing
     */
    caption?: string;
    /**
     * Mode for parsing entities in the widget caption. See {@link ParseMode | formatting options} for more details.
     */
    parse_mode?: ParseMode;
    /**
     * List of special entities that appear in the caption, which can be specified instead of _parse_mode_
     */
    caption_entities?: MessageEntity[];
    /**
     * Pass `true` if the caption must be shown above the widget
     */
    show_caption_above_media?: boolean;
}
/**
 * Represents a {@link InlineQueryResult | result} of an inline query that was chosen by the user and sent to their chat partner.
 *
 * **Note:** It is necessary to enable {@link https://core.telegram.org/bots/inline#collecting-feedback | inline feedback} via {@link https://t.me/botfather | \@BotFather} or using the parameter _inline_feedback_share_denominator_ of the method {@link ApiMethods.setMySettings | setMySettings} in order to receive these objects in updates.
 *
 * @see {@link https://core.telegram.org/bots/api#choseninlineresult}
 */
export interface ChosenInlineResult {
    /**
     * The unique identifier for the result that was chosen
     */
    result_id: string;
    /**
     * The user that chose the result
     */
    from: User;
    /**
     * Sender location, only for bots that enabled user location requests via {@link https://t.me/botfather | \@BotFather} or using the parameter _needs_inline_query_location_ of the method {@link ApiMethods.setMySettings | setMySettings}
     */
    location?: Location;
    /**
     * Identifier of the sent inline message. Available only if there is an {@link InlineKeyboardMarkup | inline keyboard} attached to the message. Will also be received in {@link CallbackQuery | callback queries} and can be used to {@link https://core.telegram.org/bots/api#updating-messages | edit} the message.
     */
    inline_message_id?: string;
    /**
     * The query that was used to obtain the result
     */
    query: string;
}
// === PAYMENTS ===
export interface ApiMethods {
    /**
     * Use this method to send invoices. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendinvoice}
     */
    sendInvoice(args: {
        /**
         * Unique identifier for the target chat or username of the target bot, supergroup, or channel in the format `@username`
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Identifier of the direct messages topic to which the message will be sent; required if the message is sent to a direct messages chat
         */
        direct_messages_topic_id?: number;
        /**
         * Product name, 1-32 characters
         */
        title: string;
        /**
         * Product description, 1-255 characters
         */
        description: string;
        /**
         * Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes.
         */
        payload: string;
        /**
         * Payment provider token, obtained via {@link https://t.me/botfather | \@BotFather}. Pass an empty string for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        provider_token?: string;
        /**
         * Three-letter ISO 4217 currency code, see {@link https://core.telegram.org/bots/payments#supported-currencies | more on currencies}. Pass “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        currency: string;
        /**
         * Price breakdown, a list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        prices: LabeledPrice[];
        /**
         * The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        max_tip_amount?: number;
        /**
         * An Array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max_tip_amount_.
         */
        suggested_tip_amounts?: number[];
        /**
         * Unique deep-linking parameter. If left empty, **forwarded copies** of the sent message will have a _Pay_ button, allowing multiple users to pay directly from the forwarded message, using the same invoice. If non-empty, forwarded copies of the sent message will have a _URL_ button with a deep link to the bot (instead of a _Pay_ button), with the value used as the start parameter.
         */
        start_parameter?: string;
        /**
         * JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider.
         */
        provider_data?: string;
        /**
         * URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.
         */
        photo_url?: string;
        /**
         * Photo size in bytes
         */
        photo_size?: number;
        /**
         * Photo width
         */
        photo_width?: number;
        /**
         * Photo height
         */
        photo_height?: number;
        /**
         * Pass `true` if you require the user's full name to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_name?: boolean;
        /**
         * Pass `true` if you require the user's phone number to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_phone_number?: boolean;
        /**
         * Pass `true` if you require the user's email address to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_email?: boolean;
        /**
         * Pass `true` if you require the user's shipping address to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_shipping_address?: boolean;
        /**
         * Pass `true` if the user's phone number should be sent to the provider. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        send_phone_number_to_provider?: boolean;
        /**
         * Pass `true` if the user's email address should be sent to the provider. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        send_email_to_provider?: boolean;
        /**
         * Pass `true` if the final price depends on the shipping method. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        is_flexible?: boolean;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * An object containing the parameters of the suggested post to send; for direct messages chats only. If the message is sent as a reply to another suggested post, then that suggested post is automatically declined.
         */
        suggested_post_parameters?: SuggestedPostParameters;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}. If empty, one 'Pay `total price`' button will be shown. If not empty, the first button must be a Pay button.
         */
        reply_markup?: InlineKeyboardMarkup;
    }): Message;
}
export interface ApiMethods {
    /**
     * Use this method to create a link for an invoice. Returns the created invoice link as `string` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#createinvoicelink}
     */
    createInvoiceLink(args: {
        /**
         * Unique identifier of the business connection on behalf of which the link will be created. For payments in {@link https://t.me/BotNews/90 | Telegram Stars} only.
         */
        business_connection_id?: string;
        /**
         * Product name, 1-32 characters
         */
        title: string;
        /**
         * Product description, 1-255 characters
         */
        description: string;
        /**
         * Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user; use it for your internal processes.
         */
        payload: string;
        /**
         * Payment provider token, obtained via {@link https://t.me/botfather | \@BotFather}. Pass an empty string for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        provider_token?: string;
        /**
         * Three-letter ISO 4217 currency code, see {@link https://core.telegram.org/bots/payments#supported-currencies | more on currencies}. Pass “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        currency: string;
        /**
         * Price breakdown, a list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.). Must contain exactly one item for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        prices: LabeledPrice[];
        /**
         * The number of seconds the subscription will be active for before the next payment. The currency must be set to “XTR” (Telegram Stars) if the parameter is used. Currently, it must always be 2592000 (30 days) if specified. Any number of subscriptions can be active for a given bot at the same time, including multiple concurrent subscriptions from the same user. Subscription price must not exceed 10000 Telegram Stars.
         */
        subscription_period?: 2592000;
        /**
         * The maximum accepted amount for tips in the _smallest units_ of the currency (integer, **not** float/double). For example, for a maximum tip of `US$ 1.45` pass `max_tip_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies). Defaults to 0. Not supported for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        max_tip_amount?: number;
        /**
         * An Array of suggested amounts of tips in the _smallest units_ of the currency (integer, **not** float/double). At most 4 suggested tip amounts can be specified. The suggested tip amounts must be positive, passed in a strictly increasing order and must not exceed _max_tip_amount_.
         */
        suggested_tip_amounts?: number[];
        /**
         * JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of the required fields should be provided by the payment provider.
         */
        provider_data?: string;
        /**
         * URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service.
         */
        photo_url?: string;
        /**
         * Photo size in bytes
         */
        photo_size?: number;
        /**
         * Photo width
         */
        photo_width?: number;
        /**
         * Photo height
         */
        photo_height?: number;
        /**
         * Pass `true` if you require the user's full name to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_name?: boolean;
        /**
         * Pass `true` if you require the user's phone number to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_phone_number?: boolean;
        /**
         * Pass `true` if you require the user's email address to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_email?: boolean;
        /**
         * Pass `true` if you require the user's shipping address to complete the order. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        need_shipping_address?: boolean;
        /**
         * Pass `true` if the user's phone number should be sent to the provider. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        send_phone_number_to_provider?: boolean;
        /**
         * Pass `true` if the user's email address should be sent to the provider. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        send_email_to_provider?: boolean;
        /**
         * Pass `true` if the final price depends on the shipping method. Ignored for payments in {@link https://t.me/BotNews/90 | Telegram Stars}.
         */
        is_flexible?: boolean;
    }): string;
}
export interface ApiMethods {
    /**
     * If you sent an invoice requesting a shipping address and the parameter _is_flexible_ was specified, the Bot API will send an {@link Update} with a _shipping_query_ field to the bot. Use this method to reply to shipping queries. On success, `true` is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#answershippingquery}
     */
    answerShippingQuery(args: {
        /**
         * Unique identifier for the query to be answered
         */
        shipping_query_id: string;
        /**
         * Pass `true` if delivery to the specified address is possible and `false` if there are any problems (for example, if delivery to the specified address is not possible)
         */
        ok: boolean;
        /**
         * Required if _ok_ is `true`. An Array of available shipping options.
         */
        shipping_options?: ShippingOption[];
        /**
         * Required if _ok_ is `false`. Error message in human-readable form that explains why it is impossible to complete the order (e.g. “Sorry, delivery to your desired address is unavailable”). Telegram will display this message to the user.
         */
        error_message?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an {@link Update} with the field _pre_checkout_query_. Use this method to respond to such pre-checkout queries. On success, `true` is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.
     *
     * @see {@link https://core.telegram.org/bots/api#answerprecheckoutquery}
     */
    answerPreCheckoutQuery(args: {
        /**
         * Unique identifier for the query to be answered
         */
        pre_checkout_query_id: string;
        /**
         * Specify `true` if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use `false` if there are any problems.
         */
        ok: boolean;
        /**
         * Required if _ok_ is `false`. Error message in human-readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.
         */
        error_message?: string;
    }): true;
}
export interface ApiMethods {
    /**
     * A method to get the current Telegram Stars balance of the bot. Requires no parameters. On success, returns a {@link StarAmount} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getmystarbalance}
     */
    getMyStarBalance(args: Empty): StarAmount;
}
export interface ApiMethods {
    /**
     * Returns the bot's Telegram Star transactions in chronological order. On success, returns a {@link StarTransactions} object.
     *
     * @see {@link https://core.telegram.org/bots/api#getstartransactions}
     */
    getStarTransactions(args: {
        /**
         * Number of transactions to skip in the response
         */
        offset?: number;
        /**
         * The maximum number of transactions to be retrieved. Values between 1-100 are accepted. Defaults to 100.
         */
        limit?: number;
    }): StarTransactions;
}
export interface ApiMethods {
    /**
     * Refunds a successful payment in {@link https://t.me/BotNews/90 | Telegram Stars}. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#refundstarpayment}
     */
    refundStarPayment(args: {
        /**
         * Identifier of the user whose payment will be refunded
         */
        user_id: number;
        /**
         * Telegram payment identifier
         */
        telegram_payment_charge_id: string;
    }): true;
}
export interface ApiMethods {
    /**
     * Allows the bot to cancel or re-enable extension of a subscription paid in Telegram Stars. Returns `true` on success.
     *
     * @see {@link https://core.telegram.org/bots/api#edituserstarsubscription}
     */
    editUserStarSubscription(args: {
        /**
         * Identifier of the user whose subscription will be edited
         */
        user_id: number;
        /**
         * Telegram payment identifier for the subscription
         */
        telegram_payment_charge_id: string;
        /**
         * Pass `true` to cancel extension of the user subscription; the subscription must be active up to the end of the current subscription period. Pass `false` to allow the user to re-enable a subscription that was previously canceled by the bot.
         */
        is_canceled: boolean;
    }): true;
}
/**
 * This object represents a portion of the price for goods or services.
 *
 * @see {@link https://core.telegram.org/bots/api#labeledprice}
 */
export interface LabeledPrice {
    /**
     * Portion label
     */
    label: string;
    /**
     * Price of the product in the _smallest units_ of the {@link https://core.telegram.org/bots/payments#supported-currencies | currency} (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).
     */
    amount: number;
}
/**
 * This object contains basic information about an invoice.
 *
 * @see {@link https://core.telegram.org/bots/api#invoice}
 */
export interface Invoice {
    /**
     * Product name
     */
    title: string;
    /**
     * Product description
     */
    description: string;
    /**
     * Unique bot deep-linking parameter that can be used to generate this invoice
     */
    start_parameter: string;
    /**
     * Three-letter ISO 4217 {@link https://core.telegram.org/bots/payments#supported-currencies | currency} code, or “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}
     */
    currency: string;
    /**
     * Total price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).
     */
    total_amount: number;
}
/**
 * This object represents a shipping address.
 *
 * @see {@link https://core.telegram.org/bots/api#shippingaddress}
 */
export interface ShippingAddress {
    /**
     * Two-letter {@link https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2 | ISO 3166-1 alpha-2} country code
     */
    country_code: string;
    /**
     * State, if applicable
     */
    state: string;
    /**
     * City
     */
    city: string;
    /**
     * First line for the address
     */
    street_line1: string;
    /**
     * Second line for the address
     */
    street_line2: string;
    /**
     * Address post code
     */
    post_code: string;
}
/**
 * This object represents information about an order.
 *
 * @see {@link https://core.telegram.org/bots/api#orderinfo}
 */
export interface OrderInfo {
    /**
     * User name
     */
    name?: string;
    /**
     * User's phone number
     */
    phone_number?: string;
    /**
     * User email
     */
    email?: string;
    /**
     * User shipping address
     */
    shipping_address?: ShippingAddress;
}
/**
 * This object represents one shipping option.
 *
 * @see {@link https://core.telegram.org/bots/api#shippingoption}
 */
export interface ShippingOption {
    /**
     * Shipping option identifier
     */
    id: string;
    /**
     * Option title
     */
    title: string;
    /**
     * List of price portions
     */
    prices: LabeledPrice[];
}
/**
 * This object contains basic information about a successful payment. Note that if the buyer initiates a chargeback with the relevant payment provider following this transaction, the funds may be debited from your balance. This is outside of Telegram's control.
 *
 * @see {@link https://core.telegram.org/bots/api#successfulpayment}
 */
export interface SuccessfulPayment {
    /**
     * Three-letter ISO 4217 {@link https://core.telegram.org/bots/payments#supported-currencies | currency} code, or “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}
     */
    currency: string;
    /**
     * Total price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).
     */
    total_amount: number;
    /**
     * Bot-specified invoice payload
     */
    invoice_payload: string;
    /**
     * Expiration date of the subscription, in Unix time; for recurring payments only
     */
    subscription_expiration_date?: number;
    /**
     * `true`, if the payment is a recurring payment for a subscription
     */
    is_recurring?: true;
    /**
     * `true`, if the payment is the first payment for a subscription
     */
    is_first_recurring?: true;
    /**
     * Identifier of the shipping option chosen by the user
     */
    shipping_option_id?: string;
    /**
     * Order information provided by the user
     */
    order_info?: OrderInfo;
    /**
     * Telegram payment identifier
     */
    telegram_payment_charge_id: string;
    /**
     * Provider payment identifier
     */
    provider_payment_charge_id: string;
}
/**
 * This object contains basic information about a refunded payment.
 *
 * @see {@link https://core.telegram.org/bots/api#refundedpayment}
 */
export interface RefundedPayment {
    /**
     * Three-letter ISO 4217 {@link https://core.telegram.org/bots/payments#supported-currencies | currency} code, or “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}. Currently, always “XTR”.
     */
    currency: "XTR";
    /**
     * Total refunded price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).
     */
    total_amount: number;
    /**
     * Bot-specified invoice payload
     */
    invoice_payload: string;
    /**
     * Telegram payment identifier
     */
    telegram_payment_charge_id: string;
    /**
     * Provider payment identifier
     */
    provider_payment_charge_id?: string;
}
/**
 * This object contains information about an incoming shipping query.
 *
 * @see {@link https://core.telegram.org/bots/api#shippingquery}
 */
export interface ShippingQuery {
    /**
     * Unique query identifier
     */
    id: string;
    /**
     * User who sent the query
     */
    from: User;
    /**
     * Bot-specified invoice payload
     */
    invoice_payload: string;
    /**
     * User-specified shipping address
     */
    shipping_address: ShippingAddress;
}
/**
 * This object contains information about an incoming pre-checkout query.
 *
 * @see {@link https://core.telegram.org/bots/api#precheckoutquery}
 */
export interface PreCheckoutQuery {
    /**
     * Unique query identifier
     */
    id: string;
    /**
     * User who sent the query
     */
    from: User;
    /**
     * Three-letter ISO 4217 {@link https://core.telegram.org/bots/payments#supported-currencies | currency} code, or “XTR” for payments in {@link https://t.me/BotNews/90 | Telegram Stars}
     */
    currency: string;
    /**
     * Total price in the _smallest units_ of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45`, `total_amount = 145`. See the _exp_ parameter in {@link https://core.telegram.org/bots/payments/currencies.json | currencies.json}; it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).
     */
    total_amount: number;
    /**
     * Bot-specified invoice payload
     */
    invoice_payload: string;
    /**
     * Identifier of the shipping option chosen by the user
     */
    shipping_option_id?: string;
    /**
     * Order information provided by the user
     */
    order_info?: OrderInfo;
}
/**
 * This object contains information about a paid media purchase.
 *
 * @see {@link https://core.telegram.org/bots/api#paidmediapurchased}
 */
export interface PaidMediaPurchased {
    /**
     * User who purchased the media
     */
    from: User;
    /**
     * Bot-specified paid media payload
     */
    paid_media_payload: string;
}
/**
 * This object describes the state of a revenue withdrawal operation. Currently, it can be one of
 *
 * - {@link RevenueWithdrawalStatePending}
 * - {@link RevenueWithdrawalStateSucceeded}
 * - {@link RevenueWithdrawalStateFailed}
 *
 * @see {@link https://core.telegram.org/bots/api#revenuewithdrawalstate}
 */
export type RevenueWithdrawalState =
    | RevenueWithdrawalStatePending
    | RevenueWithdrawalStateSucceeded
    | RevenueWithdrawalStateFailed;
/**
 * The withdrawal is in progress.
 *
 * @see {@link https://core.telegram.org/bots/api#revenuewithdrawalstatepending}
 */
export interface RevenueWithdrawalStatePending {
    /**
     * Type of the state, always “pending”
     */
    type: "pending";
}
/**
 * The withdrawal succeeded.
 *
 * @see {@link https://core.telegram.org/bots/api#revenuewithdrawalstatesucceeded}
 */
export interface RevenueWithdrawalStateSucceeded {
    /**
     * Type of the state, always “succeeded”
     */
    type: "succeeded";
    /**
     * Date the withdrawal was completed in Unix time
     */
    date: number;
    /**
     * An HTTPS URL that can be used to see transaction details
     */
    url: string;
}
/**
 * The withdrawal failed and the transaction was refunded.
 *
 * @see {@link https://core.telegram.org/bots/api#revenuewithdrawalstatefailed}
 */
export interface RevenueWithdrawalStateFailed {
    /**
     * Type of the state, always “failed”
     */
    type: "failed";
}
/**
 * Contains information about the affiliate that received a commission via this transaction.
 *
 * @see {@link https://core.telegram.org/bots/api#affiliateinfo}
 */
export interface AffiliateInfo {
    /**
     * The bot or the user that received an affiliate commission if it was received by a bot or a user
     */
    affiliate_user?: User;
    /**
     * The chat that received an affiliate commission if it was received by a chat
     */
    affiliate_chat?: Chat;
    /**
     * The number of Telegram Stars received by the affiliate for each 1000 Telegram Stars received by the bot from referred users
     */
    commission_per_mille: number;
    /**
     * Integer amount of Telegram Stars received by the affiliate from the transaction, rounded to 0; can be negative for refunds
     */
    amount: number;
    /**
     * The number of 1/1000000000 shares of Telegram Stars received by the affiliate; from -999999999 to 999999999; can be negative for refunds
     */
    nanostar_amount?: number;
}
/**
 * This object describes the source of a transaction, or its recipient for outgoing transactions. Currently, it can be one of
 *
 * - {@link TransactionPartnerUser}
 * - {@link TransactionPartnerChat}
 * - {@link TransactionPartnerAffiliateProgram}
 * - {@link TransactionPartnerFragment}
 * - {@link TransactionPartnerTelegramAds}
 * - {@link TransactionPartnerTelegramApi}
 * - {@link TransactionPartnerOther}
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartner}
 */
export type TransactionPartner =
    | TransactionPartnerUser
    | TransactionPartnerChat
    | TransactionPartnerAffiliateProgram
    | TransactionPartnerFragment
    | TransactionPartnerTelegramAds
    | TransactionPartnerTelegramApi
    | TransactionPartnerOther;
/**
 * Describes a transaction with a user.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartneruser}
 */
export interface TransactionPartnerUser {
    /**
     * Type of the transaction partner, always “user”
     */
    type: "user";
    /**
     * Type of the transaction, currently one of “invoice_payment” for payments via invoices, “paid_media_payment” for payments for paid media, “gift_purchase” for gifts sent by the bot, “premium_purchase” for Telegram Premium subscriptions gifted by the bot, “business_account_transfer” for direct transfers from managed business accounts
     */
    transaction_type:
        | "invoice_payment"
        | "paid_media_payment"
        | "gift_purchase"
        | "premium_purchase"
        | "business_account_transfer";
    /**
     * Information about the user
     */
    user: User;
    /**
     * Information about the affiliate that received a commission via this transaction. Can be available only for “invoice_payment” and “paid_media_payment” transactions.
     */
    affiliate?: AffiliateInfo;
    /**
     * Bot-specified invoice payload. Can be available only for “invoice_payment” transactions.
     */
    invoice_payload?: string;
    /**
     * The duration of the paid subscription. Can be available only for “invoice_payment” transactions.
     */
    subscription_period?: number;
    /**
     * Information about the paid media bought by the user; for “paid_media_payment” transactions only
     */
    paid_media?: PaidMedia[];
    /**
     * Bot-specified paid media payload. Can be available only for “paid_media_payment” transactions.
     */
    paid_media_payload?: string;
    /**
     * The gift sent to the user by the bot; for “gift_purchase” transactions only
     */
    gift?: Gift;
    /**
     * Number of months the gifted Telegram Premium subscription will be active for; for “premium_purchase” transactions only
     */
    premium_subscription_duration?: number;
}
/**
 * Describes a transaction with a chat.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartnerchat}
 */
export interface TransactionPartnerChat {
    /**
     * Type of the transaction partner, always “chat”
     */
    type: "chat";
    /**
     * Information about the chat
     */
    chat: Chat;
    /**
     * The gift sent to the chat by the bot
     */
    gift?: Gift;
}
/**
 * Describes the affiliate program that issued the affiliate commission received via this transaction.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartneraffiliateprogram}
 */
export interface TransactionPartnerAffiliateProgram {
    /**
     * Type of the transaction partner, always “affiliate_program”
     */
    type: "affiliate_program";
    /**
     * Information about the bot that sponsored the affiliate program
     */
    sponsor_user?: User;
    /**
     * The number of Telegram Stars received by the bot for each 1000 Telegram Stars received by the affiliate program sponsor from referred users
     */
    commission_per_mille: number;
}
/**
 * Describes a withdrawal transaction with Fragment.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartnerfragment}
 */
export interface TransactionPartnerFragment {
    /**
     * Type of the transaction partner, always “fragment”
     */
    type: "fragment";
    /**
     * State of the transaction if the transaction is outgoing
     */
    withdrawal_state?: RevenueWithdrawalState;
}
/**
 * Describes a withdrawal transaction to the Telegram Ads platform.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartnertelegramads}
 */
export interface TransactionPartnerTelegramAds {
    /**
     * Type of the transaction partner, always “telegram_ads”
     */
    type: "telegram_ads";
}
/**
 * Describes a transaction with payment for {@link https://core.telegram.org/bots/api#paid-broadcasts | paid broadcasting}.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartnertelegramapi}
 */
export interface TransactionPartnerTelegramApi {
    /**
     * Type of the transaction partner, always “telegram_api”
     */
    type: "telegram_api";
    /**
     * The number of successful requests that exceeded regular limits and were therefore billed
     */
    request_count: number;
}
/**
 * Describes a transaction with an unknown source or recipient.
 *
 * @see {@link https://core.telegram.org/bots/api#transactionpartnerother}
 */
export interface TransactionPartnerOther {
    /**
     * Type of the transaction partner, always “other”
     */
    type: "other";
}
/**
 * Describes a Telegram Star transaction. Note that if the buyer initiates a chargeback with the payment provider from whom they acquired Stars (e.g., Apple, Google) following this transaction, the refunded Stars will be deducted from the bot's balance. This is outside of Telegram's control.
 *
 * @see {@link https://core.telegram.org/bots/api#startransaction}
 */
export interface StarTransaction {
    /**
     * Unique identifier of the transaction. Coincides with the identifier of the original transaction for refund transactions. Coincides with _SuccessfulPayment.telegram_payment_charge_id_ for successful incoming payments from users.
     */
    id: string;
    /**
     * Integer amount of Telegram Stars transferred by the transaction
     */
    amount: number;
    /**
     * The number of 1/1000000000 shares of Telegram Stars transferred by the transaction; from 0 to 999999999
     */
    nanostar_amount?: number;
    /**
     * Date the transaction was created in Unix time
     */
    date: number;
    /**
     * Source of an incoming transaction (e.g., a user purchasing goods or services, Fragment refunding a failed withdrawal). Only for incoming transactions.
     */
    source?: TransactionPartner;
    /**
     * Receiver of an outgoing transaction (e.g., a user for a purchase refund, Fragment for a withdrawal). Only for outgoing transactions.
     */
    receiver?: TransactionPartner;
}
/**
 * Contains a list of Telegram Star transactions.
 *
 * @see {@link https://core.telegram.org/bots/api#startransactions}
 */
export interface StarTransactions {
    /**
     * The list of transactions
     */
    transactions: StarTransaction[];
}
// === TELEGRAM PASSPORT ===
/**
 * Describes Telegram Passport data shared with the bot by the user.
 *
 * @see {@link https://core.telegram.org/bots/api#passportdata}
 */
export interface PassportData {
    /**
     * Array with information shared with the bot about documents and other Telegram Passport elements
     */
    data: EncryptedPassportElement[];
    /**
     * Encrypted credentials required to decrypt the data
     */
    credentials: EncryptedCredentials;
}
/**
 * This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.
 *
 * @see {@link https://core.telegram.org/bots/api#passportfile}
 */
export interface PassportFile {
    /**
     * Identifier for this file, which can be used to download or reuse the file
     */
    file_id: string;
    /**
     * Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.
     */
    file_unique_id: string;
    /**
     * File size in bytes
     */
    file_size: number;
    /**
     * Unix time when the file was uploaded
     */
    file_date: number;
}
/**
 * Describes documents or other Telegram Passport elements shared with the bot by the user.
 *
 * @see {@link https://core.telegram.org/bots/api#encryptedpassportelement}
 */
export interface EncryptedPassportElement {
    /**
     * Element type. One of “personal_details”, “passport”, “driver_license”, “identity_card”, “internal_passport”, “address”, “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration”, “temporary_registration”, “phone_number”, “email”.
     */
    type:
        | "personal_details"
        | "passport"
        | "driver_license"
        | "identity_card"
        | "internal_passport"
        | "address"
        | "utility_bill"
        | "bank_statement"
        | "rental_agreement"
        | "passport_registration"
        | "temporary_registration"
        | "phone_number"
        | "email";
    /**
     * Base64-encoded encrypted Telegram Passport element data provided by the user; available only for “personal_details”, “passport”, “driver_license”, “identity_card”, “internal_passport” and “address” types. Can be decrypted and verified using the accompanying {@link EncryptedCredentials}.
     */
    data?: string;
    /**
     * User's verified phone number; available only for “phone_number” type
     */
    phone_number?: string;
    /**
     * User's verified email address; available only for “email” type
     */
    email?: string;
    /**
     * Array of encrypted files with documents provided by the user; available only for “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration” and “temporary_registration” types. Files can be decrypted and verified using the accompanying {@link EncryptedCredentials}.
     */
    files?: PassportFile[];
    /**
     * Encrypted file with the front side of the document, provided by the user; available only for “passport”, “driver_license”, “identity_card” and “internal_passport”. The file can be decrypted and verified using the accompanying {@link EncryptedCredentials}.
     */
    front_side?: PassportFile;
    /**
     * Encrypted file with the reverse side of the document, provided by the user; available only for “driver_license” and “identity_card”. The file can be decrypted and verified using the accompanying {@link EncryptedCredentials}.
     */
    reverse_side?: PassportFile;
    /**
     * Encrypted file with the selfie of the user holding a document, provided by the user; available if requested for “passport”, “driver_license”, “identity_card” and “internal_passport”. The file can be decrypted and verified using the accompanying {@link EncryptedCredentials}.
     */
    selfie?: PassportFile;
    /**
     * Array of encrypted files with translated versions of documents provided by the user; available if requested for “passport”, “driver_license”, “identity_card”, “internal_passport”, “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration” and “temporary_registration” types. Files can be decrypted and verified using the accompanying {@link EncryptedCredentials}.
     */
    translation?: PassportFile[];
    /**
     * Base64-encoded element hash for using in {@link PassportElementErrorUnspecified}
     */
    hash: string;
}
/**
 * Describes data required for decrypting and authenticating {@link EncryptedPassportElement}. See the {@link https://core.telegram.org/passport#receiving-information | Telegram Passport Documentation} for a complete description of the data decryption and authentication processes.
 *
 * @see {@link https://core.telegram.org/bots/api#encryptedcredentials}
 */
export interface EncryptedCredentials {
    /**
     * Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for {@link EncryptedPassportElement} decryption and authentication
     */
    data: string;
    /**
     * Base64-encoded data hash for data authentication
     */
    hash: string;
    /**
     * Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption
     */
    secret: string;
}
export interface ApiMethods {
    /**
     * Informs a user that some of the Telegram Passport elements they provided contain errors. The user will not be able to re-submit their Passport to you until the errors are fixed (the contents of the field for which you returned the error must change). Returns `true` on success.
     *
     * Use this if the data submitted by the user doesn't satisfy the standards your service requires for any reason. For example, if a birthday date seems invalid, a submitted document is blurry, a scan shows evidence of tampering, etc. Supply some details in the error message to make sure the user knows how to correct the issues.
     *
     * @see {@link https://core.telegram.org/bots/api#setpassportdataerrors}
     */
    setPassportDataErrors(args: {
        /**
         * User identifier
         */
        user_id: number;
        /**
         * An Array describing the errors
         */
        errors: PassportElementError[];
    }): true;
}
/**
 * This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:
 *
 * - {@link PassportElementErrorDataField}
 * - {@link PassportElementErrorFrontSide}
 * - {@link PassportElementErrorReverseSide}
 * - {@link PassportElementErrorSelfie}
 * - {@link PassportElementErrorFile}
 * - {@link PassportElementErrorFiles}
 * - {@link PassportElementErrorTranslationFile}
 * - {@link PassportElementErrorTranslationFiles}
 * - {@link PassportElementErrorUnspecified}
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerror}
 */
export type PassportElementError =
    | PassportElementErrorDataField
    | PassportElementErrorFrontSide
    | PassportElementErrorReverseSide
    | PassportElementErrorSelfie
    | PassportElementErrorFile
    | PassportElementErrorFiles
    | PassportElementErrorTranslationFile
    | PassportElementErrorTranslationFiles
    | PassportElementErrorUnspecified;
/**
 * Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrordatafield}
 */
export interface PassportElementErrorDataField {
    /**
     * Error source, must be _data_
     */
    source: "data";
    /**
     * The section of the user's Telegram Passport which has the error, one of “personal_details”, “passport”, “driver_license”, “identity_card”, “internal_passport”, “address”
     */
    type:
        | "personal_details"
        | "passport"
        | "driver_license"
        | "identity_card"
        | "internal_passport"
        | "address";
    /**
     * Name of the data field which has the error
     */
    field_name: string;
    /**
     * Base64-encoded data hash
     */
    data_hash: string;
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrorfrontside}
 */
export interface PassportElementErrorFrontSide {
    /**
     * Error source, must be _front_side_
     */
    source: "front_side";
    /**
     * The section of the user's Telegram Passport which has the issue, one of “passport”, “driver_license”, “identity_card”, “internal_passport”
     */
    type: "passport" | "driver_license" | "identity_card" | "internal_passport";
    /**
     * Base64-encoded hash of the file with the front side of the document
     */
    file_hash: string;
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with the reverse side of a document. The error is considered resolved when the file with the reverse side of the document changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrorreverseside}
 */
export interface PassportElementErrorReverseSide {
    /**
     * Error source, must be _reverse_side_
     */
    source: "reverse_side";
    /**
     * The section of the user's Telegram Passport which has the issue, one of “driver_license”, “identity_card”
     */
    type: "driver_license" | "identity_card";
    /**
     * Base64-encoded hash of the file with the reverse side of the document
     */
    file_hash: string;
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrorselfie}
 */
export interface PassportElementErrorSelfie {
    /**
     * Error source, must be _selfie_
     */
    source: "selfie";
    /**
     * The section of the user's Telegram Passport which has the issue, one of “passport”, “driver_license”, “identity_card”, “internal_passport”
     */
    type: "passport" | "driver_license" | "identity_card" | "internal_passport";
    /**
     * Base64-encoded hash of the file with the selfie
     */
    file_hash: string;
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrorfile}
 */
export interface PassportElementErrorFile {
    /**
     * Error source, must be _file_
     */
    source: "file";
    /**
     * The section of the user's Telegram Passport which has the issue, one of “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration”, “temporary_registration”
     */
    type:
        | "utility_bill"
        | "bank_statement"
        | "rental_agreement"
        | "passport_registration"
        | "temporary_registration";
    /**
     * Base64-encoded file hash
     */
    file_hash: string;
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrorfiles}
 */
export interface PassportElementErrorFiles {
    /**
     * Error source, must be _files_
     */
    source: "files";
    /**
     * The section of the user's Telegram Passport which has the issue, one of “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration”, “temporary_registration”
     */
    type:
        | "utility_bill"
        | "bank_statement"
        | "rental_agreement"
        | "passport_registration"
        | "temporary_registration";
    /**
     * List of base64-encoded file hashes
     */
    file_hashes: string[];
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrortranslationfile}
 */
export interface PassportElementErrorTranslationFile {
    /**
     * Error source, must be _translation_file_
     */
    source: "translation_file";
    /**
     * Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver_license”, “identity_card”, “internal_passport”, “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration”, “temporary_registration”
     */
    type:
        | "passport"
        | "driver_license"
        | "identity_card"
        | "internal_passport"
        | "utility_bill"
        | "bank_statement"
        | "rental_agreement"
        | "passport_registration"
        | "temporary_registration";
    /**
     * Base64-encoded file hash
     */
    file_hash: string;
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation changes.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrortranslationfiles}
 */
export interface PassportElementErrorTranslationFiles {
    /**
     * Error source, must be _translation_files_
     */
    source: "translation_files";
    /**
     * Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver_license”, “identity_card”, “internal_passport”, “utility_bill”, “bank_statement”, “rental_agreement”, “passport_registration”, “temporary_registration”
     */
    type:
        | "passport"
        | "driver_license"
        | "identity_card"
        | "internal_passport"
        | "utility_bill"
        | "bank_statement"
        | "rental_agreement"
        | "passport_registration"
        | "temporary_registration";
    /**
     * List of base64-encoded file hashes
     */
    file_hashes: string[];
    /**
     * Error message
     */
    message: string;
}
/**
 * Represents an issue in an unspecified place. The error is considered resolved when new data is added.
 *
 * @see {@link https://core.telegram.org/bots/api#passportelementerrorunspecified}
 */
export interface PassportElementErrorUnspecified {
    /**
     * Error source, must be _unspecified_
     */
    source: "unspecified";
    /**
     * Type of element of the user's Telegram Passport which has the issue
     */
    type: string;
    /**
     * Base64-encoded element hash
     */
    element_hash: string;
    /**
     * Error message
     */
    message: string;
}
// === GAMES ===
export interface ApiMethods {
    /**
     * Use this method to send a game. On success, the sent {@link Message} is returned.
     *
     * @see {@link https://core.telegram.org/bots/api#sendgame}
     */
    sendGame(args: {
        /**
         * Unique identifier of the business connection on behalf of which the message will be sent
         */
        business_connection_id?: string;
        /**
         * Unique identifier for the target chat or username of the target bot in the format `@username`. Games can't be sent to channel direct messages chats and channel chats.
         */
        chat_id: number | string;
        /**
         * Unique identifier for the target message thread (topic) of a forum; for forum supergroups and private chats of bots with forum topic mode enabled only
         */
        message_thread_id?: number;
        /**
         * Short name of the game, serves as the unique identifier for the game. Set up your games via {@link https://t.me/botfather | \@BotFather}.
         */
        game_short_name: string;
        /**
         * Sends the message {@link https://telegram.org/blog/channels-2-0#silent-messages | silently}. Users will receive a notification with no sound.
         */
        disable_notification?: boolean;
        /**
         * Protects the contents of the sent message from forwarding and saving
         */
        protect_content?: boolean;
        /**
         * Pass `true` to allow up to 1000 messages per second, ignoring {@link https://core.telegram.org/bots/faq#how-can-i-message-all-of-my-bot-39s-subscribers-at-once | broadcasting limits} for a fee of 0.1 Telegram Stars per message. The relevant Stars will be withdrawn from the bot's balance.
         */
        allow_paid_broadcast?: boolean;
        /**
         * Unique identifier of the message effect to be added to the message; for private chats only
         */
        message_effect_id?: string;
        /**
         * Description of the message to reply to
         */
        reply_parameters?: ReplyParameters;
        /**
         * An object for an {@link https://core.telegram.org/bots/features#inline-keyboards | inline keyboard}. If empty, one 'Play game_title' button will be shown. If not empty, the first button must launch the game.
         */
        reply_markup?: InlineKeyboardMarkup;
    }): Message;
}
/**
 * This object represents a game. Use BotFather to create and edit games; their short names will act as unique identifiers.
 *
 * @see {@link https://core.telegram.org/bots/api#game}
 */
export interface Game {
    /**
     * Title of the game
     */
    title: string;
    /**
     * Description of the game
     */
    description: string;
    /**
     * Photo that will be displayed in the game message in chats
     */
    photo: PhotoSize[];
    /**
     * Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls {@link ApiMethods.setGameScore | setGameScore}, or manually edited using {@link ApiMethods.editMessageText | editMessageText}. 0-4096 characters.
     */
    text?: string;
    /**
     * Special entities that appear in _text_, such as usernames, URLs, bot commands, etc.
     */
    text_entities?: MessageEntity[];
    /**
     * Animation that will be displayed in the game message in chats. Upload via {@link https://t.me/botfather | BotFather}.
     */
    animation?: Animation;
}
/**
 * A placeholder, currently holds no information. Use {@link https://t.me/botfather | BotFather} to set up your game.
 *
 * @see {@link https://core.telegram.org/bots/api#callbackgame}
 */
export type CallbackGame = Empty;
export interface ApiMethods {
    /**
     * Use this method to set the score of the specified user in a game message. On success, if the message is not an inline message, the {@link Message} is returned; otherwise, `true` is returned. Returns an error if the new score is not greater than the user's current score in the chat and _force_ is `false`.
     *
     * @see {@link https://core.telegram.org/bots/api#setgamescore}
     */
    setGameScore(args: {
        /**
         * User identifier
         */
        user_id: number;
        /**
         * New score, must be non-negative
         */
        score: number;
        /**
         * Pass `true` if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters.
         */
        force?: boolean;
        /**
         * Pass `true` if the game message should not be automatically edited to include the current scoreboard
         */
        disable_edit_message?: boolean;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat.
         */
        chat_id?: number;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the sent message.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
    }): true | Message;
}
export interface ApiMethods {
    /**
     * Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. Returns an Array of {@link GameHighScore} objects.
     *
     * > This method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and their neighbors are not among them. Please note that this behavior is subject to change.
     *
     * @see {@link https://core.telegram.org/bots/api#getgamehighscores}
     */
    getGameHighScores(args: {
        /**
         * Target user id
         */
        user_id: number;
        /**
         * Required if _inline_message_id_ is not specified. Unique identifier for the target chat.
         */
        chat_id?: number;
        /**
         * Required if _inline_message_id_ is not specified. Identifier of the sent message.
         */
        message_id?: number;
        /**
         * Required if _chat_id_ and _message_id_ are not specified. Identifier of the inline message.
         */
        inline_message_id?: string;
    }): GameHighScore[];
}
/**
 * This object represents one row of the high scores table for a game.
 *
 * @see {@link https://core.telegram.org/bots/api#gamehighscore}
 */
export interface GameHighScore {
    /**
     * Position in high score table for the game
     */
    position: number;
    /**
     * User
     */
    user: User;
    /**
     * Score
     */
    score: number;
}
