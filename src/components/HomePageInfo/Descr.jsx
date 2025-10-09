import "../../styles/HomePageCss/Descr.css";
import axios from "../../axios";
import { useState, useEffect } from "react";

export function Descr() {
    const [content, setContent] = useState([]);
    const [error, setError] = useState(null);
    const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

    useEffect(() => {
        const fetchDescr = async () => {
            try {
                const response = await axios.get("/Home_Descr");
                const descrData = response.data.find(
                    (item) => item.lang === currentLanguage
                )?.content || [];
                if (descrData.length === 0) {
                    console.warn(`No content found for lang: ${currentLanguage}`);
                    setError(`No description available for ${currentLanguage}`);
                } else {
                    setContent(descrData);
                }
            } catch (error) {
                console.error("Error details:", {
                    message: error.message,
                    code: error.code,
                    response: error.response?.data,
                    status: error.response?.status,
                });
                setError(`Failed to load description: ${error.message}`);
            }
        };

        fetchDescr();
    }, [currentLanguage]);

    useEffect(() => {
        const handleStorageChange = (event) => {
            if (event.key === 'lang') {
                const newLang = event.newValue || localStorage.getItem('lang') || 'en';
                setCurrentLanguage(newLang);
            }
        };

        window.addEventListener('storage', handleStorageChange);
        const interval = setInterval(() => {
            const newLang = localStorage.getItem('lang') || 'en';
            if (newLang !== currentLanguage) {
                console.log(`Detected localStorage change to: ${newLang}`);
                setCurrentLanguage(newLang);
            }
        }, 500);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(interval);
        };
    }, [currentLanguage]);

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="Descr">
            {content.length > 0 ? (
                content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))
            ) : (
                <div>Loading description...</div>
            )}
        </div>
    );
}