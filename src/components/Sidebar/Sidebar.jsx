import React, { useContext, useState } from 'react'
import './Sidebar.css'
import { asserts } from '../../assets/script'
import { Context } from '../../contect/context'
const Sidebar = () => {
    const [extented,setExtented]=useState(false)
    const {onSent,prevPrompts,setRecentPrompt,newChat}=useContext(Context)
    const loadPrompt=async(prompt)=>{
       setRecentPrompt(prompt)
        await onSent(prompt)
    }
  return (
    <div className='sidebar'>
        <div className="top">
            <img onClick={()=>setExtented(prev=>!prev)} className='menu' src={asserts.hamberger_icon} alt="" />
            <div onClick={()=>newChat()} className="new-chat">
                <img src={asserts.plus} alt="" />
                {extented?<p>New Chat</p>:null}
            </div>
            {extented?<div className="recent">
                <p className='recent-title'>Recent</p>
                {prevPrompts.map((item,index)=>{
                        return(
                            <div onClick={()=>loadPrompt(item)} className="recent-entry">
                                <img src={asserts.text} alt="" />
                                <p>{item.slice(0,18)}...</p>
                            </div>
                        )
                })}
            
            </div>:null}
            
        </div>
        <div className="bottom">
            <div className="bottom-item recent-entry">
                    <img src={asserts.q} alt="" />
                    {extented?<p>Help</p>:null}
            </div>
            <div className="bottom-item recent-entry">
                    <img src={asserts.history_icon} alt="" />
                    {extented?<p>Activity</p>:null}
            </div>
            <div className="bottom-item recent-entry">
                    <img src={asserts.settings} alt="" />
                    {extented?<p>Settings</p>:null}
            </div>
        </div>
    </div>
  )
}

export default Sidebar