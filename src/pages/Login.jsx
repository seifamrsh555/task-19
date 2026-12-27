import { useState } from "react";

export default function Form() {
  //states
  const [userName , setUserName] = useState("");
  const [phoneNum , setPhoneNum] = useState("");
  const [email , setEmail] = useState("")
  const[html ,setHtml] = useState(false)
  const [css , setCss] = useState(false) 
  const [ js , setJs] = useState(false) 
  const[country ,setCountry] = useState("")


  //functions
  function handleSubmit(e) {
      e.preventDefault();
      const data = {
        name : userName ,
        phoneNumber : phoneNum ,
        Email : email ,
        country  ,
        skills : {
          Html : html,
          Css : css,
          JS :js ,
        }
         
        
        
      }
      console.log(data)
      
  }
  return (
    <main className="min-h-screen bg-[#EEF5FF] flex items-center justify-center p-6">

      <div className="w-full max-w-[1000px] min-h-[600px] bg-white rounded-2xl shadow-xl p-4 flex gap-8">

        {/* Sidebar */}
        <aside className="w-[290px] shrink-0 rounded-xl bg-[url('../assets/StepIcon.png')] bg-cover bg-center bg-no-repeat p-8 flex flex-col gap-8">

          {/* Step 1 */}
          <div className="flex items-center gap-4">
            <h3 className="w-9 h-9 rounded-full bg-[#BEE2FD] text-[#022959] flex items-center justify-center font-bold border border-[#BEE2FD]">
              1
            </h3>
            <div className="flex flex-col uppercase">
              <span className="text-[#ABBCFF] text-xs">Step 1</span>
              <p className="text-white font-bold text-sm tracking-wider">Your Info</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-4">
            <h3 className="w-9 h-9 rounded-full border border-white text-white flex items-center justify-center font-bold">
              2
            </h3>
            <div className="flex flex-col uppercase">
              <span className="text-[#ABBCFF] text-xs">Step 2</span>
              <p className="text-white font-bold text-sm tracking-wider">Select Plan</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-center gap-4">
            <h3 className="w-9 h-9 rounded-full border border-white text-white flex items-center justify-center font-bold">
              3
            </h3>
            <div className="flex flex-col uppercase">
              <span className="text-[#ABBCFF] text-xs">Step 3</span>
              <p className="text-white font-bold text-sm tracking-wider">Add-ons</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-center gap-4">
            <h3 className="w-9 h-9 rounded-full border border-white text-white flex items-center justify-center font-bold">
              4
            </h3>
            <div className="flex flex-col uppercase">
              <span className="text-[#ABBCFF] text-xs">Step 4</span>
              <p className="text-white font-bold text-sm tracking-wider">Summary</p>
            </div>
          </div>

        </aside>

        {/* Form Content */}
        <section className="flex-1 flex flex-col px-8 py-8 md:px-16">

          <div className="mb-10">
            <h1 className="font-bold text-[32px] text-[#022959]">
              Personal info
            </h1>

            <p className="font-medium text-[#9699AA] text-base mt-2">
              Please provide your name, email address, and phone number.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            <div className="flex flex-col gap-2">
              <label htmlFor="userName" className="text-[#022959] font-bold text-sm">
                Name
              </label>
              <input
                id="userName"
                type="text"
                placeholder="e.g. Stephen King"
                className="w-full border border-[#D6D9E6] rounded-lg px-4 py-3 outline-none focus:border-[#473DFF]"
                
                value={userName}
                onChange={(e) =>{
                  setUserName(e.target.value)
                }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[#022959] font-bold text-sm">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                }}
                placeholder="e.g. stephenking@lorem.com"
                className="w-full border border-[#D6D9E6] rounded-lg px-4 py-3 outline-none focus:border-[#473DFF]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-[#022959] font-bold text-sm">
                Phone Number
              </label>
              <input
                id="phone"
                value={phoneNum}
                onChange={(e) => {
                  setPhoneNum(e.target.value)
                }}
                type="tel"
                placeholder="e.g. +1 234 567 890"
                className="w-full border border-[#D6D9E6] rounded-lg px-4 py-3 outline-none focus:border-[#473DFF]"
              />
            </div>

            <h3>SKILLS</h3>
            <section className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <input 
                type="checkbox" 
                name="HTML" 
                id="HTML"
                 checked={html}
                 onChange={(e) => {
                  setHtml(e.target.checked)
                 }}/>
                <label htmlFor="HTML">HTML</label>
              </div>

              <div className="flex items-center gap-1">
                <input 
                type="checkbox"
                 name="CSS"
                  id="CSS"
                  checked ={css}
                  onChange={(e) => {
                     setCss(e.target.checked)
                  }} />
                <label htmlFor="CSS">CSS</label>
              </div>

              <div className="flex items-center gap-1">
                <input type="checkbox"
                 name="JS"
                  id="JS" 
                  checked={js}
                  onChange={(e) =>{
                    setJs(e.target.checked)
                  }}/>
                <label htmlFor="JS">JS</label>
              </div>

              <div className="flex items-center gap-1">
                <input type="checkbox" name="RECT" id="RECT" />
                <label htmlFor="RECT">RECT</label>
              </div>

            </section>
             <select  value={country} onChange={(e) =>{
                      setCountry(e.target.value)
                    }}   className=" p-3 bg-gray-100" name="Country" id="country">
                    <option value="EGYPT">EGYPT</option>
                    <option   value="ITALY">italy</option>
                    <option value="SUEZ">SUEZ</option>
                  </select>

            <div className="mt-auto pt-12 flex justify-end">
              <button type="submit" className="bg-[#022959] text-white font-bold rounded-lg px-6 py-4 text-base cursor-pointer hover:bg-[#164A8A] transition duration-300">
                Next Step
              </button>
            </div>

          </form>

        </section>
      </div>
    </main>
  );
}
