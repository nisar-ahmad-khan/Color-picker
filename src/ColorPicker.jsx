import { useEffect, useState } from "react"

function ColorPicker (){

    const [bgColor , setbgColor] = useState("#FFFFFF")
    const [textColor , setTextColor] = useState("#0000")

const handleBgchange = (e)=>{
setbgColor(e.target.value)
}

const handleTextColor = (e)=>{
    setTextColor(e.target.value)
}

const saveBG = ()=>{
   const success =  localStorage.setItem('bg',JSON.stringify(bgColor))
   if(success){
    console.log("bg color updated")
   }else{
    console.log("something went wrong")
   }
}

const saveText = ()=>{
    const success = localStorage.setItem('textColor',JSON.stringify(textColor))
    if(success){
        console.log("text color updaated")
    }else{
        console.log("faild to update text color")
    }
}



useEffect(()=>{
   const bg =  localStorage.getItem('bg'); 
   const text = localStorage.getItem('textColor');
   setbgColor(JSON.parse(bg));
   setTextColor(JSON.parse(text))
},[])


    return(
        <>
        <body style={{backgroundColor : bgColor , color: textColor}}>
        <div className="main">
            <div>
            <h1>
                Set a background color
            </h1>
            <input type="color" onChange={handleBgchange} value={bgColor} />
            <button onClick={saveBG}>save bg color</button>
            </div>
            <div>
        <h1>
                Set text color
            </h1>
            <input type="color" onChange={handleTextColor} value={textColor} />
            <button onClick={saveText}>Save text color</button>
            </div>
           

        </div>
        
        </body>
        </>
    )
}

export default ColorPicker;