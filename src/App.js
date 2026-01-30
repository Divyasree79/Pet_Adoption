import React, { useState } from "react";

function App() {
  const petsData = [
    {
      id: 1,
      name: "Buddy",
      type: "Dog",
      age: 2,
      image: "https://place-puppy.com/200x200",
    },
    {
      id: 2,
      name: "Mittens",
      type: "Cat",
      age: 1,
      image: "https://placekitten.com/200/200",
    },
    {
      id: 3,
      name: "Charlie",
      type: "Dog",
      age: 3,
      image: "https://place-puppy.com/201x201",
    },
  ];

  const [pets, setPets] = useState(petsData);

  const adoptPet = (id) => {
    setPets(pets.filter((pet) => pet.id !== id));
    alert("Thank you for adopting! 🐾");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🐶 Pet Adoption App 🐱</h1>
      <p>Find homes for adoptable pets</p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        {pets.length === 0 ? (
          <h2>All pets are adopted ❤️</h2>
        ) : (
          pets.map((pet) => (
            <div
              key={pet.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "10px",
                width: "200px",
              }}
            >
              <img
                src={pet.image}
                alt={pet.name}
                style={{ width: "100%", borderRadius: "10px" }}
              />
              <h3>{pet.name}</h3>
              <p>Type: {pet.type}</p>
              <p>Age: {pet.age}</p>
              <button onClick={() => adoptPet(pet.id)}>Adopt Me</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
