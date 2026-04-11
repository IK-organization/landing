import { useEffect } from "react";

export const useOnVisible = <Element extends HTMLElement = HTMLDivElement>(
	elementRef: React.RefObject<Element | null>,
	handler: () => void,
	threshold: number = 0.3,
) => {
	useEffect(() => {
		if (!elementRef.current) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];

				if (entry.isIntersecting) {
					handler();
				}
			},
			{
				threshold,
			},
		);

		observer.observe(elementRef.current);

		return () => {
			observer.disconnect();
		};
	}, []);
};
