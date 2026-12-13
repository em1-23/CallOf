import React from 'react'
import { imgUrl } from '../imgs.js'
import Missions from './SectionPages/Missions.jsx'
import { MissionsJsIII } from './SectionPages/MissionsJsIII.js'

function ModernWarFare3() {
  return (
    <div className='ModernWarFare II'>
      <img src={imgUrl('src/IMGS/ModernWarfare3.jpg')} alt="Modern WarFare 3" className='IMG' style={{objectPosition:"top"}}/>
      <h1 className="SpecialName Modern3">CallOfDuty</h1>
      <h2>Story Of Game</h2>
      <div className="Story">
        With World War III raging globally because of Makarov, an injured Soap and Captain Price hunt him down across the world <br />
        with the help of new allies like Yuri. During an ambush in Prague, Soap is mortally wounded and dies, leaving Price fueled by <br />
        pure vengeance. In the final showdown, Price tracks Makarov to a hotel in <span className="HoverMe Dubai">Dubai</span>, successfully hanging him and ending the nightmare <br /> 
        once and for all.
      </div>
      <h2>MISSIONS</h2>
      <div className="MissionsSection">
        {MissionsJsIII.map((Map) => (
          <Missions key={Map.id} MissionName={Map.MissionName} MissionDiscription={Map.MissionDiscription} MissionMainCharacter={Map.MissionMainCharacter} MissionVideoLink={Map.MissionVideoLink} />
        ))}
      </div>
    </div>
  )
}

export default ModernWarFare3
