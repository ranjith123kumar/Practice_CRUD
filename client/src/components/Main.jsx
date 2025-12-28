import React from 'react'
import Student from './Student'
import { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';


const Main = () => {

  const [students, setStudents] = useState([]);
  const [editData, setEditData] = useState(null);

  const loadSudents = async () => {
    const res = await axios.get("http://localhost:1000/api/students");
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:1000/api/students/${id}`);
    loadSudents();
  };

useEffect(()=>{
  loadSudents();
},[])

  return (
    <div >
      <h2 className='text-center font-bold text-2xl'>Simple CRUD</h2>
      <Student loadSudents={loadSudents} editData={editData}/>
      <ul className='w-full justify-center'>
        {students.map((std)=>(
          <li >{std.name} - {std.email} 
          <button className='bg-green-500' onClick={()=>setEditData(std)}>Edit</button>
          <button className='bg-red-500' onClick={()=>deleteStudent(std._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Main
