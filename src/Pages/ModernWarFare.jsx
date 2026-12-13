import React from 'react'
import { imgUrl } from '../imgs.js'
import Missions from './SectionPages/Missions.jsx'
import { MissionsJsI } from './SectionPages/MissionsJsI.js'

function ModernWarFare() {
  return (
    <div className='ModernWarFare II'>
      <img src={imgUrl('src/IMGS/Photo2.jpg')} style={{objectPosition:"top"}} alt="Modern WarFare 1" className='IMG'/>
      <h1 className="SpecialName Modern1">CallOfDuty</h1>
      <h2>Story Of Game</h2>
      <div className="Story">
        The story kicks off with an alliance between the Russian Ultra-nationalist <span className="HoverMe ImranZakhaev">Imran Zakhaev</span> and a Middle Eastern military <br />
        commander named <span className="HoverMe KhaledAl_Asad">Khaled Al-Asad</span>  Al-Asad stages a coup and executes his country's president on live television. US <br /> 
        forces move in to strike <span className='HoverMe KhaledAl_Asad'>Al-Asad</span> , while the British <span className="HoverMe SAS">SAS</span> , led by Captain Price and the new recruit Soap, investigate <br /> 
        the Russian connection. The game ends in a dramatic showdown on a bridge, where <span className="HoverMe Soap">Soap</span> kills <span className='HoverMe ImranZakhaev'>Zakhaev</span>.
      </div>
      <h2>MISSIONS</h2>
      <div className="MissionsSection">
        {MissionsJsI.map((Map) => (
          <Missions key={Map.id} MissionName={Map.MissionName} MissionDiscription={Map.MissionDiscription} MissionMainCharacter={Map.MissionMainCharacter} MissionVideoLink={Map.MissionVideoLink} />
        ))}
      </div>
    </div>
  )
}

export default ModernWarFare
