import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
    const {theme, toggleTheme} = useTheme();

    return (
        <button onClick={toggleTheme} className="toggle-theme-btn">
            {theme === 'light' ? '🌙 Темна тема' : '☀️ Світла тема'}
        </button>
    );
}