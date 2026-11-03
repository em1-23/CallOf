import React from 'react'
import Story from '../Characters2.json'
import List from './List.jsx'
import { Link } from 'react-router-dom'
function SectionThrere() {
  return (
    <div>
      <h1 id='MW2' className='SpecialName Modern2'>Call Of Duty</h1>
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
          Vladimir Makarov takes control of the Ultra-nationalists. He orchestrates a massacre at a Moscow airport and frames the <span className='HoverMe CIA'>CIA</span>. <br /> 
          This event triggers a massive Russian invasion of the United States. To counter the threat, an elite unit named <span className='HoverMe TaskForce'>Task Force 141</span> <br />
          is formed, led by Price, Soap, and the mysterious operative Ghost. In the game's ultimate twist, American General Shepherd betrays <br />
          <span className='HoverMe TaskForce'>Task Force 141</span> and kills Ghost to steal the credit for ending the war. The game ends with a fierce hunt where Soap and Price kill Shepherd.
        </p>
        <br /><button className='Buttons SrctionThere'><Link to="/ModernWarfare2">See The Game</Link></button>
      </section>
    </div>
  )
}

export default SectionThrere