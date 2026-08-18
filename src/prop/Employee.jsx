import React from 'react'

function employee({id, name, gender, position, salary}) {
  return (
    <div>
      <table clas>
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
            <tr>
                <td>{id}</td>
                <td>{name}</td>
                <td>{gender}</td>
                <td>{position}</td>
                <td>{salary}</td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default employee
