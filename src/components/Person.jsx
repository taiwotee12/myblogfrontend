import React from 'react'

const Person = ({fname, lname,gender}) => {
  return (
    <>
    <div>My first name is {fname}</div>
    <div>My last name is {lname}</div>
    <div>My gender is {gender}</div>
    </>
  )
}

export default Person;
