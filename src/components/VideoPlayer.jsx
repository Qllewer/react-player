import React from "react";
import ReactPlayer from "react-player";

export default function VideoPlayer({ 
	isPlaying, 
	src, 
	width = "100%", 
	height = "100%", 
	controls = false, 
	muted = true, 
	playsinline = true, 
	autoPlay = true 
}) {
	
	return (
		<ReactPlayer
			src={src}
			width={width}
			height={height}
			playing={isPlaying}
			controls={controls}
			muted={muted}
			playsinline={playsinline}
			autoPlay={autoPlay}
		/>
	);
};
