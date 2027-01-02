import { defineConfig } from "vite-plus";

export default defineConfig({
    fmt: {
        printWidth: 80,
        tabWidth: 4,
        proseWrap: "preserve",
        ignorePatterns: [".all-contributorsrc", "test/types.spec.html"],
    },
    lint: {
        options: { typeAware: true, typeCheck: true },
        categories: { correctness: "error" },
        rules: {
            "no-empty": "error",
            "no-fallthrough": "error",
            "no-var": "error",
            "prefer-const": "error",
            "require-await": "error",
            "typescript/no-explicit-any": "error",
            "typescript/no-misused-spread": "off",
            "typescript/no-redundant-type-constituents": "off",
            "typescript/restrict-template-expressions": "off",
            "typescript/unbound-method": "off",
        },
    },
});
