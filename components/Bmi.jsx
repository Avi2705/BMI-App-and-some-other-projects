import { useState } from "react";

const Bmi = () => {
    const [weight , setWeight] = useState();
    const [height , setHeight] = useState();
    const [bmi, setBmi] = useState();
    const [bmistatus, setBmistatus] = useState();    
    const calculateBmi = () =>{
        if (height && weight){
            const heightInmeters = height / 100;
            const bmivalue = weight / (heightInmeters * heightInmeters);
            setBmi(bmivalue.toFixed(2));
            if(bmivalue < 18.5){
                setBmistatus("Underweight");
            }
            else if(bmivalue >= 25 && bmivalue <29.9){
                setBmistatus("Overweight");
            }
            else{
                setBmistatus("Obese");
            }
            }
        else{
            setBmi(null);
            setBmistatus("")
        }
    }
    return (
        <div className="w-full h-screen bg-black flex justify-center items-center text-black ">
           
            <div className=" bg-amber-300  grid grid-cols-2 border rounded-2xl">
                <div>
                    <img className="h-full w-56 p-4" src="\src\assets\men.png"/>
                </div>
                <div>
                     <h1 className="text-center m-5 text-2xl font-bold"> BMI CALCULATOR</h1>
                <label className="text-lg block ">Enter the Weight(Kg):  <input type="text" onChange={(e) => setWeight(e.target.value)} value={weight}  className="border rounded-2xl flex justify-center items-center p-2 m-2" placeholder="Enter the text" />
                </label>
                <label className="text-lg block ">Enter the Height(Cm):  <input type="text" onChange={(e) => setHeight(e.target.value)} value={height} className="border rounded-2xl flex justify-center items-center p-2 m-2" placeholder="Enter the text" />
                </label>
                  <div className="flex justify-center m-5">
                    <button className="border-4 m-1 p-1 bg-gray-700 text-white"onClick={calculateBmi}>Calculate BMI</button>
                    <button className="border-4 m-1 p-1 bg-gray-700 text-white">Clear</button>
                   </div> 
                    {bmi !== null && (  <div className="text-lg p-2">
                    <p> Your BMI is {bmi}</p>
                    <p>status: {bmistatus}</p>
                    </div>)}
                
               </div>
              
                </div>
        </div>
    )
}
export default Bmi;