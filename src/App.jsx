import React from 'react';
import Cards from './components/Cards.jsx'

const App = () => {

  const jobOpenings = [
  {
    id: 1,
    company: "Amazon",
    status: "Looking for Job",
    role: "Senior UI/UX Designer",
    type: "Part Time",
    level: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India",
    image:"imgs.search.brave.com/UK2eInEP5lpu78FXGAeZSGNJsnzId8tLxHgDv5P60_E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Q0Lzlm/L2EzL2Q0OWZhMzUy/M2M4NGJlZjc2NmI0/YjJiZGU4Mjk2ZDIz/LmpwZw",
  },
  {
    id: 2,
    company: "Google",
    status: "Hiring",
    role: "Frontend Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$95/hr",
    location: "Bangalore, India",
    image: "https://logo.clearbit.com/google.com"
  },
  {
    id: 3,
    company: "Microsoft",
    status: "Actively Hiring",
    role: "Backend Developer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$110/hr",
    location: "Hyderabad, India",
    image: "https://logo.clearbit.com/microsoft.com"
  },
  {
    id: 4,
    company: "Netflix",
    status: "Urgent Hiring",
    role: "React Developer",
    type: "Remote",
    level: "Mid Level",
    salary: "$105/hr",
    location: "Remote",
    image: "https://logo.clearbit.com/netflix.com"
  },
  {
    id: 5,
    company: "Adobe",
    status: "Open Positions",
    role: "Product Designer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$100/hr",
    location: "Pune, India",
    image: "https://logo.clearbit.com/adobe.com"
  },
  {
    id: 6,
    company: "Spotify",
    status: "Hiring Now",
    role: "UI Designer",
    type: "Contract",
    level: "Junior Level",
    salary: "$70/hr",
    location: "Delhi, India",
    image: "https://logo.clearbit.com/spotify.com"
  },
  {
    id: 7,
    company: "Meta",
    status: "Open Roles",
    role: "Full Stack Developer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$130/hr",
    location: "Bangalore, India",
    image: "https://logo.clearbit.com/meta.com"
  },
  {
    id: 8,
    company: "Apple",
    status: "Hiring",
    role: "iOS Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$125/hr",
    location: "Chennai, India",
    image: "https://logo.clearbit.com/apple.com"
  },
  {
    id: 9,
    company: "Tesla",
    status: "Vacancies Available",
    role: "Software Engineer",
    type: "Remote",
    level: "Senior Level",
    salary: "$140/hr",
    location: "Remote",
    image: "https://logo.clearbit.com/tesla.com"
  },
  {
    id: 10,
    company: "Airbnb",
    status: "Apply Today",
    role: "UX Researcher",
    type: "Internship",
    level: "Entry Level",
    salary: "$50/hr",
    location: "Goa, India",
    image: "https://logo.clearbit.com/airbnb.com"
  }
];

  return(
    <div className='parent'>
     {jobOpenings.map(function(job){
      return <Cards  key={job.id} job={job} />
     })}
    </div>
  )
}

export default App;
