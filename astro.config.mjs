// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
    site: "https://www.bmcreativ.com",
    trailingSlash: "always",

    integrations: [
        sitemap({
            filter: (page) => page !== "https://www.bmcreativ.com/",
            serialize: (item) => ({
                ...item,
                lastmod: new Date(),
            }),
            i18n: {
                defaultLocale: "fr",
                locales: {
                    fr: "fr-DZ",
                    ar: "ar-DZ",
                    en: "en",
                },
            },
        }),
    ],
});
