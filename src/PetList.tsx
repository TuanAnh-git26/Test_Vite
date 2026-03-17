// import React from "react";
const PetList = () => {
    const pets =[
        {id : 1, name: "Dog", age: 6},
        {id : 2, name: "parrot", age: 2 },
        {id : 3, name: "cat", age: 3},
    ];
    return (
        <div>
            <h3>Bang thu cung</h3>
            {

            }
            {pets.map((pet) => (
                <div key ={pet.id} style ={{marginBottom: "20px", borderBottom: "1px solid gray"}}>
                    <h4>Ten : {pet.name}</h4>
                    <p>Tuoi : {pet.age} months</p>
                </div>
            ))}
        </div>
    );
};

export default PetList;