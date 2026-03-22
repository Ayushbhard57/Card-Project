import React from 'react'

const User = (props) => {
  return (
    <div style={{ color: 'white', fontSize: '20px', textAlign: 'center', marginTop: '50px' }}>
      {props.name}
    </div>
  )
}

export default User
