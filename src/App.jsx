import { useEffect, useState } from "react";
import Accordion from "./components/Accordion";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement; // <html> element
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

  }, [theme]);


  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const faqData = [
    {
      question: "What is zipBoard?",
      answer: "zipBoard is a visual feedback and bug tracking tool for web development teams.",
    },
    {
      question: "How do I add a project?",
      answer: "Click on 'New Project' from the dashboard and follow the prompts.",
    },
    {
      question: "Can I invite collaborators?",
      answer: "Yes, you can invite team members via email from the project settings.",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black relative  text-gray-900 dark:text-gray-100 transition-colors duration-300 flex py-20 items-start justify-center">
      <button
        onClick={toggleTheme}
        className="px-3 py-1 border bg-slate-100 dark:bg-slate-900 border-gray-400 dark:border-gray-700 rounded absolute right-10 top-10"
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}          </button>
      <div className="max-w-xl w-full mx-auto p-4 ">
        <div className="flex justify-center   items-center mb-14">
          <h1 className="text-4xl text-center w-fit font-bold text-[#8800C8] dark:text-[#2FC1FF] text-2xl ">Frequently asked questions</h1>

        </div>
        <Accordion data={faqData} />
      </div>
    </div>
  );
}

export default App;
