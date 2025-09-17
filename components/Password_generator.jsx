import { useState } from "react"

const Password_generator = () => {

    const [length, setLength] = useState();
    const [small, setSmall] = useState(true);
    const [caps, setCaps] = useState(true)
    const [number, setNumber] = useState(true)
    const [symbol, setSymbol] = useState(true)
    const [password, setPassword] = useState()
    function generatePassword(){
        let charset = "";
        if(caps) {charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"}
        if(small) {charset += "abcdefghijklmnopqrstuvwxyz"}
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
    return (
        <div>
            <div>
                <h1>Password Generator</h1>
                <p> <input value={length} onChange={(e) => {
                    setLength(e.target.value)
                }} type="number" /></p>
                <p> <input checked={number} onChange={(e) => {
                    setNumber(e.target.checked)
                }} type="checkbox" />Numbers</p>
                <p> <input checked={caps} onChange={(e) => {
                    setCaps(e.target.checked)
                }} type="checkbox" />capital letters</p>
                <p> <input checked={small} onChange={(e) => {
                    setSmall(e.target.checked)
                }} type="checkbox" />small Letters</p>
                <p> <input checked={symbol} onChange={(e) => {
                    setSymbol(e.target.checked)
                }} type="checkbox" />symbol</p>
                <button onClick={generatePassword}>Generate Password</button>
                <input type="text" value={password}/>
            </div>
        </div>
    )
}
export default Password_generator