import { useState, useEffect } from 'react';
import axios from '../../axios';
import '../../styles/AboutPageCss/Descr.css';

export function Descr() {
  const [descrData, setDescrData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

  const fetchDescrData = async (lang) => {
    try {
      setLoading(true);
      const response = await axios.get('/About_Maybach');
      const data = response.data.find(item => item.lang === lang) || response.data.find(item => item.lang === 'en');
      if (!data) {
        throw new Error('No data found for any language');
      }
      setDescrData(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching description data:', err.message, err.config);
      setError('Failed to load description data');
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
    fetchDescrData(langToFetch);
  }, [currentLanguage]);

  useEffect(() => {
    // Polling для локальных изменений
    const interval = setInterval(() => {
      const newLang = localStorage.getItem('lang') || 'en';
      if (newLang !== currentLanguage) {
        console.log(`Descr: Lang changed to ${newLang}`);
        setCurrentLanguage(newLang);
      }
    }, 500);

    // Storage event для других табов
    const handleStorageChange = (e) => {
      if (e.key === 'lang' && e.newValue && e.newValue !== currentLanguage) {
        console.log(`Descr: Storage event to ${e.newValue}`);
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
  if (!descrData || !descrData.title || !descrData.sections) return null;

  return (
    <div className="Descr">
      <div className="title">
        <h1>{descrData.title}</h1>
      </div>
      {descrData.images && Array.isArray(descrData.images) && (
        <div className="Images">
          {descrData.images.map((image, index) => (
            <img key={index} src={image.src} alt={image.alt} />
          ))}
        </div>
      )}
      {descrData.sections.map((section, index) => (
        <div key={index}>
          <h2>{section.heading}</h2>
          {Array.isArray(section.content) ? (
            section.content.map((paragraph, pIndex) => (
              <p key={pIndex}>{paragraph}</p>
            ))
          ) : (
            <p>{section.content}</p>
          )}
        </div>
      ))}
    </div>
  );
}