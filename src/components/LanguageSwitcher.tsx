import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const toggleLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        localStorage.setItem('language', lang);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="inline-flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm font-medium">
                        {i18n.language === "es" ? "ES" : "EN"}
                    </span>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem
                    onClick={() => toggleLanguage("es")}
                    className={i18n.language === "es" ? "bg-primary/10" : ""}
                >
                    Español
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => toggleLanguage("en")}
                    className={i18n.language === "en" ? "bg-primary/10" : ""}
                >
                    English
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default LanguageSwitcher;
