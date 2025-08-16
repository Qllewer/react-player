import { useState } from "react";
import { createMachine } from "xstate";
import { useMachine } from "@xstate/react";

const playerMachine = createMachine({
	id: "player",
	initial: "closed",
	states: {
		closed: {
			on: {
				OPEN: "open",
			}
		},
		open: {
			initial: "maximized",
			states: {
				maximized: {
					on: { MINIMIZE: "minimized" }
				},
				minimized: {
					on: { MAXIMIZE: "maximized" }
				}
			},
			on: {
				CLOSE: "closed"
			}
		}
	}
});

export const usePlayerState = () => {
	const [state, send] = useMachine(playerMachine);
	const [isPlaying, setIsPlaying] = useState(true);

	const isModalOpen = state.matches("open");
	const isModalMinimized = state.matches("open.minimized");

	const showModal = () => {
		send({ type: "OPEN" });
	};

	const closeModal = () => {
		send({ type: "CLOSE" });
	};

	const toggleModalSize = () => {
		send({ type: isModalMinimized ? "MAXIMIZE" : "MINIMIZE" });
	};

	const togglePlayPause = () => {
		setIsPlaying(!isPlaying);
	};

	const setPlaying = (playing) => {
		setIsPlaying(playing);
	};

	return {
		isModalOpen,
		isModalMinimized,
		isPlaying,

		showModal,
		closeModal,
		toggleModalSize,
		togglePlayPause,
		setPlaying,
	};
};
