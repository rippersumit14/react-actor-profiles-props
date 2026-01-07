import React from 'react'
import './App.css'
import UserCard from './UserCard.jsx'

function App() {
  const actors = [
    { 
      name: "Hugh Jackman", 
      age: 56,
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Logan_Japan_Premiere_Red_Carpet-_Hugh_Jackman_%2838445328406%29_%28rotated%29.jpg/250px-Logan_Japan_Premiere_Red_Carpet-_Hugh_Jackman_%2838445328406%29_%28rotated%29.jpg",
      bestMovies: ["Logan", "The Greatest Showman"]
    },
    { 
      name: "Chris Tucker", 
      age: 52,
      img: "https://www.rollingstone.com/wp-content/uploads/2023/10/Chris-Tucker-taxes-settlement.jpg?w=1581&h=1054&crop=1",
      bestMovies: ["Rush Hour", "Friday"]
    },
    { 
      name: "Chris Hemsworth", 
      age: 41,
      img: "https://resizing.flixster.com/RyMVge-LRF7p-UXqXHXdq3Y_Z3U=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/GNLZZGG002293R9.jpg",
      bestMovies: ["Thor", "Extraction"]
    }
  ];

  return (
    <div className="actors-app">
      <h1>Hollywood Actors</h1>
      {actors.map((actor, index) => (
        <UserCard
          key={index}
          name={actor.name}
          age={actor.age}
          img={actor.img}
          bestMovies={actor.bestMovies}
        />
      ))}
    </div>
  );
}

export default App;
