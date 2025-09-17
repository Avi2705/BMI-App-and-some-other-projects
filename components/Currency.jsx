import { useEffect, useState } from "react";

const Currency = () => {
    const [amount , setAmount] =useState(1);
    const [fromcurrency , setFromcurrency] =useState("INR");
    const [tocurrency , setTocurrency] =useState("USD");
    const [convertamount, setConvertamount] = useState(null);
    const [exchangerate, setExchangerate] = useState(null)
    useEffect( () =>{
    const getExchangeRate = async () => {
        try{
            let url = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromcurrency}`);
            let response = await url.json();
            console.log(response);
            setExchangerate(response.rates [tocurrency]);
        }
        catch(error){
        console.error("Error in fetching data:" ,error);
        }
    };
    getExchangeRate();
    },[fromcurrency, tocurrency]);

    useEffect ( () => {
        if (exchangerate !== null){
            setConvertamount((amount * exchangerate).toFixed(2));
        }
    }, [amount, exchangerate])
    return (
        <>
            <div className="w-[400px] bg-white border-4 p-15 shadow-2xl">
                <div id="box" className="w-full h-[200px]">
                    <img className="center size-full" src="\src\assets\men.png"/>
                </div>
                <div >
                    <h1 className="font-extrabold uppercase text-center text-xl mb-6 text-sky-400">
                        Currency Converter
                    </h1>
                    <div>
                        <label className="block mb-5 text-gray-500 font-semibold " htmlFor="amt">Amount: </label>
                        <input   value={amount} className="max-w-full p-4 mb-5 border-2  rounded-2xl font-semibold focus: border-sky-400" type ="number" id="amt"onChange={(e)=> {
                           setAmount(parseFloat(e.target.value))
                        }} />
                    </div>
                    <div>
                        <label className="block mb-5 text-gray-500 font-semibold " htmlFor="amt">From Currency: </label>
                        <select  className="max-w-full p-4 mb-5 border-2 rounded-2xl font-semibold focus: border-sky-400" value={fromcurrency}  id="formcurrency"onChange={(e)=> {
                            setFromcurrency(e.target.value)
                        }}> 
                            <option value="USD">USD - United States Dollars</option>
                            <option value="EUR">EUR - Eure</option>
                            <option value="GBP">GBP - Brithish Pound Sterling</option>
                            <option value="JPY">JPY - Japanese Yen</option>
                            <option value="AUD">AUD - Australian Dollars</option>
                            <option value="CAD">CAD - Canadian Dollars</option>
                            <option value="INR">INR - Indian Rupee</option>
                            <option value="BRL">BRL - Brazilian Real</option>
                            <option value="ZAR">ZAR - South African</option>
                        </select>
                    </div>
                     <div>
                        <label className="block mb-5 text-gray-500 font-semibold " htmlFor="amt">To Currency: </label>
                        <select  className="max-w-full p-4 mb-5 border-2 rounded-2xl font-semibold focus: border-sky-400" value={tocurrency}   id="formcurrency"onChange={(e)=> {
                            setTocurrency(e.target.value);
                        }}> 
                            <option value="USD">USD - United States Dollars</option>
                            <option value="EUR">EUR - Eure</option>
                            <option value="GBP">GBP - Brithish Pound Sterling</option>
                            <option value="JPY">JPY - Japanese Yen</option>
                            <option value="AUD">AUD - Australian Dollars</option>
                            <option value="CAD">CAD - Canadian Dollars</option>
                            <option value="INR">INR - Indian Rupee</option>
                            <option value="BRL">BRL - Brazilian Real</option>
                            <option value="ZAR">ZAR - South African</option>
                        </select>
                    </div>
                    <div className="m-6 p-2 border-2 border-dotted border-sky-400">
                        <p className="text-center font-bold m-2 ">{amount} {fromcurrency} is equal to  {tocurrency} {convertamount}</p>
                    </div>
                </div>
            </div>
        </>
    )

}
export default Currency;
