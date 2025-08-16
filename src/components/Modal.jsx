import React from "react";
import { Modal, Button, ConfigProvider } from "antd";
import VideoPlayer from "./VideoPlayer";
import {
	PlayCircleOutlined,
	ShrinkOutlined,
	CaretRightOutlined,
	PauseOutlined,
	ArrowsAltOutlined,
} from "@ant-design/icons";
import { usePlayerState } from "../hooks/usePlayerState";
import styles from "../styles/Modal.module.css";

export default function ModalComponent() {
	const {
		isModalOpen,
		isModalMinimized,
		isPlaying,
		showModal,
		closeModal,
		toggleModalSize,
		togglePlayPause,
	} = usePlayerState();

	return (
		<ConfigProvider
			theme={{
				token: {
					fontWeightStrong: "500",
				},
			}}
		>
			<div className={styles.container}>
				<div className={styles.playButtonContainer}>
					<PlayCircleOutlined className={styles.playIcon} onClick={showModal} />
				</div>
				<Modal
					title="PLAYER"
					open={isModalOpen}
					maskClosable={true}
					onCancel={closeModal}
					width={isModalMinimized ? "400px" : "1000px"}
					height={isModalMinimized ? "300px" : "100%"}
					className={styles.modalCustom}
					styles={{
						header: {
							borderBottom: "1px solid #f0f0f0",
							fontWeight: 500,
							padding: "16px 24px",
							borderRadius: "2px 2px 0 0",
						},
						title: {
							fontWeight: 500,
						},
						body: {
							padding: "24px",
						},
						content: {
							padding: "0",
						},
						footer: {
							borderTop: "1px solid #f0f0f0",
							padding: "10px 16px",
							borderRadius: "0 0 2px 2px",
						},
					}}
					footer={(_, {}) => (
						<>
							<Button
								shape="circle"
								icon={
									isModalMinimized ? <ArrowsAltOutlined /> : <ShrinkOutlined />
								}
								onClick={toggleModalSize}
							/>
							<Button
								shape="circle"
								icon={isPlaying ? <PauseOutlined /> : <CaretRightOutlined />}
								onClick={togglePlayPause}
							/>
						</>
					)}
				>
					<VideoPlayer 
						isPlaying={isPlaying} 
						src="https://cdn.flowplayer.com/d9cd469f-14fc-4b7b-a7f6-ccbfa755dcb8/hls/383f752a-cbd1-4691-a73f-a4e583391b3d/playlist.m3u8"
					/>
				</Modal>
			</div>
		</ConfigProvider>
	);
}
