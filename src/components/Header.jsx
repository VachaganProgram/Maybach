import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import axios from "../axios";
import "../styles/Header.css";

export function Header() {
    const validLanguages = ['en', 'ru', 'am'];
    const [navbarShow, setNavbarShow] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [allHeaderData, setAllHeaderData] = useState([]);
    const [headerData, setHeaderData] = useState(null);
    const [currentLanguage, setCurrentLanguage] = useState('en'); 
    const [showDropdown, setShowDropdown] = useState(false);

    const handleScrollx = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleNavLinkClick = () => {
        setNavbarShow(false);
        handleScrollx();
    };

    const handleScroll = () => {
        if (window.scrollY !== lastScrollY) {
            setNavbarShow(false);
            setShowDropdown(false);
        }
        setLastScrollY(window.scrollY);
    };

    const fetchAllHeaderData = async () => {
        try {
            const response = await axios.get('/Header');
            if (!response.data || !Array.isArray(response.data)) {
                setAllHeaderData([]);
                setHeaderData(null);
                return;
            }
            setAllHeaderData(response.data);

            const data = response.data.find(item => item.lang === 'en') // всегда дефолт en
                        || response.data[0];
            setHeaderData(data);
            setCurrentLanguage(data.lang);
            localStorage.setItem('lang', data.lang);
        } catch (error) {
            console.error('Ошибка при загрузке данных заголовка:', error.message);
            setHeaderData(null);
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        fetchAllHeaderData();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleLangChange = (newLang) => {
        if (validLanguages.includes(newLang) && allHeaderData.length > 0) {
            const newData = allHeaderData.find(item => item.lang === newLang)
                          || allHeaderData.find(item => item.lang === 'en');
            setHeaderData(newData);
            setCurrentLanguage(newData.lang);
            localStorage.setItem('lang', newData.lang);
            setShowDropdown(false);
        }
    };

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    if (!headerData) {
        return <div>Загрузка...</div>;
    }

    return (
        <header className="Header">
            <div className="Maybach">
                <NavLink to='/' onClick={handleScrollx}>
                    <img src={headerData.logo.src} alt={headerData.logo.alt} />
                    <h1>{headerData.title}</h1>
                </NavLink>
            </div>

            <nav className={`NavBar ${navbarShow ? 'active' : ''}`}>
                {headerData.navLinks.map((link, index) => (
                    <NavLink key={index} to={link.to} onClick={handleNavLinkClick}>
                        {link.text}
                    </NavLink>
                ))}
            </nav>

            <div 
                className="language-dropdown"
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setTimeout(() => setShowDropdown(false), 300)}
                onClick={toggleDropdown}
            >
                <div className="dropdown-display">
                    <img 
                        src={headerData.langButtons.find(button => button.lang === currentLanguage)?.flagSrc} 
                        alt={headerData.langButtons.find(button => button.lang === currentLanguage)?.flagAlt} 
                    />
                    <span>{headerData.langButtons.find(button => button.lang === currentLanguage)?.text || currentLanguage}</span>
                </div>
                <ul className={`dropdown-menu ${showDropdown ? 'active' : ''}`}>
                    {headerData.langButtons
                        .filter(button => button.lang !== currentLanguage)
                        .sort((a, b) => a.lang.localeCompare(b.lang))
                        .map((button, index) => (
                            <li key={index} onClick={() => handleLangChange(button.lang)}>
                                <img src={button.flagSrc} alt={button.flagAlt} />
                                <span>{button.text}</span>
                            </li>
                        ))
                    }
                </ul>
            </div>

            <div 
                id="menu-bar" 
                className="fas fa-bars"
                onClick={() => setNavbarShow(!navbarShow)} 
            ></div>
        </header>
    );
}
