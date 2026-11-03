import React from 'react'

function Missions(NOX) {
  return (
    <div className='Missions'>
      <h1 className='MissionName'>{NOX.MissionName}</h1>
      <h4 className='MissionMainCharacter'>{NOX.MissionMainCharacter}</h4>
      <span className='MissionDiscription'>{NOX.MissionDiscription}</span>
      <h5 className='MissionTeam'>{NOX.MissionTeam}</h5>
      <button className="Buttons Video"><a href={NOX.MissionVideoLink}>See Video</a></button>
    </div>
  )
}

export default Missions