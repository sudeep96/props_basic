import React from 'react';
import { Save } from 'lucide-react';

const Cards = ({job}) => {
  return (
     <div className="card">
        <div className="top">
          <img src={job.image} alt={job.company} />
          <button> save <Save size={18}color='black' /></button>
        </div>
        <div className="center">
          <h3>{job.company} <span>looking for job</span></h3>
          <h2>{job.role}</h2>
          <div className="tag">
            <h4>{job.type}</h4>
            <h4>{job.level}</h4>
          </div>
        </div>
        <div className="bottom">
            <div>
              <h3>{job.salary}</h3>
              <p>{job.location}</p>
            </div>
            <div>
              <button>Apply Now</button>
            </div>
        </div>
      </div>
  )
}

export default Cards
