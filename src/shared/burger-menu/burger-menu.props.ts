export interface BurgerMenuTriggerProps extends React.ComponentProps<"div"> {
	isOpen: boolean;
}

export interface BurgerMenuContentProps extends React.ComponentProps<"div"> {
	isOpen: boolean;
	close(): void;
}
