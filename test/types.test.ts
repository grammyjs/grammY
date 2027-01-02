import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { InputFile, ResponseError } from "../src/types.ts";
import {
    assertEquals,
    assertRejects,
    convertToUint8Array,
    describe,
    it,
    stub,
} from "./deps.test.ts";

describe("InputFile", () => {
    it("file name inference", () => {
        assertEquals(
            new InputFile({ path: "/tmp/file.txt" }).name,
            "file.txt",
        );
        assertEquals(
            new InputFile((async function* () {})()).name,
            undefined,
        );
        assertEquals(
            new InputFile({ url: "https://grammy.dev/file.txt" }).name,
            "file.txt",
        );
        assertEquals(
            new InputFile({ url: "https://grammy.dev" }).name,
            "grammy.dev",
        );
        assertEquals(
            new InputFile(new URL("https://grammy.dev/file.txt")).name,
            "file.txt",
        );
        assertEquals(
            new InputFile(new URL("https://grammy.dev")).name,
            "grammy.dev",
        );
    });

    it("throw upon using a consumed InputFile", async () => {
        const file = new InputFile((async function* () {})());
        const raw = () => convertToUint8Array(file);
        await raw();
        await assertRejects(
            raw,
            TypeError,
            "Cannot reuse InputFile data source!",
        );
    });

    it("convert Uint8Array to raw", async () => {
        const bytes = new Uint8Array([65, 66, 67]);
        const file = new InputFile(bytes);
        const data = await convertToUint8Array(file);
        assertEquals(data, bytes);
    });

    it("convert file to raw", async () => {
        const bytes = new Uint8Array([65, 66, 67]);
        const directory = await mkdtemp(join(tmpdir(), "grammy-"));
        try {
            const path = join(directory, "file.txt");
            await writeFile(path, bytes);
            const file = new InputFile({ path });
            assertEquals(file.name, "file.txt");
            const values = await convertToUint8Array(file);
            assertEquals(values, bytes);
        } finally {
            await rm(directory, { recursive: true });
        }
    });

    it("convert blob to raw", async () => {
        const blob = new Blob(["AB", "CD"]);
        const file = new InputFile(blob);
        const values = await convertToUint8Array(file);
        assertEquals(values, new Uint8Array([65, 66, 67, 68])); // ABCD
    });

    it("convert base64 to raw", async () => {
        const bytes = new Uint8Array([65, 66, 67]);
        const file = new InputFile({ base64: "QUJD" });
        const values = await convertToUint8Array(file);
        assertEquals(values, bytes);
    });

    it("convert URL to raw", async () => {
        const bytes = new Uint8Array([65, 66, 67]);
        const url = "data:,ABC";
        const file0 = new InputFile({ url });
        const file1 = new InputFile(new URL(url));
        const values0 = await convertToUint8Array(file0);
        const values1 = await convertToUint8Array(file1);
        assertEquals(values0, bytes);
        assertEquals(values1, bytes);
    });

    it("convert Response to raw", async () => {
        const bytes = new Uint8Array([65, 66, 67]);
        const file0 = new InputFile(new Response(bytes));
        const values0 = await convertToUint8Array(file0);
        assertEquals(values0, bytes);
    });

    it("convert supplier function to raw", async () => {
        const blob = new Blob(["AB", "CD"]);
        const file = new InputFile(() => blob.stream());
        const values = await convertToUint8Array(file);
        assertEquals(values, new Uint8Array([65, 66, 67, 68])); // ABCD
    });

    it("handle invalid URLs", async () => {
        const source = stub(
            globalThis,
            "fetch",
            () => Promise.resolve(new Response(null)),
        );
        const file = new InputFile({ url: "https://grammy.dev" });

        await assertRejects(
            () => convertToUint8Array(file),
            ResponseError,
            "No response body",
        );
        source.restore();
    });
});
