export interface ButtonProps extends React.ComponentProps<"button"> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	isLoading?: boolean;
}

export type ButtonVariant = "primary" | "outline" | "secondary";

export type ButtonSize = "sm" | "md" | "lg";
