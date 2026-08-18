import React from 'react'

function Employye({employee}) {
  return (
    <div>
      <table className='table w-75 m-auto mt-5 table-bordered table-borderless'>
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>GENDER</th>
            <th>POSITION</th>
            <th>SALARY</th>
          </tr>
        </thead>
        <tbody>
          {
            employee.map((e)=>(
              <tr>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.gender}</td>
                <td>{e.position}</td>
                <td>{e.salary}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default Employye
