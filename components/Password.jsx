import { useState } from "react";


export const Password = () => {
    const [length, setlength] = useState();
    const [includeuppercase, setIncludeUppercase] = useState(true);
    const [includelowercase, setincludeLowercase] = useState(true);
    const [symbol, setSymbol] = useState(true);
    const [number, setNumber] = useState(true);
    const [password, setPassword] = useState();
    function lengthnumber(e){
      setlength(e.target.value);
    }
    function generatePassword(){
        let charset = "";
        if(includeuppercase) {charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"}
        if(includelowercase) {charset += "abcdefghijklmnopqrstuvwxyz"}
        if(symbol
        ) {charset += "`~!@#$%^&*()_+-=}{'':;><.,?/|"}
        if(number) {charset +="1234567890"}
        let generatePassword = "";
        for (let i=0;i<=length;i++){
            const randomindex = Math.floor(Math.random()*charset.length);
            generatePassword += charset[randomindex];
    }
    setPassword(generatePassword);
    }
    const generateclipboard =() =>{
        navigator.clipboard.writeText(password);
        alert("password Copied")
    }
  return (
    <div className='bg-white w-[400px] p-6 '>
        <div>
            <h1 className='text-center text-3xl font-bold  p-4'> Password Generator</h1>
        </div>
        <div>
            <label className='p-2 text-lg font-medium'>Password Length </label>
            <input value={length} onChange={lengthnumber}
            className='block border-2 w-full p-2 ' type='number'/>
            <p><input type='checkbox' checked={includeuppercase} onChange={(e)=>{setIncludeUppercase(e.target.checked)}} />Include UpperCase</p>
            <p><input type='checkbox' checked={includelowercase} onChange={(e)=>{setincludeLowercase(e.target.checked)}} />Include LowerCase</p>
            <p><input type='checkbox'checked={symbol}  onChange={(e)=>{setSymbol(e.target.checked)}} />Include Symbol</p>
            <p><input type='checkbox' checked={number}  onChange={(e)=>{setNumber(e.target.checked)}}   />Include Numbers</p>
            <button onClick={generatePassword} className="bg-blue-500 text-white p-2 m-3">Generate Password</button>
            <div>
                <input value={password} type="text" className="border-2"/> <button onClick={generateclipboard} className="border bg-green-700 text-white p-2">Copy</button>
                 </div>
        </div>
    </div>
  )
}
export default Password;