import { useState, useEffect } from 'react';
import axios from '../../axios';
import '../../styles/AboutPageCss/Videos.css';

export function Videos() {
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState(localStorage.getItem('lang') || 'en');

  const fetchVideoData = async () => {
    try {
      const response = await axios.get('/About_Videos');
      const data = response.data[0]; 
      if (!data || !data.videoList) {
        throw new Error('No video data found');
      }
      setVideoData(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching video data:', err.message, err.config);
      setError('Failed to load video data');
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
    fetchVideoData();

    const handleStorageChange = (e) => {
      if (e.key === 'lang' && e.newValue && e.newValue !== currentLanguage) {
        setCurrentLanguage(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [currentLanguage]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!videoData || !videoData.videoList) return null;

  return (
    <div className="Videos">
      {videoData.videoList.map((video, index) => (
        <video
          key={index}
          src={video.src}
          controls
          autoPlay
          loop
          muted
          title={video.title}
        />
      ))}
    </div>
  );
}