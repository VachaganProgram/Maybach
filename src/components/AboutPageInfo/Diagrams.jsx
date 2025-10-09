import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Chart } from 'react-google-charts';
import axios from '../../axios'; 
import '../../styles/AboutPageCss/Diagrams.css';

export function Diagrams() {
  const [diagramData, setDiagramData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

  const fetchDiagramData = async (lang) => {
    try {
      setLoading(true);
      const response = await axios.get('/About_diagrams');
      const data = response.data.find(item => item.lang === lang) || response.data.find(item => item.lang === 'en');
      if (!data || !data.charts || !data.button) {
        throw new Error('No valid diagram data found');
      }
      setDiagramData(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching diagram data:', err.message, err.config);
      setError('Failed to load diagram data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const validLanguages = ['en', 'ru', 'am'];
    const langToFetch = validLanguages.includes(currentLanguage) ? currentLanguage : 'en';
    if (langToFetch !== currentLanguage) {
      localStorage.setItem('lang', langToFetch);
      setCurrentLanguage(langToFetch);
    }
    fetchDiagramData(langToFetch);
  }, [currentLanguage]);

  useEffect(() => {
    // Polling для локальных изменений
    const interval = setInterval(() => {
      const newLang = localStorage.getItem('lang') || 'en';
      if (newLang !== currentLanguage) {
        console.log(`Diagrams: Lang changed to ${newLang}`);
        setCurrentLanguage(newLang);
      }
    }, 500);

    // Storage event для других табов
    const handleStorageChange = (e) => {
      if (e.key === 'lang' && e.newValue && e.newValue !== currentLanguage) {
        console.log(`Diagrams: Storage event to ${e.newValue}`);
        setCurrentLanguage(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentLanguage]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!diagramData || !diagramData.charts || !diagramData.button) return null;

  return (
    <>
      <div className="Diagrams">
        {diagramData.charts.map((chart, index) => (
          <div key={index} id={`myChart${index + 4}`} className="chart-container1">
            <h3>{chart.title}</h3>
            <Chart
              chartType="PieChart"
              data={chart.data}
              options={{ is3D: true }}
              width="100%"
              height="100%"
            />
          </div>
        ))}
      </div>
      <div className="btn">
        <Link to={diagramData.button.to}>{diagramData.button.text}</Link>
      </div>
    </>
  );
}