import { useState } from 'react'

// import Bmi from './components/Bmi'
// import Currency from './components/Currency'
// import  DigitalClock from './components/DigitalClock'
// import  Password from './components/Password'
import  Faq  from './components/Faq'
import Calender from './components/Calender'
import Password_generator from './components/Password_generator'



const data = [
  {id: 1,   question: "What is React", answer: " React is a Front-end javascript library for building user interfaes or Ui components"},
  {id: 2, question:"what are the benefits of React", answer: "some of the benefits of React are: it is easy, it is fast, scalable, modular, easy to debug,  supports server-side render"},
  {id:3, question:"what are the main concpets of React", answer:"Some of the maincomponents of the react: props, state, routes, Reference, etc."
}]
function App(){
  return(
    <>
    {/* <Bmi/> */}
     {/* <Currency/> */}
     {/* <DigitalClock/> */}
    {/* <Password/> */}
    {/* <Faq data={data}/> */}
    {/* <Calender/> */}
    <Password_generator/>
    </>
  )
}

export default App
