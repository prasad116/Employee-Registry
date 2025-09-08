import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewEmployee = () => {
  let [employee,setEmployee]= useState(null)
   let {id }=  useParams()   // useParams is a hook which is used to extract individual id from a url in this case we are fetching individual id of employye
  let fetchData = async()=>{
    let {data} = await axios.get(`http://localhost:3000/employee/${id}`)
    setEmployee(data)
  }
  useEffect(()=>{
    fetchData()
  },[])
  return (
    <aside id="viewpage_aside">
      <div id="viewEmployee_div">
          {employee==null ? "Loading" : <>
               <h1>{employee.name}</h1>
              <p>{employee.email}</p>
              <p> +91-{employee.phone}</p>
              <p>{employee.dob}</p>
              <h2>{employee.designation}</h2>
              <img src={employee.photo} alt={employee.name} height="200" width="200" />  
          </>}
    </div>
    </aside>
  )
}

export default ViewEmployee