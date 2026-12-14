import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import * as path from "path";
import dts from 'vite-plugin-dts'

// https://vitejs.dev/config/
export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "./src"),
        },
    },

    plugins: [vue(), dts({ bundleTypes: true })],

    build: {
        lib: {
            entry: path.resolve(import.meta.dirname, 'src/index.ts'),
            name: 'ZeroTooltip',
            fileName: 'zero-tooltip',
            cssFileName: 'style',
        },
        rolldownOptions: {
            external: ["vue"],
            output: {
                globals: {
                    vue: "Vue",
                },
            },
        },
    },
})
