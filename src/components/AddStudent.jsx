import { useState } from "react";
 import "./AddStudent.css";

export default function AddStudent() {
  const [form, setForm] = useState({ name: "", age: "", course: "", email: "" });
  const [students, setStudents] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!form.name) newErrors.name = "Name required";
    if (!form.age) newErrors.age = "Age required";
    if (!form.course) newErrors.course = "Course required";
    if (!form.email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setStudents([...students, form]);
      setForm({ name: "", age: "", course: "", email: "" });
    }
  };

  return (
    <>
      <h1 className="clah1">Add New Student</h1>
      <form onSubmit={handleSubmit}>
        <section className="div11">
        <label>Name</label><br/>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        {errors.name && <p>{errors.name}</p>} <br />
       

        <label>Age</label><br/>
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
        {errors.age && <p>{errors.age}</p>}<br />
        

        <label>Course</label><br/>
        <input name="course" placeholder="Course" value={form.course} onChange={handleChange} />
        {errors.course && <p>{errors.course}</p>}<br />
        

        <label>Email</label><br/>
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        {errors.email && <p>{errors.email}</p>}<br />
        </section>

        <button type="submit">Add Student</button>
      </form>
            <div className="clalist">
      <h2>Students List</h2>
      <ul>
        {students.map((s, i) => (
          <li key={i}> 
          <h3>student {s.name} details </h3><br></br>
           <b>name:  </b>  {s.name} <br></br>
             <b> age:  </b>   {s.age} <br></br> 
              <b> course:  </b>   {s.course} <br></br> 
               <b> email:  </b>   {s.email}
          </li>
        ))}
      </ul>
            </div>
    </>
  );
}




