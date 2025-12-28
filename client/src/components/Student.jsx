import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const Student = ({loadSudents, editData}) => {
    const initil = {name:"",email:""}
    const [form, setForm]= useState(initil);

    const handleChange = (e)=> {
        setForm({...form,[e.target.name]:e.target.value});
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form._id) {
            await axios.put(`http://localhost:1000/api/students/${form._id}`,form);
        } else {
            await axios.post("http://localhost:1000/api/students",form);
        }
        setForm(initil);
        loadSudents();
    }

    useEffect(()=>{
        if (editData) setForm(editData);
    },[editData]);

  return (
    <div style={{width:"400px", margin:"auto"}}>
        <form onSubmit={handleSubmit} className='grid grid-cols-1 m-4' >
            <input onChange={handleChange} value={form.name} name='name' type="text" placeholder='Name' className='m-2 border p-2 rounded'/>
            <input onChange={handleChange} value={form.email} name='email' type="text" placeholder='Email' className='m-2 border p-2 rounded' />
            <button type='submit' className='m-2 rounded py-2 font-medium bg-green-600'>{form._id ? "Update" : "Add"}</button>
        </form>
    </div>
  )
}

export default Student
