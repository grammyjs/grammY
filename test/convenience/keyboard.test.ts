import { InlineKeyboard, Keyboard } from "../../src/convenience/keyboard.ts";
import type { LoginUrl } from "../../src/types.ts";
import {
    assertEquals,
    assertNotStrictEquals,
    assertThrows,
    describe,
    it,
} from "../deps.ts";

describe("Keyboard", () => {
    it("should take initial buttons", () => {
        const keyboard = new Keyboard([[{ text: "button" }]]);
        assertEquals(keyboard.keyboard, [[{ text: "button" }]]);
    });

    it("should create rows and columns", () => {
        const keyboard = new Keyboard([[{ text: "0" }]])
            .add({ text: "1" }, { text: "2" })
            .row()
            .add({ text: "3" }, { text: "4" })
            .add({ text: "5" });
        assertEquals(keyboard.keyboard, [
            [{ text: "0" }, { text: "1" }, { text: "2" }],
            [{ text: "3" }, { text: "4" }, { text: "5" }],
        ]);
    });

    it("should support different buttons", () => {
        const keyboard = new Keyboard()
            .text("button")
            .requestContact("contact")
            .requestLocation("location")
            .requestPoll("poll", "quiz")
            .webApp("web app", "https://grammy.dev")
            .requestUsers("user", 12, { user_is_bot: true })
            .requestChat("chat", 42);
        assertEquals(keyboard.keyboard, [
            [
                { text: "button" },
                { text: "contact", request_contact: true },
                { text: "location", request_location: true },
                { text: "poll", request_poll: { type: "quiz" } },
                { text: "web app", web_app: { url: "https://grammy.dev" } },
                {
                    text: "user",
                    request_users: { request_id: 12, user_is_bot: true },
                },
                {
                    text: "chat",
                    request_chat: { request_id: 42, chat_is_channel: false },
                },
            ],
        ]);
    });

    it("should support reply markup options", () => {
        const keyboard = new Keyboard();
        assertEquals(keyboard.is_persistent, undefined);
        assertEquals(keyboard.selective, undefined);
        assertEquals(keyboard.one_time_keyboard, undefined);
        assertEquals(keyboard.resize_keyboard, undefined);
        assertEquals(keyboard.input_field_placeholder, undefined);
        keyboard
            .persistent()
            .selected(false)
            .oneTime(true)
            .resized(false)
            .placeholder("placeholder");
        assertEquals(keyboard.is_persistent, true);
        assertEquals(keyboard.selective, false);
        assertEquals(keyboard.one_time_keyboard, true);
        assertEquals(keyboard.resize_keyboard, false);
        assertEquals(keyboard.input_field_placeholder, "placeholder");
    });

    it("can be transposed", () => {
        function t(btns: string[][], expected: string[][]) {
            assertEquals(
                Keyboard.from(btns).toTransposed(),
                Keyboard.from(expected),
            );
        }
        t([["a"]], [["a"]]);
        t([["a", "b", "c"]], [["a"], ["b"], ["c"]]);
        t(
            [["a", "b"], ["c", "d"], ["e"]],
            [
                ["a", "c", "e"],
                ["b", "d"],
            ],
        );
        t(
            [["a", "b"], ["c"], ["d", "e", "f"]],
            [["a", "c", "d"], ["b", "e"], ["f"]],
        );
        const keyboard = Keyboard.from([["a", "b", "c"], ["d", "e"], ["f"]]);
        assertEquals(keyboard.toTransposed().toTransposed(), keyboard);
    });

    it("can be wrapped", () => {
        function r(
            cols: number,
            flow: "bottom" | "top",
            btns: string[][],
            expected: string[][],
        ) {
            assertEquals(
                Keyboard.from(btns).toFlowed(cols, {
                    fillLastRow: flow === "bottom",
                }),
                Keyboard.from(expected),
            );
        }
        r(4, "top", [["a"]], [["a"]]);
        r(1, "top", [["a", "b", "c"]], [["a"], ["b"], ["c"]]);
        r(
            3,
            "top",
            [["a", "b"], ["c", "d"], ["e"]],
            [
                ["a", "b", "c"],
                ["d", "e"],
            ],
        );
        r(
            5,
            "top",
            [["a", "b"], ["c"], ["d", "e", "f"]],
            [["a", "b", "c", "d", "e"], ["f"]],
        );
        r(
            3,
            "bottom",
            [[..."abcdefghij"]],
            [["a"], ["b", "c", "d"], ["e", "f", "g"], ["h", "i", "j"]],
        );
        const keyboard = Keyboard.from([["a", "b", "c"], ["d", "e"], ["f"]]);
        assertEquals(keyboard.toFlowed(3).toFlowed(3), keyboard.toFlowed(3));
    });

    it("can be created from data sources", () => {
        const data = [
            ["a", "b"],
            ["c", "d"],
        ].map((row) => row.map((text) => ({ text })));
        assertEquals(Keyboard.from(data).keyboard, data);
    });

    it("can be appended", () => {
        const initial = Keyboard.from([["a", "b"], ["c"]]);
        assertEquals(initial.clone().append(initial).append(initial).keyboard, [
            ...initial.keyboard,
            ...initial.keyboard,
            ...initial.keyboard,
        ]);
    });

    it("can force replies", () => {
        const keyboard = new Keyboard().text("a").text("b").forceReply();
        assertEquals(keyboard.force_reply, true);
        assertEquals(keyboard.clone().force_reply, true);
        assertEquals(keyboard.toFlowed(1).force_reply, true);
        assertEquals(keyboard.forceReply(false).force_reply, false);
    });

    it("can style buttons", () => {
        const keyboard = new Keyboard()
            .text("a")
            .danger()
            .text("b")
            .success()
            .row()
            .text("c")
            .primary()
            .icon("id")
            .text("d")
            .style("danger")
            .style(undefined);
        assertEquals(JSON.parse(JSON.stringify(keyboard.keyboard)), [
            [
                { text: "a", style: "danger" },
                { text: "b", style: "success" },
            ],
            [
                { text: "c", style: "primary", icon_custom_emoji_id: "id" },
                { text: "d" },
            ],
        ]);
    });

    it("cannot style missing buttons", () => {
        assertThrows(() => new Keyboard().danger(), Error, "button");
        assertThrows(
            () => new Keyboard().text("a").row().icon("id"),
            Error,
            "button",
        );
        assertThrows(() => new Keyboard([]).primary(), Error, "button");
    });

    it("does not modify objects passed as button texts", () => {
        const text = { text: "a" };
        const keyboard = new Keyboard().text(text).danger().text(text);
        assertEquals(text, { text: "a" });
        assertEquals(keyboard.keyboard, [
            [{ text: "a", style: "danger" }, { text: "a" }],
        ]);
    });

    it("can style string buttons", () => {
        const keyboard = new Keyboard([["a"]]).danger();
        assertEquals(keyboard.keyboard, [[{ text: "a", style: "danger" }]]);
    });

    it("accepts objects as button texts", () => {
        const text = {
            text: "a",
            style: "danger",
            icon_custom_emoji_id: "id",
        } as const;
        const keyboard = new Keyboard()
            .text(text)
            .requestUsers(text, 1)
            .requestChat(text, 2)
            .requestContact(text)
            .requestLocation(text)
            .requestPoll(text, "quiz")
            .webApp(text, "url");
        assertEquals(keyboard.keyboard, [
            [
                text,
                { ...text, request_users: { request_id: 1 } },
                {
                    ...text,
                    request_chat: { request_id: 2, chat_is_channel: false },
                },
                { ...text, request_contact: true },
                { ...text, request_location: true },
                { ...text, request_poll: { type: "quiz" } },
                { ...text, web_app: { url: "url" } },
            ],
        ]);
    });

    it("can request managed bots", () => {
        const text = { text: "b", style: "primary" } as const;
        const keyboard = new Keyboard()
            .requestManagedBot("a", 1)
            .requestManagedBot(text, 2, { suggested_name: "name" });
        assertEquals(keyboard.keyboard, [
            [
                { text: "a", request_managed_bot: { request_id: 1 } },
                {
                    ...text,
                    request_managed_bot: {
                        request_id: 2,
                        suggested_name: "name",
                    },
                },
            ],
        ]);
    });
});

describe("InlineKeyboard", () => {
    const btn = { text: "text", callback_data: "data" };

    it("should take initial buttons", () => {
        const keyboard = new InlineKeyboard([[btn], [btn, btn]]);
        assertEquals(keyboard.inline_keyboard, [[btn], [btn, btn]]);
    });

    it("should create rows and columns", () => {
        const keyboard = new InlineKeyboard([[btn]])
            .add(btn, btn)
            .row()
            .add(btn, btn)
            .add(btn);
        assertEquals(keyboard.inline_keyboard, [
            [btn, btn, btn],
            [btn, btn, btn],
        ]);
    });

    it("should support different buttons", () => {
        const url: LoginUrl = {
            url: "https://grammy.dev",
            forward_text: "forward",
            bot_username: "bot",
            request_write_access: true,
        };
        const keyboard = new InlineKeyboard()
            .url("url", "https://grammy.dev")
            .text("button", "button")
            .text("button", "data")
            .webApp("web app", "https://grammy.dev")
            .login("login", "https://grammy.dev")
            .login("login", url)
            .switchInline("inline")
            .switchInline("inline", "query")
            .switchInlineCurrent("inline current")
            .switchInlineCurrent("inline current", "query")
            .switchInlineChosen("inline chosen chat")
            .switchInlineChosen("inline chosen chat", { allow_bot_chats: true })
            .game("game")
            .pay("pay");
        assertEquals(keyboard.inline_keyboard, [
            [
                { text: "url", url: "https://grammy.dev" },
                { text: "button", callback_data: "button" },
                { text: "button", callback_data: "data" },
                { text: "web app", web_app: { url: "https://grammy.dev" } },
                { text: "login", login_url: { url: "https://grammy.dev" } },
                { text: "login", login_url: url },
                { text: "inline", switch_inline_query: "" },
                { text: "inline", switch_inline_query: "query" },
                {
                    switch_inline_query_current_chat: "",
                    text: "inline current",
                },
                {
                    switch_inline_query_current_chat: "query",
                    text: "inline current",
                },
                {
                    switch_inline_query_chosen_chat: {},
                    text: "inline chosen chat",
                },
                {
                    switch_inline_query_chosen_chat: { allow_bot_chats: true },
                    text: "inline chosen chat",
                },
                { text: "game", callback_game: {} },
                { text: "pay", pay: true },
            ],
        ]);
    });

    it("can be transposed", () => {
        function t(btns: string[][], target: string[][]) {
            const actual = InlineKeyboard.from(
                btns.map((row) =>
                    row.map((data) => InlineKeyboard.text(data, data)),
                ),
            );
            const expected = InlineKeyboard.from(
                target.map((row) =>
                    row.map((data) => InlineKeyboard.text(data, data)),
                ),
            );
            assertEquals(
                InlineKeyboard.from(actual).toTransposed(),
                InlineKeyboard.from(expected),
            );
        }
        t([["a"]], [["a"]]);
        t([["a", "b", "c"]], [["a"], ["b"], ["c"]]);
        t(
            [["a", "b"], ["c", "d"], ["e"]],
            [
                ["a", "c", "e"],
                ["b", "d"],
            ],
        );
        t(
            [["a", "b"], ["c"], ["d", "e", "f"]],
            [["a", "c", "d"], ["b", "e"], ["f"]],
        );
        const keyboard = new InlineKeyboard()
            .text("a", "a")
            .text("b", "b")
            .text("c", "c")
            .row()
            .text("d", "d")
            .text("e", "e")
            .row()
            .text("f", "f");
        assertEquals(keyboard.toTransposed().toTransposed(), keyboard);
    });

    it("can be wrapped", () => {
        function r(
            cols: number,
            flow: "top" | "bottom",
            btns: string[][],
            target: string[][],
        ) {
            const actual = InlineKeyboard.from(
                btns.map((row) =>
                    row.map((data) => InlineKeyboard.text(data, data)),
                ),
            );
            const expected = InlineKeyboard.from(
                target.map((row) =>
                    row.map((data) => InlineKeyboard.text(data, data)),
                ),
            );
            assertEquals(
                actual.toFlowed(cols, { fillLastRow: flow === "bottom" }),
                expected,
            );
        }
        r(4, "top", [["a"]], [["a"]]);
        r(1, "top", [["a", "b", "c"]], [["a"], ["b"], ["c"]]);
        r(
            3,
            "top",
            [["a", "b"], ["c", "d"], ["e"]],
            [
                ["a", "b", "c"],
                ["d", "e"],
            ],
        );
        r(
            5,
            "top",
            [["a", "b"], ["c"], ["d", "e", "f"]],
            [["a", "b", "c", "d", "e"], ["f"]],
        );
        r(
            3,
            "bottom",
            [[..."abcdefghij"]],
            [["a"], ["b", "c", "d"], ["e", "f", "g"], ["h", "i", "j"]],
        );
        const keyboard = new InlineKeyboard()
            .text("a", "a")
            .text("b", "b")
            .text("c", "c")
            .row()
            .text("d", "d")
            .text("e", "e")
            .row()
            .text("f", "f");
        assertEquals(keyboard.toFlowed(3).toFlowed(3), keyboard.toFlowed(3));
    });

    it("can be created from data sources", () => {
        const labels = [
            ["a", "b"],
            ["c", "d"],
        ];
        const raw = labels.map((row) =>
            row.map((text) => ({ text, callback_data: text })),
        );
        assertEquals(InlineKeyboard.from(raw).inline_keyboard, raw);

        const keyboard = new InlineKeyboard().text("button", "button");
        assertNotStrictEquals(InlineKeyboard.from(keyboard), keyboard);
        assertEquals(InlineKeyboard.from(keyboard), keyboard);
    });

    it("can be appended", () => {
        const initial = new InlineKeyboard()
            .text("a", "a")
            .text("b", "b")
            .text("c", "c");
        assertEquals(
            initial.clone().append(initial).append(initial).inline_keyboard,
            [
                ...initial.inline_keyboard,
                ...initial.inline_keyboard,
                ...initial.inline_keyboard,
            ],
        );
    });

    it("can disable buttons", () => {
        const keyboard = new InlineKeyboard().disabled("button");
        assertEquals(keyboard.inline_keyboard, [
            [{ text: "button", disabled: {} }],
        ]);
    });

    it("can force replies", () => {
        const keyboard = new InlineKeyboard()
            .disabled("a")
            .disabled("b")
            .forceReply();
        assertEquals(JSON.parse(JSON.stringify(keyboard)), {
            force_reply: true,
            inline_keyboard: [
                [
                    { text: "a", disabled: {} },
                    { text: "b", disabled: {} },
                ],
            ],
        });
        assertEquals(keyboard.clone().force_reply, true);
        assertEquals(keyboard.toFlowed(1).force_reply, true);
        assertEquals(keyboard.toTransposed().force_reply, true);
        assertEquals(InlineKeyboard.from(keyboard).force_reply, true);
        assertEquals(keyboard.forceReply(false).force_reply, false);
    });

    it("can style buttons", () => {
        const keyboard = new InlineKeyboard()
            .text("a", "x")
            .danger()
            .text("b", "x")
            .success()
            .row()
            .text("c", "x")
            .primary()
            .icon("id")
            .text("d", "x")
            .style("danger")
            .style(undefined);
        assertEquals(JSON.parse(JSON.stringify(keyboard.inline_keyboard)), [
            [
                { text: "a", callback_data: "x", style: "danger" },
                { text: "b", callback_data: "x", style: "success" },
            ],
            [
                {
                    text: "c",
                    callback_data: "x",
                    style: "primary",
                    icon_custom_emoji_id: "id",
                },
                { text: "d", callback_data: "x" },
            ],
        ]);
    });

    it("cannot style missing buttons", () => {
        assertThrows(() => new InlineKeyboard().danger(), Error, "button");
        assertThrows(
            () => new InlineKeyboard().text("a", "x").row().icon("id"),
            Error,
            "button",
        );
        assertThrows(() => new InlineKeyboard([]).primary(), Error, "button");
    });

    it("accepts objects as button texts", () => {
        const text = {
            text: "a",
            style: "danger",
            icon_custom_emoji_id: "id",
        } as const;
        const keyboard = new InlineKeyboard()
            .url(text, "url")
            .text(text, "data")
            .webApp(text, "url")
            .login(text, "url")
            .disabled(text)
            .switchInline(text, "q")
            .switchInlineCurrent(text, "q")
            .switchInlineChosen(text, { query: "q" })
            .copyText(text, "copy")
            .game(text)
            .pay(text);
        assertEquals(keyboard.inline_keyboard, [
            [
                { ...text, url: "url" },
                { ...text, callback_data: "data" },
                { ...text, web_app: { url: "url" } },
                { ...text, login_url: { url: "url" } },
                { ...text, disabled: {} },
                { ...text, switch_inline_query: "q" },
                { ...text, switch_inline_query_current_chat: "q" },
                { ...text, switch_inline_query_chosen_chat: { query: "q" } },
                { ...text, copy_text: { text: "copy" } },
                { ...text, callback_game: {} },
                { ...text, pay: true },
            ],
        ]);
    });
});
