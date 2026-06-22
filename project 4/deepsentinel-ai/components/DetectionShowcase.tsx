"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const items = [
    {
        title: "Social Media Profile",
        score: "89%",
        label: "Deepfake",
        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
    },
    {
        title: "Breaking News Report",
        score: "45%",
        label: "Deepfake",
        image:
            "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800",
    },
    {
        title: "Financial Document",
        score: "31%",
        label: "Deepfake",
        image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    },
    {
        title: "Video Conference",
        score: "67%",
        label: "Deepfake",
        image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    },
];

export default function DetectionShowcase() {
    return (
        <section className="py-32">
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-center text-5xl font-bold mb-4">
                    Different Deepfake Detection Cases
                </h2>

                <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
                    Analyze images, videos, documents, and social media content using
                    DeepSentinel AI's multi-modal detection engine.
                </p>

                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000 }}
                    loop
                    spaceBetween={30}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    {items.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-72 w-full object-cover"
                                />

                                <div className="p-6 text-center">

                                    <h3 className="text-xl font-semibold">
                                        {item.title}
                                    </h3>

                                    <div className="mt-4 text-red-400 text-3xl font-bold">
                                        {item.score}
                                    </div>

                                    <p className="text-gray-400">
                                        {item.label}
                                    </p>

                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </section>
    );
}