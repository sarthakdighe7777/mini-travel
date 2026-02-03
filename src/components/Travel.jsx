import React from 'react'

const Travel = ({ travel }) => {
  return (
    <div className="card" style={{ width: '18rem' }}>
      <img src={travel.image} class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 className="card-title">{travel.name}</h5>
        <p className="card-text ">{travel.info.slice(0, 100)}....</p>
        <h5>Price : {travel.price}</h5>
        <a href="#" class="btn btn-primary">Book Now</a>
      </div>
    </div>
  )
}
export default Travel