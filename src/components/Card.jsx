import React from 'react'
import { CiBookmark } from "react-icons/ci";

const Card = (props) => {
  const {
    company = "Amazon",
    postedAgo = "5 days ago",
    role = "Frontend Developer",
    salary = "$50/hr",
    location = "Mumbai, India",
    logo = "https://via.placeholder.com/40",
    tag1 = "Part Time",
    tag2 = "Full Time",
  } = props

  return (
    <div className="card">
      <div>
        <div className="top">
          <img src={logo} alt={`${company} logo`} />
          <div className="top-actions">
            <button>Save</button>
            <button className="bookmark-btn">
              <CiBookmark size={20} color="#ffd700" />
            </button>
          </div>
        </div>

        <div className="center">
          <h3>{company} <span>{postedAgo}</span></h3>
          <h2>{role}</h2>
        </div>
      </div>

      <div className='tag'>
        <h4>{tag1}</h4>
        <h4>{tag2}</h4>
      </div>

      <div className="bottom">
        <div>
          <h3>{salary}</h3>
          <p>{location}</p>
        </div>
        <button>Apply Here</button>
      </div>
    </div>
  )
}

export default Card
