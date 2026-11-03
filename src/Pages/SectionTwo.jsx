import React from 'react'
import Story from '../Characters1.json'
import List from './List.jsx'
import { Link } from 'react-router-dom'
function SectionTwo() {
  return (
    <div>
      <h1 id='MW1' className='SpecialName Modern1'>Call Of Duty</h1>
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
          The story kicks off with an alliance between the Russian Ultra-nationalist Imran Zakhaev and a Middle Eastern military commander <br /> 
          named Khaled Al-Asad. Al-Asad stages a coup and executes his country's president on live television. US forces move <br /> 
          in to strike Al-Asad, while the British SAS, led by Captain Price and the new recruit Soap, investigate the Russian connection. <br /> 
          The game ends in a dramatic showdown on a bridge, where Soap kills Zakhaev.
          <br /><button className='Buttons'><Link to='/ModernWarfare' >See The Game</Link></button>
        </p>
      </section>
    </div>
  )
}

export default SectionTwo