import {useRef} from 'react';

export function useSequenceRequirement() {
	const requirerTimestamp = useRef(0);
	const requirementTimestamp = useRef(0);

	const satisfy = () => {
		if (requirerTimestamp.current > 0) {
			requirementTimestamp.current = Date.now();
		}
	};

	const require = () => {
		if (requirerTimestamp.current < requirementTimestamp.current) {
			requirerTimestamp.current = 0;
			requirementTimestamp.current = 0;

			return true;
		} else {
			requirerTimestamp.current = Date.now();

			return false;
		}
	};

	return {require, satisfy};
}
