import React from 'react'
import { imgUrl } from '../imgs.js'
import Missions from './SectionPages/Missions.jsx'
import { MissionsJsII } from './SectionPages/MissionsJsII.js'

function ModernWarFare2() {
  return (
    <div className='ModernWarFare II'>
      <img src={imgUrl('src/IMGS/photo.png')} alt="Modern WarFare 2" className='IMG'/>
      <h1 className="SpecialName Modern2">CallOfDuty</h1>
      <h2>Story Of Game</h2>
      <div className="Story">
          Vladimir Makarov takes control of the Ultra-nationalists. He orchestrates a massacre at a Moscow airport and frames the <span className='HoverMe CIA'>CIA</span>. <br /> 
          This event triggers a massive Russian invasion of the United States. To counter the threat, an elite unit named <span className='HoverMe TaskForce'>Task Force 141</span> <br />
          is formed, led by Price, Soap, and the mysterious operative Ghost. In the game's ultimate twist, American General Shepherd betrays <br />
          <span className='HoverMe TaskForce'>Task Force 141</span> and kills Ghost to steal the credit for ending the war. The game ends with a fierce hunt where Soap and Price kill Shepherd.
      </div>
      <h2>MISSIONS</h2>
      <div className="MissionsSection">
        {MissionsJsII.map((Map) => (
          <Missions key={Map.id} MissionName={Map.MissionName} MissionDiscription={Map.MissionDiscription} MissionMainCharacter={Map.MissionMainCharacter} MissionVideoLink={Map.MissionVideoLink} />
        ))}
      </div>
    </div>
  )
}

export default ModernWarFare2
