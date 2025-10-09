import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../axios'; // baseURL: 'https://my-json-server.typicode.com/твой-username/твой-repo'
import '../styles/ContactPage.css';
import { FaPhoneVolume } from 'react-icons/fa6';

export function ContactPage() {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

  const fetchContactData = async (lang) => {
    try {
      setLoading(true);  // Лоадер при рефетче
      const response = await axios.get('/Contact_us');
      const data = response.data.find(item => item.lang === lang) || response.data.find(item => item.lang === 'en');
      if (!data || !data.contactInfo || !data.map || !data.button) {
        throw new Error('No valid contact data found');
      }
      setContactData(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching contact data:', err.message, err.config);
      setError('Failed to load contact data');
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
    fetchContactData(langToFetch);  // Начальный/рефетч
  }, [currentLanguage]);  // Зависимость: рефетчит при смене lang

  useEffect(() => {
    window.scrollTo(0, 0);

    // Polling для локальных изменений localStorage
    const interval = setInterval(() => {
      const newLang = localStorage.getItem('lang') || 'en';
      if (newLang !== currentLanguage) {
        console.log(`Contact: Lang changed to ${newLang}`);
        setCurrentLanguage(newLang);
      }
    }, 500);

    // Storage event для других табов
    const handleStorageChange = (e) => {
      if (e.key === 'lang' && e.newValue && e.newValue !== currentLanguage) {
        console.log(`Contact: Storage event to ${e.newValue}`);
        setCurrentLanguage(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentLanguage]);  // Зависимость от lang для cleanup

  if (loading) return <div>Loading contact...</div>;
  if (error) return <div>{error}</div>;
  if (!contactData || !contactData.contactInfo || !contactData.map || !contactData.button) return null;

  return (
    <div className="ContactPage">
      <div className="Contact-Container">
        <div className="Phone-icon">
          <FaPhoneVolume />
        </div>
        <div className="Contact-Description">
          <p>{contactData.contactInfo.phoneLabel}</p>
          <div className="address">
            <p>{contactData.contactInfo.email.label}</p>
            <a href={contactData.contactInfo.email.url} target="_blank" rel="noopener noreferrer">
              {contactData.contactInfo.email.text}
            </a>
          </div>
          <div className="social-links">
            {contactData.contactInfo.socialLinks.map((link, index) => (
              <a key={index} href={link.url} target="_blank" rel="noopener noreferrer">
                <img src={link.imageSrc} alt={link.alt} />
              </a>
            ))}
          </div>
          <p>{contactData.contactInfo.address}</p>
        </div>

        <div className="map-container">
          <iframe
            src={contactData.map.iframeSrc}
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Google Map"
          ></iframe>
        </div>

        <div className="btn">
          <Link to={contactData.button.to}>{contactData.button.text}</Link>
        </div>
      </div>
    </div>
  );
}