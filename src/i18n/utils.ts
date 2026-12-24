
// Importation des trois fichiers de traduction
import fr from "./fr.json";
import ar from "./ar.json";
import en from "./en.json";

// Langues disponibles sur le site
export type Lang = "fr" | "ar" | "en";

// Association entre chaque langue et ses traductions
const translations = {
    fr,
    ar,
    en
};

// Déterminer la langue à partir de l'URL
export function getLangFromUrl(url: URL): Lang {
    const pathname = url.pathname;

    if (pathname.startsWith("/ar")) {
        return "ar";
    }

    if (pathname.startsWith("/en")) {
        return "en";
    }

    return "fr";
}

// Récupérer les traductions correspondant à une langue
export function useTranslations(lang: Lang) {
    return translations[lang];
}
