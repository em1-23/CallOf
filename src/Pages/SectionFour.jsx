import React from 'react'
import Story from '../Characters3.json'
import List from './List.jsx'
import { Link } from 'react-router-dom'
function SectionThrere() {
  return (
    <div id='MW3'>
      <h1 className='SpecialName Modern3'>Call Of Duty</h1>
      <section>
        <h4 className='SpecialName'>Main Characters</h4>
        <p className='Lists'>
          {Story.map((json) => (
            <List IMGSrc={json.IMG} Name={json.Name} Age={json.Age} Type={json.Type} Story={json.Story} />
          ))}
        </p>
      </section>
      <section style={{marginTop:"10%"}}>
        <h4 className='SpecialName'>The Story</h4>
        <p>
          With World War III raging globally because of Makarov, an injured Soap and Captain Price hunt him down across the world <br />
          with the help of new allies like Yuri. During an ambush in Prague, Soap is mortally wounded and dies, leaving Price fueled by <br />
          pure vengeance. In the final showdown, Price tracks Makarov to a hotel in <span className="HoverMe Dubai">Dubai</span>, successfully hanging him and ending the nightmare <br /> 
          once and for all.
        </p>
        <br /><button className='Buttons SrctionFour'><Link to="/ModernWarfare3">See The Game</Link></button>
      </section>
    </div>
  )
}

export default SectionThrere