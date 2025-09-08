import axios from 'axios'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
const CreateEmployee = () => {
  let navigate = useNavigate()
  let formik = useFormik({
    initialValues: {
      name: "",
      designation: "",
      phone: "",
      email: "",
      dob: "",
      photo: ""
    },
    onSubmit: (details,{resetForm}) => {
      axios.post("http://localhost:3000/employee",details)
      resetForm()
      toast.success("Employee created successfully")
      setTimeout(()=>{
          navigate("/")
      },5000)

    }
  })
  let { name, designation, phone, email, dob, photo } = formik.values
  let { handleChange, handleSubmit } = formik
  let handleImageChange = (e) => {
    // we are using fileReader() constructor to convert the file into url we will give our file to readAsDataURL( ) to convert and we will set it back to the photo field in formik by using setFieldValue() method
    let file = e.target.files[0]
    if (file) {
      let reader = new FileReader()
      reader.onload = () => {
        formik.setFieldValue("photo", reader.result)
      }
      reader.readAsDataURL(file)
    }
  }
  return (
    <div id="form">
      <form onSubmit={handleSubmit}>
        
          
          <label htmlFor="name">Name  </label>
          <br />
          <input type="text" name="name" id="name" placeholder='Enter your name' value={name} onChange={handleChange} />
          <br /><br />
          <label htmlFor="designation">Designation  </label>
          <br />
          <input type="text" name="designation" id="designation" placeholder='Enter your Designation' value={designation} onChange={handleChange} />
          <br /><br />
          <label htmlFor="phone">Phone  </label>
          <br />
          <input type="text" name="phone" id="phone" placeholder='Enter your name' value={phone} onChange={handleChange} />
          <br /><br />
          <label htmlFor="email">Email  </label>
          <br />
          <input type="email" name="email" id="email" placeholder='Enter your email' value={email} onChange={handleChange} />
          <br /><br />
          <label htmlFor="dob">DOB  </label>
          <br />
          <input type="date" name="dob" id="dob" placeholder='Enter your date of birth' value={dob} onChange={handleChange} />
          <br /><br />
          <label htmlFor="photo">Photo  </label>
          <br />
          <input type="file" name="photo" id="photo" placeholder='Enter your name' onChange={handleImageChange} />
          <br /><br />
          <input type="submit" value="Create Employee" />
          <br />
        
      </form>
      <ToastContainer />
      <button onClick={() => navigate("/")} id="gotohome">go to home</button>
    </div>
  )
}

export default CreateEmployee