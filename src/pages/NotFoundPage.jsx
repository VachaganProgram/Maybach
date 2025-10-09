// src/pages/NotFoundPage.jsx
import { useEffect, useState } from 'react';
import '../styles/NotFoundPage.css';
import axios from '../axios'; // путь внутри src

export function NotFoundPage() {
  const [image, setImage] = useState(null);

  useEffect(() => {
    window.scroll(0, 0);

    const fetchData = async () => {
      try {
        const response = await axios.get('/NotFound'); // путь к твоему db.json
        if (response.data && response.data.length > 0) {
          setImage(response.data[0].image);
        }
      } catch (err) {
        console.error('Error fetching NotFound image:', err);
      }
    };

    fetchData();
  }, []);

  if (!image) return <div>Loading...</div>;

  return (
    <div className="NotFoundPage">
      <div className="Error">
        <img src={image.src} alt={image.alt} />
      </div>
    </div>
  );
}
