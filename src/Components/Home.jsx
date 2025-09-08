import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Home = () => {
  let [details, setDetails] = useState(null)
  let navigate = useNavigate()
  let fetchData = async () => {
    let { data } = await axios.get("http://localhost:3000/employee")
    setDetails(data)
  }
  useEffect(() => {
    fetchData()
  }, [])
  let handleDelete = (id)=>{
       axios.delete(`http://localhost:3000/employee/${id}`);
       location.reload()
  }

  return (
    <section id="home_page">
      <nav id="homepage_nav">
        <h1>Employee-Registry</h1>
        <button onClick={() => navigate("/create-employee")} id="createEmpBtn">Create Employee</button>
      </nav>
      <main>
        {details == null ? "Loading" : details.map((employee) => {
          return <article key={employee.id} id="article">
            <aside id="content">
              <h1>{employee.name}</h1>
              <p>{employee.email}</p>
              <p> +91-{employee.phone}</p>
              <p>{employee.dob}</p>
              <h2>{employee.designation}</h2>
            </aside>
            <div id="imgdiv"><img src={employee.photo} alt={employee.name} height="200" width="200" id="image"/></div>
            <div id="homePage_buttons">
              <button className="btn" onClick={() => navigate(`/view-employee/${employee.id}`)} >View</button>
              <button className="btn" onClick={()=> navigate(`update-employee/${employee.id}`)}>Update</button>
              <button className="btn" onClick={()=>handleDelete(employee.id)}>Delete</button>
            </div>
          </article>
        })}
      </main>
    </section>
  )
}
export default Home