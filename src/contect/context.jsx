import { createContext, useState } from "react";
import run from "../config/gemeni";
export const Context=createContext();

const ContextProvider=(props)=>{

 
    const [input,setInput]=useState("");
    const [recentPrompt,setRecentPrompt]=useState("");
    const [prevPrompts,setPrevPrompts]=useState([]);
    const [showResult,setShowResult]=useState(false);
    const [loading,setloading]=useState(false);
    const [resultData,setResultData]=useState("");
    const delayPara=(index,nextWord)=>{
            setTimeout(function(){
                setResultData(prev=>prev+nextWord);
            },75*index)
    }
    const newChat=()=>{
        setloading(false)
        setShowResult(false)
    }
    const onSent=async (prompt) => {
        setResultData("")
        setloading(true)
        setShowResult(true)
        let responce;
        if(prompt!=undefined){
            responce=await run(prompt);
            setRecentPrompt(prompt)
        }else{
            setPrevPrompts(prev=>[...prev,input])
            setRecentPrompt(input)
            responce=await run(input)
        }
        setRecentPrompt(input)
        setPrevPrompts(prev=>[...prev,input])
        const response = await run(input)
        let responseArray=response.split("*");
        let newResponse="";
        for(let i=0;i<responseArray.length;i++)
        {
                if(i===0||i%2!==1){
                    newResponse+=responseArray[i];
                }else{
                    newResponse+="<b>"+responseArray[i]+"</b>";
                }
        }
        let newResponse2=newResponse.split("*").join("</br>")
        let newResponseArray=newResponse2.split(" ");
        for(let i=0;i<newResponseArray.length;i++){
            const nextWord=newResponseArray[i];
            delayPara(i,nextWord+" ")
        }
        // setResultData(newResponse2)
        setloading(false)
        setInput("")
        
   }
    const contextValue={
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        setShowResult,
        loading,
        resultData,
        input,
        setInput,
        showResult,
        newChat
    }
    return(
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider;