import { useEffect, useState } from "react";

export function Crud() {   //curd is a function name
    const [emp,setUsers]=useState([])
    useEffect(()=>{
        fetch ("http://localhost:8081/all")
        .then(res=>res.json())
            .then(js=>setUsers(js))

    },[])
  return (
    <div className="app">
        <table class="table">
            <thead>
                <tr>
                    <th>empId</th>
                    <th>empFName</th>
                    <th>empLName</th>
                    <th>empemail</th>
                    <th>emprole</th>
                    <th>image</th>
                    <th>Action</th>
                </tr>
            </thead>
     
        <tbody>
            {
                emp.map(u=>(
                    <tr key={u.empId}>
                        <td>{u.empId}</td>
                        <td>{u.empFName}</td>
                        <td>{u.empLName}</td>
                        <td>{u.empemail}</td>
                        <td>{u.emprole}</td>
                        <td>{u.image}</td>
                        <td>{u.Action}</td>
                        <td><button class="primary">Update</button></td>
                        <td><button class="changes">Delete</button></td>
                    </tr>
                ))
            }

        </tbody>
           </table>   
    </div>
  );
}