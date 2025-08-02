import { useState } from "react";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react"; // optional: install lucide for icons
import { useRef, useEffect,  } from "react";

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (isOpen) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className="border-b dark:border-gray-700 transition-all duration-300">
      <button
        className="w-full flex justify-between items-center py-4 text-left focus:outline-none"
        onClick={onClick}
      >
        <span className="font-medium text-lg">{question}</span>
       <span className="cursor-pointer"> {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </span>
      </button>

      <div
        ref={contentRef}
        className={`overflow-hidden transition-all duration-300 ease-in-out`}
        style={{ height }}
      >
        <div className="pb-4 text-md text-gray-600 dark:text-gray-300">
          {answer}
        </div>
      </div>
    </div>
  );
};


export default function Accordion({ data }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="divide-y dark:divide-gray-700">
      {data.map((item, index) => (
        <AccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onClick={() => toggle(index)}
        />
      ))}
    </div>
  );
}
