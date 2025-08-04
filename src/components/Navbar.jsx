import React from 'react';
import { useTranslation } from 'react-i18next';

const Navbar = ({ darkMode, setDarkMode }) => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-gray-100 dark:bg-gray-800">
      <div className="text-xl font-bold">MultiLang App</div>
      <div className="flex items-center gap-4">
        <button onClick={() => changeLanguage('uz')}>Uz</button>
        <button onClick={() => changeLanguage('ru')}>Ru</button>
        <button onClick={() => changeLanguage('en')}>En</button>
        <button
          className="ml-4 px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;