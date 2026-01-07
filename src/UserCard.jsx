import React from 'react'
import './App.css'
import PropTypes from 'prop-types'

function UserCard(props) {
  return (
    <div className='user-card'>
      <img src={props.img} alt={`${props.name} avatar`} className="avatar" />
      <h2 className="actor-name">{props.name}</h2>
      <p className="actor-age">{props.age} years old</p>
      <ul className="movies-list">
        {props.bestMovies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div> 
  )
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  img: PropTypes.string.isRequired,
  bestMovies: PropTypes.arrayOf(PropTypes.string).isRequired
};

export default UserCard;
