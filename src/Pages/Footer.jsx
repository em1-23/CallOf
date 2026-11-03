import React from 'react'
import { Link } from 'react-router-dom'
function Footer() {
  return (
    <div className='Footer'>
      <h1 className='SpecialName NOX'>NOX</h1>
      <ul>
        <li><Link to="/ModernWarfare">MW One</Link></li>
        <li><Link to="/ModernWarfare2">MW Two</Link></li>
        <li><Link to="/ModernWarfare3">MW There</Link></li>
      </ul>
      <ul>
        <li><a target='_blank' href="https://www.downloadcomputergames.net/2021/09/call-of-duty-4-modern-warfare.html">Download MW 1 PC</a></li>
        <li><a target='_blank' href="https://www.downloadcomputergames.net/2022/05/call-of-duty-modern-warfare-2.html">Download MW 2 PC</a></li>
        <li><a target='_blank' href="https://www.downloadcomputergames.net/2022/06/call-of-duty-modern-warfare-3.html">Download MW 3 PC</a></li>
      </ul>
      <ul>
        <li><a target='_blank' href="https://github.com/em1-23">NOX's Github</a></li>
        <li><a target='_blank' href="https://www.facebook.com/mahmoud.ahmed.elnagar.331391">NOX's Facebook</a></li>
        <li><a target='_blank' href="https://www.instagram.com/mahmoud1245906/">NOX's Instagram</a></li>
      </ul>
    </div>
  )
}

export default Footer