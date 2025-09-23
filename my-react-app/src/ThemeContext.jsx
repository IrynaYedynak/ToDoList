import { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

    useEffect(() => {
    document.body.className = ''; // очищуємо попередні класи
    document.body.classList.add(theme);
    }, [theme]);


return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
    <div className={`app ${theme}`}>{children}</div>
    </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
