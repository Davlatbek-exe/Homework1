import { useState, useEffect } from "react";
import "./index.css";
import foto from "./assets/foto.png";

const App = () => {
  const [lang, setLang] = useState("en");
  const [isDark, setIsDark] = useState(false);

  const translations = {
    en: {
      title: "Work that we produce for our clients",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.",
      button: "Get more details",
      menu: ["Home", "About us", "Portfolio"],
    },
    ru: {
      title: "Работа, которую мы делаем для наших клиентов",
      desc: "Lorem Ipsum - это просто фиктивный текст полиграфической и наборной индустрии.",
      button: "Подробнее",
      menu: ["Главная", "О нас", "Портфолио"],
    },
    uz: {
      title: "Mijozlarimiz uchun ishlab chiqaradigan ishlar",
      desc: "Lorem Ipsum bu bosma va terish sanoatining oddiy matni hisoblanadi.",
      button: "Batafsil ma'lumot",
      menu: ["Bosh sahifa", "Biz haqimizda", "Portfolio"],
    },
  };

  const t = translations[lang];

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[#d6c4af] dark:bg-[#1f1f1f] text-black dark:text-white px-8 py-6">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-xl font-bold">LOGO</h1>
        <nav className="flex gap-6">
          {t.menu.map((item, i) => (
            <a key={i} href="#" className="hover:underline">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex gap-4 items-center">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="px-2 py-1 rounded text-white bg-black"
          >
            <option value="en">English</option>
            <option value="ru">Russia</option>
            <option value="uz">Uzbek</option>
          </select>
          <button
            onClick={() => setIsDark(!isDark)}
            className="bg-black text-white px-3 py-1 rounded shadow-md"
          >
            DarkMode
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <div>
          <h2 className="text-4xl font-bold mb-4">{t.title}</h2>
          <p className="mb-6 max-w-md">{t.desc}</p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full">
            {t.button}
          </button>
        </div>
        <div>
          <img
            src={foto}
            alt="Client work"
            className="rounded-lg shadow-lg"
          />
        </div>
      </main>
    </div>
  );
};

export default App;
