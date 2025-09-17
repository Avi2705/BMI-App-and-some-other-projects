import Faqitem from "./Faqitem";

const Faq = ({data}) => {
  return (
    <div>
        <h1 className=" text-2xl font-bold"> FAQ</h1>
  {data.map((item) =>(<Faqitem key={item.id} question={item.question} answer={item.answer}/>) )}

    
    </div>
  );
};

export default Faq;
