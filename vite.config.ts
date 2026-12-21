import { fileURLToPath, URL } from "node:url";

import { defineConfig, lazyPlugins } from "vite-plus";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import AutoImport from "unplugin-auto-import/vite";
import { VueUseComponentsResolver } from "unplugin-vue-components/resolvers";
import Components from "unplugin-vue-components/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
    fmt: {
        tabWidth: 4,
        ignorePatterns: ["src/auto-imports.d.ts", "src/components.d.ts"],
    },
    lint: {
        jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
        rules: { "vite-plus/prefer-vite-plus-imports": "error" },
        options: { typeAware: true, typeCheck: true },
    },
    base: "/alttp-what-I-just-got/",
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },

    build: {
        rollupOptions: {
            output: {
                assetFileNames: "assets/[name].[ext]",
                chunkFileNames: "chunks/[name].js",
                entryFileNames: "[name].js",
            },
        },
    },

    plugins: lazyPlugins(() => [
        vue(),
        vueDevTools(),

        // https://github.com/antfu/unplugin-auto-import
        AutoImport({
            imports: ["vue", "@vueuse/head", "@vueuse/core"],
            dts: "src/auto-imports.d.ts",
            dirs: ["src/composables", "src/stores"],
            vueTemplate: true,
        }),

        // https://github.com/antfu/unplugin-vue-components
        Components({
            // allow auto load components under `./src/components/`
            extensions: ["vue"],
            // allow auto import and register components
            include: [/\.vue$/, /\.vue\?vue/],
            dts: "src/components.d.ts",

            resolvers: [VueUseComponentsResolver()],
        }),

        VitePWA({
            registerType: "autoUpdate",
            includeAssets: ["favicon.svg", "safari-pinned-tab.svg"],
            manifest: {
                name: "Deconz-Toolbox",
                short_name: "Deconz-Toolbox",
                theme_color: "#ffffff",
                icons: [
                    {
                        src: "/alttp-what-I-just-got/pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "/alttp-what-I-just-got/pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                    {
                        src: "/alttp-what-I-just-got/pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any maskable",
                    },
                ],
            },
        }),
    ]),
});
