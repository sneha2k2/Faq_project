import React, { useState } from 'react'
import './Faq.css'
import { IoCaretDownSharp } from 'react-icons/io5'
import { IoCaretUpSharp } from 'react-icons/io5'


function Faq({Question, Answer}) {
    let [effect,setefffect]=useState(false)

    let updateeffect=()=>{
        effect? setefffect(false): setefffect(true);
    }
  return (

  <div className='center'>
    <div className='maindrop'>
      <div className='content'>
       <div className='question-bar'>
          <p>{Question}</p>

          <div>
            <button onClick={updateeffect}>{!effect?<IoCaretDownSharp/>:<IoCaretUpSharp/>}</button>
            {effect && <div> {Answer} </div>}
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}
export default Faq