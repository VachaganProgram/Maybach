import "../../styles/HomePageCss/Videos.css";
import axios from "../../axios";
import { useState, useEffect } from "react";

export function Videos() {
    const [videos, setVideos] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const response = await axios.get("/Home_Videos");
                const videoData = response.data[0]?.videos || [];
                if (videoData.length === 0) {
                    console.warn("No videos found in Home_Videos");
                    setError("No videos available");
                } else {
                    setVideos(videoData);
                }
            } catch (error) {
                console.error("Error details:", {
                    message: error.message,
                    code: error.code,
                    response: error.response?.data,
                    status: error.response?.status,
                });
                setError(`Failed to load videos: ${error.message}`);
            }
        };

        fetchVideos();
    }, []);

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="Videos">
            {videos.length > 0 ? (
                videos.map((video, index) => (
                    <video
                        key={index}
                        src={video.src}
                        autoPlay
                        muted
                        loop
                    />
                ))
            ) : (
                <div>Loading videos...</div>
            )}
        </div>
    );
}