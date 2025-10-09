import { Link } from "react-router-dom";
import { Chart } from "react-google-charts";
import "../../styles/HomePageCss/Diagrams.css";
import axios from "../../axios";
import { useState, useEffect } from "react";

export function Diagrams() {
    const [charts, setCharts] = useState([]);
    const [linkText, setLinkText] = useState("");
    const [error, setError] = useState(null);
    const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

    useEffect(() => {
        const fetchDiagrams = async () => {
            try {
                const response = await axios.get("/Home_Diagrams");
                const diagramData = response.data.find(
                    (item) => item.lang === currentLanguage
                );
                if (!diagramData) {
                    console.warn(`No diagrams found for lang: ${currentLanguage}`);
                    setError(`No diagrams available for ${currentLanguage}`);
                } else {
                    setCharts(diagramData.charts || []);
                    setLinkText(diagramData.linkText || "Learn more");
                }
            } catch (error) {
                console.error("Error details:", {
                    message: error.message,
                    code: error.code,
                    response: error.response?.data,
                    status: error.response?.status,
                });
                setError(`Failed to load diagrams: ${error.message}`);
            }
        };

        fetchDiagrams();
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
        <>
            <div className="Diagrams">
                {charts.length > 0 ? (
                    charts.map((chart, index) => (
                        <div key={index} id={`myChart${index + 1}`} className="chart">
                            <h3>{chart.title}</h3>
                            <Chart
                                chartType="PieChart"
                                data={chart.data}
                                options={{ is3D: true }}
                                width="100%"
                                height="100%"
                            />
                        </div>
                    ))
                ) : (
                    <div>Loading diagrams...</div>
                )}
            </div>

            <div className="btn">
                <Link to="/about">{linkText}</Link>
            </div>
        </>
    );
}   