import React from 'react'
import { imgUrl } from '../imgs.js'

function List(NOX) {
  return (
    <div className='List'>
      <img src={imgUrl(NOX.IMGSrc)} alt={NOX.Name} className='IMG'/>
      <p className='Paragraph'>
        <h3>Name : {NOX.Name}</h3>
        <h4>Age : {NOX.Age}</h4>
        <h4>Type : {NOX.Type}</h4>
        <li>Story : {NOX.Story}</li>
      </p>
    </div>
  )
}

export default List
