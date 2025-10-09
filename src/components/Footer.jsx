import '../styles/Footer.css';
import { useState, useEffect } from 'react';
import axios from '../axios';  // Убедись, что в axios.js baseURL = 'https://my-json-server.typicode.com/твой-username/твой-repo'

export function Footer() {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

  const fetchFooterData = async () => {
    try {
      setLoading(true);  // Показать лоадер при рефетче
      const response = await axios.get('/Footer');  // С baseURL тянет полный URL
      const data = response.data.find(item => item.lang === currentLanguage);
      if (!data) {
        throw new Error(`No footer data for lang: ${currentLanguage}`);
      }
      setFooterData(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching footer data:', err.message, err.config);
      setError('Failed to load footer data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFooterData();  // Начальный фетч

    // Polling для локальных изменений localStorage (каждые 500ms)
    const interval = setInterval(() => {
      const newLang = localStorage.getItem('lang') || 'en';
      if (newLang !== currentLanguage) {
        console.log(`Footer: Lang changed to ${newLang}`);
        setCurrentLanguage(newLang);
      }
    }, 500);

    // Storage event для других табов (оставил, на всякий)
    const handleStorageChange = (e) => {
      if (e.key === 'lang' && e.newValue !== currentLanguage) {
        console.log(`Footer: Storage event to ${e.newValue}`);
        setCurrentLanguage(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentLanguage]);  

  if (loading) return <div>Loading footer...</div>;
  if (error) return <div>{error}</div>;
  if (!footerData) return null;

  return (
    <div className="Footer">
      <div className="FooterContacts">
        {footerData.contacts.map((contact, index) => (
          <div key={index}>
            <a href={contact.href}>
              {contact.label} {contact.value}
            </a>
          </div>
        ))}
      </div>
      <div className="FooterIcons">
        {footerData.socialIcons.map((icon, index) => (
          <a key={index} href={icon.href} target="_blank" rel="noopener noreferrer">
            <i className={icon.iconClass}></i>
          </a>
        ))}
      </div>
      <div className="FooterLinks">
        {footerData.links.map((link, index) => (
          <div key={index}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.platform}
            </a>
          </div>
        ))}
      </div>
      <div className="FooterAvtor">
        <p
          dangerouslySetInnerHTML={{
            __html: footerData.author.text.replace(
              footerData.author.link.name,
              `<span><a href="${footerData.author.link.href}" target="_blank" rel="noopener noreferrer">${footerData.author.link.name}</a></span>`
            ),
          }}
        />
      </div>
    </div>
  );
}