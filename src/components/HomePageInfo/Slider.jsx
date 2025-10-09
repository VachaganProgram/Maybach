import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "../../styles/HomePageCss/Slider.css";
import axios from "../../axios";
import { useState, useEffect } from "react";

export function Slider() {
    const [slides, setSlides] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSlides = async () => {
            try {
                const response = await axios.get("/Home_Slider");
                const slideData = response.data[0]?.images || [];
                if (slideData.length === 0) {
                    console.warn("No images found in Home_slider");
                    setError("No images available");
                } else {
                    setSlides(slideData);
                }
            } catch (error) {
                console.error("Error details:", {
                    message: error.message,
                    code: error.code,
                    response: error.response?.data,
                    status: error.response?.status,
                });
                setError(`Failed to load slider images: ${error.message}`);
            }
        };

        fetchSlides();
    }, []);

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="Slider">
            <Swiper
                spaceBetween={15}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="mySwiper"
            >
                {slides.length > 0 ? (
                    slides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <img
                                src={slide.src.replace("../images/", "/images/")}
                                alt={slide.alt}
                                onError={(e) =>
                                    console.error(`Failed to load image: ${slide.src}`)
                                }
                            />
                        </SwiperSlide>
                    ))
                ) : (
                    <div>Loading images...</div>
                )}
            </Swiper>
        </div>
    );
}