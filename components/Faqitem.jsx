import { useState } from "react";

const Faqitem = ({question, answer}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-[800px] mb-8 border rounded">
    
      <div
        onClick={() => setOpen(!open)}
        className="bg-gray-100 p-4 m-2 cursor-pointer text-lg font-medium text-black transition-all hover:bg-amber-50 flex justify-between items-center"
      >
        <span onClick={open? "active": " "}>{question}</span>
        
      </div>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="p-4 text-gray-700">
         {answer}
        </div>
      </div>
    </div>
  );
};


export default Faqitem;
