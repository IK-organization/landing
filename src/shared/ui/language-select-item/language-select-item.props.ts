import { Language } from "@/shared/types/language";

export interface LanguagesSelectItemProps extends Language, Omit<React.ComponentProps<"div">, "title"> {
	isSelected: boolean;
}
