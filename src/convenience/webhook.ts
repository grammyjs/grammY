import { createDebug } from "@grammyjs/debug";
import type { Bot } from "../bot.ts";
import type { WebhookReplyEnvelope } from "../client.ts";
import type { Context } from "../context.ts";
import type { Update } from "../types.ts";
const debugErr = createDebug("grammy:error");

// TODO: add docs examples for each adapter
export interface WebhookAdapterMap {
    callback: WebhookAdapterCallback;
    awsLambda: WebhookAdapterLambda;
    awsLambdaAsync: WebhookAdapterLambdaAsync;
    azure: WebhookAdapterAzure;
    azureV4: WebhookAdapterAzureV4;
    bun: WebhookAdapterBun;
    cloudflare: WebhookAdapterCloudflare;
    cloudflareModule: WebhookAdapterCloudflareModule;
    elysia: WebhookAdapterElysia;
    express: WebhookAdapterExpress;
    fastify: WebhookAdapterFastify;
    hono: WebhookAdapterHono;
    http: WebhookAdapterHttp;
    https: WebhookAdapterHttp;
    koa: WebhookAdapterKoa;
    nextJs: WebhookAdapterNext;
    nhttp: WebhookAdapterNHttp;
    oak: WebhookAdapterOak;
    serveHttp: WebhookAdapterServeHttp;
    stdHttp: WebhookAdapterStdHttp;
    sveltekit: WebhookAdapterSveltekit;
    worktop: WebhookAdapterWorktop;
}
export type WebhookAdapters = {
    readonly [A in keyof WebhookAdapterMap]: WebhookAdapter<A>;
};

/**
 * Contains factories of callback function that you can pass to a web framework
 * (such as express) if you want to run your bot via webhooks. Use it like this:
 * ```ts
 * const app = express() // or whatever you're using
 * const bot = new Bot('<token>')
 *
 * app.use(webhookAdapters.express(bot))
 * ```
 *
 * Confer the grammY
 * [documentation](https://grammy.dev/guide/deployment-types) to read more
 * about how to run your bot with webhooks.
 *
 * @param bot The bot for which to create a callback
 * @param webhookOptions Further options for the webhook setup
 */
export const webhookAdapters: WebhookAdapters = {
    get callback() {
        return createWebhookAdapter("callback");
    },
    get awsLambda() {
        return createWebhookAdapter("awsLambda");
    },
    get awsLambdaAsync() {
        return createWebhookAdapter("awsLambdaAsync");
    },
    get azure() {
        return createWebhookAdapter("azure");
    },
    get azureV4() {
        return createWebhookAdapter("azureV4");
    },
    get bun() {
        return createWebhookAdapter("bun");
    },
    get cloudflare() {
        return createWebhookAdapter("cloudflare");
    },
    get cloudflareModule() {
        return createWebhookAdapter("cloudflareModule");
    },
    get elysia() {
        return createWebhookAdapter("elysia");
    },
    get express() {
        return createWebhookAdapter("express");
    },
    get fastify() {
        return createWebhookAdapter("fastify");
    },
    get hono() {
        return createWebhookAdapter("hono");
    },
    get http() {
        return createWebhookAdapter("http");
    },
    get https() {
        return createWebhookAdapter("http");
    },
    get koa() {
        return createWebhookAdapter("koa");
    },
    get nextJs() {
        return createWebhookAdapter("nextJs");
    },
    get nhttp() {
        return createWebhookAdapter("nhttp");
    },
    get oak() {
        return createWebhookAdapter("oak");
    },
    get serveHttp() {
        return createWebhookAdapter("serveHttp");
    },
    get stdHttp() {
        return createWebhookAdapter("stdHttp");
    },
    get sveltekit() {
        return createWebhookAdapter("sveltekit");
    },
    get worktop() {
        return createWebhookAdapter("worktop");
    },
};

export interface WebhookOptions {
    /** An optional HTTP path to check, such as /bot/webhook/endpoint */
    path?: string;
    /** An optional strategy to handle timeouts (default: 'throw') */
    // oxlint-disable-next-line typescript/no-explicit-any
    onTimeout?: "throw" | "ignore" | ((...args: any[]) => unknown);
    /** An optional number of timeout milliseconds (default: 10_000) */
    timeoutMilliseconds?: number;
    /** An optional string to compare to X-Telegram-Bot-Api-Secret-Token */
    secretToken?: string;
}
export type WebhookAdapter<A extends keyof WebhookAdapterMap> = <
    C extends Context,
>(
    bot: Bot<C>,
    webhookOptions?: WebhookOptions,
) => WebhookCallback<A>;
export type WebhookCallback<A extends keyof WebhookAdapterMap> = (
    ...args: Parameters<WebhookAdapterMap[A]>
) => ReturnType<WebhookAdapterMap[A]>["handlerReturn"] extends undefined
    ? Promise<void>
    : NonNullable<ReturnType<WebhookAdapterMap[A]>["handlerReturn"]>;

let adapterMap: WebhookAdapterMap | undefined;
function createWebhookAdapter<A extends keyof WebhookAdapterMap>(
    adapterName: A,
): WebhookAdapter<A> {
    adapterMap ??= makeAdapters();
    const adapter = adapterMap[adapterName];
    return (bot, options) => webhookCallback(bot, adapter, options);
}
function webhookCallback<C extends Context>(
    bot: Bot<C>,
    // oxlint-disable-next-line typescript/no-explicit-any
    adapter: (...args: any[]) => ReqResHandler<any>,
    options?: WebhookOptions,
) {
    const {
        onTimeout = "throw",
        timeoutMilliseconds = 10_000,
        secretToken,
        path,
    } = options ?? {};

    if (bot.isRunning()) {
        throw new Error(
            "Bot is already running via long polling, the webhook setup won't receive any updates!",
        );
    } else {
        bot.start = () => {
            throw new Error(
                "You already started the bot via webhooks, calling `bot.start()` starts the bot with long polling and this will prevent your webhook setup from receiving any updates!",
            );
        };
    }

    let initialized = false;

    // oxlint-disable-next-line typescript/no-explicit-any
    return async (...args: any[]) => {
        const handler = adapter(...args);
        if (!initialized) {
            // Will dedupe concurrently incoming calls from several updates
            await bot.init();
            initialized = true;
        }
        if (handler.method !== "POST") {
            await handler.badRequest();
            return handler.handlerReturn;
        }
        if (!compareHttpPath(handler.path, path)) {
            await handler.notFound();
            return handler.handlerReturn;
        }
        if (!compareSecretToken(handler.header, secretToken)) {
            await handler.unauthorized();
            return handler.handlerReturn;
        }
        const updateData = await handler.update();
        if (updateData?.update_id === undefined || updateData.update_id <= 0) {
            await handler.badRequest();
            return handler.handlerReturn;
        }
        let usedWebhookReply = false;
        const webhookReplyEnvelope: WebhookReplyEnvelope = {
            async send(json) {
                usedWebhookReply = true;
                await handler.respond(json);
            },
        };
        await timeoutIfNecessary(
            bot.handleUpdate(updateData, webhookReplyEnvelope),
            typeof onTimeout === "function"
                ? () => onTimeout(...args)
                : onTimeout,
            timeoutMilliseconds,
        );
        if (!usedWebhookReply) handler.end?.();
        return handler.handlerReturn;
    };
}

/**
 * Abstraction over a request-response cycle, providing access to the update, as
 * well as a mechanism for responding to the request and to end it.
 */
export interface ReqResHandler<T = void> {
    /**
     * The update object sent from Telegram, usually resolves the request's JSON
     * body
     */
    update(): Update | Promise<Update>;
    /**
     * X-Telegram-Bot-Api-Secret-Token header of the request, or undefined if
     * not present
     */
    header?: string;
    /**
     * HTTP method, Telegram only uses POST
     */
    method: string;
    /**
     * HTTP path
     */
    path: string;
    /**
     * Ends the request immediately without body, called after every request
     * unless a webhook reply was performed
     */
    end?(): void;
    /**
     * Sends the specified JSON as a payload in the body, used for webhook
     * replies
     */
    respond(json: string): unknown | Promise<unknown>;
    /**
     * Responds that the request is unauthorized due to mismatching
     * X-Telegram-Bot-Api-Secret-Token headers
     */
    unauthorized(): unknown | Promise<unknown>;
    /**
     * Responds that the request is bad due to the body payload not being
     * parsable or valid Update object
     */
    badRequest(): unknown | Promise<unknown>;
    /**
     * Responds that the requested endpoint was not found because either the
     * HTTP method or path were incorrect
     */
    notFound(): unknown | Promise<unknown>;
    /**
     * Some frameworks (e.g. Deno's std/http `listenAndServe`) assume that
     * handler returns something
     */
    handlerReturn?: Promise<T>;
}

export type WebhookAdapterCallback = (
    update: Update,
    callback: (json: string) => unknown,
    request?: { header?: string; method?: string; path?: string },
    errorResponse?: {
        unauthorized?(): unknown;
        badRequest?(): unknown;
        notFound?(): unknown;
    },
) => ReqResHandler;

export type WebhookAdapterLambda = (
    event: {
        body?: string;
        headers: Record<string, string | undefined>;
        httpMethod: string;
        path: string;
    },
    _context: unknown,
    callback: (
        arg0: unknown,
        arg1: Record<string, unknown>,
    ) => Promise<unknown>,
) => ReqResHandler;

export type WebhookAdapterLambdaAsync = (
    event: {
        body?: string;
        headers: Record<string, string | undefined>;
        requestContext: { http: { method: string; path: string } };
    },
    _context: unknown,
) => ReqResHandler;

export type WebhookAdapterAzure = (
    context: {
        res?: {
            // oxlint-disable-next-line typescript/no-explicit-any
            [key: string]: any;
        };
    },
    request: {
        body?: unknown;
        headers?: Record<string, string | undefined>;
        method: string;
        url: string;
    },
) => ReqResHandler;

export type WebhookAdapterAzureV4 = (request: {
    headers: { get(name: string): string | null };
    json(): Promise<unknown>;
    method: string;
    url: string;
}) => ReqResHandler<{
    status: number;
    headers?: Record<string, string>;
    body?: string;
}>;

export type WebhookAdapterBun = (request: {
    headers: Headers;
    json: () => Promise<unknown>;
    method: string;
    url: string;
}) => ReqResHandler<Response>;

export type WebhookAdapterCloudflare = (event: {
    request: Pick<Request, "headers" | "json" | "method" | "url">;
    respondWith: (response: Promise<Response>) => void;
}) => ReqResHandler;

export type WebhookAdapterCloudflareModule = (
    request: Pick<Request, "headers" | "json" | "method" | "url">,
) => ReqResHandler<Response>;

export type WebhookAdapterElysia = (ctx: {
    body: unknown;
    headers: Record<string, string | undefined>;
    set: { headers: Record<string, string | number>; status?: string | number };
    request: Request;
}) => ReqResHandler<string>;

export type WebhookAdapterExpress = (
    req: {
        body: Update;
        header: (header: string) => string | undefined;
        method: string;
        path: string;
    },
    res: {
        end: (cb?: () => void) => typeof res;
        set: (field: string, value?: string | string[]) => typeof res;
        send: (json: string) => typeof res;
        status: (code: number) => typeof res;
    },
) => ReqResHandler;

export type WebhookAdapterFastify = (
    request: {
        body: unknown;
        // oxlint-disable-next-line typescript/no-explicit-any
        headers: any;
        method: string;
        url: string;
    },
    reply: {
        status: (code: number) => typeof reply;
        headers: (headers: Record<string, string>) => typeof reply;
        code: (code: number) => typeof reply;
        send: { (): typeof reply; (json: string): typeof reply };
    },
) => ReqResHandler;

export type WebhookAdapterHono = (c: {
    req: {
        json: <T>() => Promise<T>;
        header: (header: string) => string | undefined;
        method: string;
        path: string;
    };
    body(data: string): Response;
    body(data: null, status: 204): Response;
    header: (name: string, value: string) => void;
    // oxlint-disable-next-line typescript/no-explicit-any
    status: (status: any) => void;
}) => ReqResHandler<Response>;

export type WebhookAdapterHttp = (
    req: {
        headers: Record<string, string | string[] | undefined>;
        method?: string;
        url?: string;
        [Symbol.asyncIterator]: () => AsyncIterator<Uint8Array>;
    },
    res: {
        writeHead: {
            (status: number): typeof res;
            (status: number, headers: Record<string, string>): typeof res;
        };
        end: (json?: string) => void;
    },
) => ReqResHandler;

export type WebhookAdapterKoa = (ctx: {
    get: (header: string) => string | undefined;
    set: (key: string, value: string) => void;
    status: number;
    body: string;
    request: { body?: unknown };
    response: { body: unknown; status: number };
    method: string;
    path: string;
}) => ReqResHandler;

export type WebhookAdapterNext = (
    req: {
        body: Update;
        headers: Record<string, string | string[] | undefined>;
        method?: string;
        url?: string;
    },
    res: {
        end: (cb?: () => void) => typeof res;
        setHeader: (name: string, value: string) => unknown;
        status: (code: number) => typeof res;
        // oxlint-disable-next-line typescript/no-explicit-any
        send: (json: string) => any;
    },
) => ReqResHandler;

export type WebhookAdapterNHttp = (rev: {
    body: unknown;
    headers: { get: (header: string) => string | null };
    response: {
        sendStatus: (status: number) => void;
        setHeader: (name: string, value: string) => unknown;
        status: (status: number) => { send: (json: string) => void };
    };
    method: string;
    path: string;
}) => ReqResHandler;

export type WebhookAdapterOak = (ctx: {
    request: {
        body: { json: () => Promise<Update> };
        headers: { get: (header: string) => string | null };
        method: string;
        url: URL;
    };
    response: { status: number; type: string | undefined; body: unknown };
}) => ReqResHandler;

export type WebhookAdapterServeHttp = (requestEvent: {
    request: Request;
    respondWith: (response: Response) => void;
}) => ReqResHandler;

export type WebhookAdapterStdHttp = (req: Request) => ReqResHandler<Response>;

export type WebhookAdapterSveltekit = ({
    request,
}: {
    request: Request;
}) => ReqResHandler<unknown>;

export type WebhookAdapterWorktop = (
    req: {
        json: () => Promise<Update>;
        headers: { get: (header: string) => string | null };
        method: string;
        path: string;
    },
    res: {
        end: (data: null) => void;
        send: (
            status: number,
            json: string,
            headers?: Record<string, string>,
        ) => void;
    },
) => ReqResHandler;

function makeAdapters(): WebhookAdapterMap {
    const SECRET_HEADER = "X-Telegram-Bot-Api-Secret-Token";
    const SECRET_HEADER_LOWERCASE = SECRET_HEADER.toLowerCase();
    const NOT_FOUND_ERROR = "not found";
    const WRONG_TOKEN_ERROR = "secret token is wrong";
    const BAD_REQUEST_ERROR = "unable to parse request body";

    const ok = () => new Response(null, { status: 200 });
    const okJson = (json: string) =>
        new Response(json, {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    const unauthorized = () => new Response(WRONG_TOKEN_ERROR, { status: 401 });
    const badRequest = () => new Response(BAD_REQUEST_ERROR, { status: 400 });
    const notFound = () => new Response(NOT_FOUND_ERROR, { status: 404 });
    const empty = () => ({}) as Update;

    const callback = (
        update: Update,
        callback: (json: string) => unknown,
        request?: { header?: string; method?: string; path?: string },
        errorResponse?: {
            unauthorized?(): unknown;
            badRequest?(): unknown;
            notFound?(): unknown;
        },
        // oxlint-disable-next-line typescript/no-explicit-any
    ): ReqResHandler<any> => {
        const { header, method = "POST", path = "/" } = request ?? {};
        const {
            unauthorized = () => callback(WRONG_TOKEN_ERROR),
            badRequest = () => callback(BAD_REQUEST_ERROR),
            notFound = () => callback(NOT_FOUND_ERROR),
        } = errorResponse ?? {};
        return {
            update: () => update,
            respond: callback,
            header,
            method,
            path,
            unauthorized,
            badRequest,
            notFound,
        };
    };

    /** AWS lambda serverless functions */
    const awsLambda: WebhookAdapterLambda = (event, _context, callback) => ({
        // TODO: add safe parse workaround
        update: () => JSON.parse(event.body ?? "{}"),
        header:
            event.headers[SECRET_HEADER] ??
            event.headers[SECRET_HEADER_LOWERCASE],
        method: event.httpMethod,
        path: event.path,
        end: () => callback(null, { statusCode: 200 }),
        respond: (json) =>
            callback(null, {
                statusCode: 200,
                headers: { "Content-Type": "application/json" },
                body: json,
            }),
        unauthorized: () => callback(null, { statusCode: 401 }),
        badRequest: () => callback(null, { statusCode: 400 }),
        notFound: () => callback(null, { statusCode: 404 }),
    });

    /** AWS lambda async/await serverless functions */
    const awsLambdaAsync: WebhookAdapterLambdaAsync = (event, _context) => {
        // oxlint-disable-next-line typescript/no-explicit-any
        const ret = Promise.withResolvers<any>();

        return {
            // TODO: add safe parse workaround
            update: () => JSON.parse(event.body ?? "{}"),
            header:
                event.headers[SECRET_HEADER] ??
                event.headers[SECRET_HEADER_LOWERCASE],
            method: event.requestContext.http.method,
            path: event.requestContext.http.path,
            end: () => ret.resolve({ statusCode: 200 }),
            respond: (json) =>
                ret.resolve({
                    statusCode: 200,
                    headers: { "Content-Type": "application/json" },
                    body: json,
                }),
            unauthorized: () => ret.resolve({ statusCode: 401 }),
            badRequest: () => ret.resolve({ statusCode: 400 }),
            notFound: () => ret.resolve({ statusCode: 404 }),
            handlerReturn: ret.promise,
        };
    };

    /** Azure Functions v3 and v4 */
    const azure: WebhookAdapterAzure = (context, request) => ({
        update: () => request.body as Update,
        header: request.headers?.[SECRET_HEADER_LOWERCASE],
        method: request.method,
        path: new URL(request.url).pathname,
        end: () => (context.res = { status: 200, body: "" }),
        respond: (json) =>
            (context.res = {
                status: 200,
                headers: { "Content-Type": "application/json" },
                body: json,
            }),
        unauthorized: () =>
            (context.res = { status: 401, body: WRONG_TOKEN_ERROR }),
        badRequest: () =>
            (context.res = { status: 400, body: BAD_REQUEST_ERROR }),
        notFound: () => (context.res = { status: 404, body: NOT_FOUND_ERROR }),
    });
    const azureV4: WebhookAdapterAzureV4 = (request) => {
        type Res = NonNullable<
            Awaited<ReturnType<WebhookAdapterAzureV4>["handlerReturn"]>
        >;
        const ret = Promise.withResolvers<Res>();
        return {
            update: () => request.json().catch(empty) as Promise<Update>,
            header: request.headers.get(SECRET_HEADER) || undefined,
            method: request.method,
            path: new URL(request.url).pathname,
            end: () => ret.resolve({ status: 204 }),
            respond: (json) =>
                ret.resolve({
                    status: 200,
                    headers: { "Content-Type": "application/json" },
                    body: json,
                }),
            unauthorized: () =>
                ret.resolve({ status: 401, body: WRONG_TOKEN_ERROR }),
            badRequest: () =>
                ret.resolve({ status: 400, body: BAD_REQUEST_ERROR }),
            notFound: () => ret.resolve({ status: 404, body: NOT_FOUND_ERROR }),
            handlerReturn: ret.promise,
        };
    };

    /** Bun.serve */
    const bun: WebhookAdapterBun = (request) => {
        const ret = Promise.withResolvers<Response>();
        return {
            update: () => request.json().catch(empty) as Promise<Update>,
            header: request.headers.get(SECRET_HEADER) || undefined,
            method: request.method,
            path: new URL(request.url).pathname,
            end: () => ret.resolve(ok()),
            respond: (json) => ret.resolve(okJson(json)),
            unauthorized: () => ret.resolve(unauthorized()),
            badRequest: () => ret.resolve(badRequest()),
            notFound: () => ret.resolve(notFound()),
            handlerReturn: ret.promise,
        };
    };

    /** Native CloudFlare workers (service worker) */
    const cloudflare: WebhookAdapterCloudflare = (event) => {
        const ret = Promise.withResolvers<Response>();
        event.respondWith(ret.promise);
        return {
            update: () => event.request.json().catch(empty) as Promise<Update>,
            header: event.request.headers.get(SECRET_HEADER) || undefined,
            method: event.request.method,
            path: new URL(event.request.url).pathname,
            end: () => ret.resolve(ok()),
            respond: (json) => ret.resolve(okJson(json)),
            unauthorized: () => ret.resolve(unauthorized()),
            badRequest: () => ret.resolve(badRequest()),
            notFound: () => ret.resolve(notFound()),
        };
    };

    /** Native CloudFlare workers (module worker) */
    const cloudflareModule: WebhookAdapterCloudflareModule = (request) => {
        const ret = Promise.withResolvers<Response>();
        return {
            update: () => request.json().catch(empty) as Promise<Update>,
            header: request.headers.get(SECRET_HEADER) || undefined,
            method: request.method,
            path: new URL(request.url).pathname,
            end: () => ret.resolve(ok()),
            respond: (json) => ret.resolve(okJson(json)),
            unauthorized: () => ret.resolve(unauthorized()),
            badRequest: () => ret.resolve(badRequest()),
            notFound: () => ret.resolve(notFound()),
            handlerReturn: ret.promise,
        };
    };

    /** express web framework */
    const express: WebhookAdapterExpress = (req, res) => ({
        update: () => req.body as Update,
        header: req.header(SECRET_HEADER),
        method: req.method,
        path: req.path,
        end: () => res.end(),
        respond: (json) => {
            res.set("Content-Type", "application/json");
            res.send(json);
        },
        unauthorized: () => {
            res.status(401).send(WRONG_TOKEN_ERROR);
        },
        badRequest: () => {
            res.status(400).send(BAD_REQUEST_ERROR);
        },
        notFound: () => {
            res.status(404).send(NOT_FOUND_ERROR);
        },
    });

    /** fastify web framework */
    const fastify: WebhookAdapterFastify = (request, reply) => ({
        update: () => request.body as Update,
        header: request.headers[SECRET_HEADER_LOWERCASE],
        method: request.method,
        path: request.url.split("?")[0],
        end: () => reply.send(""),
        respond: (json) =>
            reply.headers({ "Content-Type": "application/json" }).send(json),
        unauthorized: () => reply.code(401).send(WRONG_TOKEN_ERROR),
        badRequest: () => reply.code(400).send(BAD_REQUEST_ERROR),
        notFound: () => reply.code(404).send(NOT_FOUND_ERROR),
    });

    /** hono web framework */
    const hono: WebhookAdapterHono = (c) => {
        const ret = Promise.withResolvers<Response>();
        return {
            update: () => c.req.json<Update>().catch(empty),
            header: c.req.header(SECRET_HEADER),
            method: c.req.method,
            path: c.req.path,
            end: () => ret.resolve(c.body("")),
            respond: (json) => {
                c.header("Content-Type", "application/json");
                ret.resolve(c.body(json));
            },
            unauthorized: () => {
                c.status(401);
                ret.resolve(c.body(WRONG_TOKEN_ERROR));
            },
            badRequest: () => {
                c.status(400);
                ret.resolve(c.body(BAD_REQUEST_ERROR));
            },
            notFound: () => {
                c.status(404);
                ret.resolve(c.body(NOT_FOUND_ERROR));
            },
            handlerReturn: ret.promise,
        };
    };

    /** Node.js native 'http' and 'https' modules */
    const http: WebhookAdapterHttp = (req, res) => {
        const secretHeaderFromRequest = req.headers[SECRET_HEADER_LOWERCASE];
        const { json } = process.getBuiltinModule("node:stream/consumers");
        return {
            update: () => json(req).catch(empty) as Promise<Update>,
            header: Array.isArray(secretHeaderFromRequest)
                ? secretHeaderFromRequest[0]
                : secretHeaderFromRequest,
            method: req.method ?? "POST",
            path: req.url?.split("?")[0] ?? "/",
            end: () => res.end(),
            respond: (json) =>
                res
                    .writeHead(200, { "Content-Type": "application/json" })
                    .end(json),
            unauthorized: () => res.writeHead(401).end(WRONG_TOKEN_ERROR),
            badRequest: () => res.writeHead(400).end(BAD_REQUEST_ERROR),
            notFound: () => res.writeHead(404).end(NOT_FOUND_ERROR),
        };
    };

    /** koa web framework */
    const koa: WebhookAdapterKoa = (ctx) => ({
        update: () => ctx.request.body as Update,
        header: ctx.get(SECRET_HEADER) || undefined,
        method: ctx.method,
        path: ctx.path,
        end: () => {
            ctx.body = "";
        },
        respond: (json) => {
            ctx.set("Content-Type", "application/json");
            ctx.response.body = json;
        },
        unauthorized: () => {
            ctx.status = 401;
        },
        badRequest: () => {
            ctx.status = 400;
        },
        notFound: () => {
            ctx.status = 404;
        },
    });

    /** Next.js Serverless Functions */
    const nextJs: WebhookAdapterNext = (request, response) => ({
        update: () => request.body as Update,
        header: request.headers[SECRET_HEADER_LOWERCASE] as string,
        method: request.method ?? "POST",
        path: request.url?.split("?")[0] ?? "/",
        end: () => response.end(),
        respond: (json) => {
            response.setHeader("Content-Type", "application/json");
            response.status(200).send(json);
        },
        unauthorized: () => response.status(401).send(WRONG_TOKEN_ERROR),
        badRequest: () => response.status(400).send(BAD_REQUEST_ERROR),
        notFound: () => response.status(404).send(NOT_FOUND_ERROR),
    });

    /** nhttp web framework */
    const nhttp: WebhookAdapterNHttp = (rev) => ({
        update: () => rev.body as Update,
        header: rev.headers.get(SECRET_HEADER) || undefined,
        method: rev.method,
        path: rev.path,
        end: () => rev.response.sendStatus(200),
        respond: (json) => {
            rev.response.setHeader("Content-Type", "application/json");
            rev.response.status(200).send(json);
        },
        unauthorized: () => rev.response.status(401).send(WRONG_TOKEN_ERROR),
        badRequest: () => rev.response.status(400).send(BAD_REQUEST_ERROR),
        notFound: () => rev.response.status(404).send(NOT_FOUND_ERROR),
    });

    /** oak web framework */
    const oak: WebhookAdapterOak = (ctx) => ({
        update: () => ctx.request.body.json().catch(empty) as Promise<Update>,
        header: ctx.request.headers.get(SECRET_HEADER) || undefined,
        method: ctx.request.method,
        path: ctx.request.url.pathname,
        end: () => {
            ctx.response.status = 200;
        },
        respond: (json) => {
            ctx.response.type = "json";
            ctx.response.body = json;
        },
        unauthorized: () => {
            ctx.response.status = 401;
        },
        badRequest: () => {
            ctx.response.status = 400;
        },
        notFound: () => {
            ctx.response.status = 404;
        },
    });

    /** Deno.serve */
    const serveHttp: WebhookAdapterServeHttp = (requestEvent) => ({
        update: () =>
            requestEvent.request.json().catch(empty) as Promise<Update>,
        header: requestEvent.request.headers.get(SECRET_HEADER) || undefined,
        method: requestEvent.request.method,
        path: new URL(requestEvent.request.url).pathname,
        end: () => requestEvent.respondWith(ok()),
        respond: (json) => requestEvent.respondWith(okJson(json)),
        unauthorized: () => requestEvent.respondWith(unauthorized()),
        badRequest: () => requestEvent.respondWith(badRequest()),
        notFound: () => requestEvent.respondWith(notFound()),
    });

    /** std/http web server */
    const stdHttp: WebhookAdapterStdHttp = (req) => {
        const ret = Promise.withResolvers<Response>();
        return {
            update: () => req.json().catch(empty) as Promise<Update>,
            header: req.headers.get(SECRET_HEADER) || undefined,
            method: req.method,
            path: new URL(req.url).pathname,
            end: () => ret.resolve(ok()),
            respond: (json) => ret.resolve(okJson(json)),
            unauthorized: () => ret.resolve(unauthorized()),
            badRequest: () => ret.resolve(badRequest()),
            notFound: () => ret.resolve(notFound()),
            handlerReturn: ret.promise,
        };
    };

    /** Sveltekit Serverless Functions */
    const sveltekit: WebhookAdapterSveltekit = ({ request }) => {
        const ret = Promise.withResolvers<Response>();
        return {
            update: () => request.json().catch(empty) as Promise<Update>,
            header: request.headers.get(SECRET_HEADER) || undefined,
            method: request.method,
            path: new URL(request.url).pathname,
            end: () => ret.resolve(ok()),
            respond: (json) => ret.resolve(okJson(json)),
            unauthorized: () => ret.resolve(unauthorized()),
            badRequest: () => ret.resolve(badRequest()),
            notFound: () => ret.resolve(notFound()),
            handlerReturn: ret.promise,
        };
    };

    /** worktop Cloudflare workers framework */
    const worktop: WebhookAdapterWorktop = (req, res) => ({
        update: () => req.json().catch(empty) as Promise<Update>,
        header: req.headers.get(SECRET_HEADER) ?? undefined,
        method: req.method,
        path: req.path,
        end: () => res.end(null),
        respond: (json) =>
            res.send(200, json, { "Content-Type": "application/json" }),
        unauthorized: () => res.send(401, WRONG_TOKEN_ERROR),
        badRequest: () => res.send(400, BAD_REQUEST_ERROR),
        notFound: () => res.send(404, NOT_FOUND_ERROR),
    });

    const elysia: WebhookAdapterElysia = (ctx) => {
        const ret = Promise.withResolvers<string>();
        return {
            update: () => ctx.body as Update,
            header: ctx.headers[SECRET_HEADER_LOWERCASE],
            method: ctx.request.method,
            path: new URL(ctx.request.url).pathname,
            end: () => ret.resolve(""),
            respond: (json) => {
                // @note since json is passed as string here, we gotta define proper content-type
                ctx.set.headers["content-type"] = "application/json";
                ret.resolve(json);
            },
            unauthorized: () => {
                ctx.set.status = 401;
                ret.resolve(WRONG_TOKEN_ERROR);
            },
            badRequest: () => {
                ctx.set.status = 400;
                ret.resolve(BAD_REQUEST_ERROR);
            },
            notFound: () => {
                ctx.set.status = 404;
                ret.resolve(NOT_FOUND_ERROR);
            },
            handlerReturn: ret.promise,
        };
    };

    // Please open a pull request if you want to add another adapter
    return {
        callback,

        awsLambda,
        awsLambdaAsync,
        azure,
        azureV4,
        bun,
        cloudflare,
        cloudflareModule,
        elysia,
        express,
        fastify,
        hono,
        http,
        https: http,
        koa,
        nextJs,
        nhttp,
        oak,
        serveHttp,
        stdHttp,
        sveltekit,
        worktop,
    };
}

/** Compares an incoming HTTP path to an expected value */
function compareHttpPath(path: string, expected: string | undefined) {
    return expected === undefined || compareSecretToken(path, expected);
}
/**
 * Performs a constant-time comparison of two strings to prevent timing attacks.
 * This function always compares all bytes regardless of early differences,
 * ensuring the comparison time does not leak information about the secret.
 *
 * @param header The header value from the request (X-Telegram-Bot-Api-Secret-Token)
 * @param token The expected secret token configured for the webhook
 * @returns true if strings are equal, false otherwise
 */
function compareSecretToken(
    header: string | undefined,
    token: string | undefined,
): boolean {
    // If no token is configured, accept all requests
    if (token === undefined) {
        return true;
    }
    // If token is configured but no header provided, reject
    if (header === undefined) {
        return false;
    }

    // Convert strings to Uint8Array for byte-by-byte comparison
    const encoder = new TextEncoder();
    const headerBytes = encoder.encode(header);
    const tokenBytes = encoder.encode(token);

    // If lengths differ, reject
    if (headerBytes.length !== tokenBytes.length) {
        return false;
    }

    let hasDifference = 0;
    // Constant-time byte comparison to prevent timing attacks that could
    // reveal where bytes first differ.
    for (let i = 0; i < tokenBytes.length; i++) {
        const headerByte = headerBytes[i];
        const tokenByte = tokenBytes[i];

        // If bytes differ, mark that we found a difference
        // Using bitwise OR to maintain constant-time (no short-circuit evaluation)
        hasDifference |= headerByte ^ tokenByte;
    }

    // Return true only if no differences were found
    return hasDifference === 0;
}

function timeoutIfNecessary(
    task: Promise<void>,
    onTimeout: "throw" | "ignore" | (() => unknown),
    timeout: number,
): Promise<void> {
    if (timeout === Infinity) return task;
    return new Promise((resolve, reject) => {
        const handle = setTimeout(() => {
            debugErr(`Request timed out after ${timeout} ms`);
            if (onTimeout === "throw") {
                reject(new Error(`Request timed out after ${timeout} ms`));
            } else {
                if (typeof onTimeout === "function") onTimeout();
                resolve();
            }
            const now = Date.now();
            // Nobody is waiting for the result anymore, so if `bot.catch` is not
            // set or throws an error itself, this deliberately leads to an
            // unhandled rejection instead of hiding the error.
            void task.finally(() => {
                const diff = Date.now() - now;
                debugErr(`Request completed ${diff} ms after timeout!`);
            });
        }, timeout);
        task.then(resolve)
            .catch(reject)
            .finally(() => clearTimeout(handle));
    });
}
