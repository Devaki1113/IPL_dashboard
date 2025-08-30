import './index.css'

import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {teamdetails} = props
  const {id, name, teamImageUrl} = teamdetails
  return (
    <Link to={`/team-matches/${id}`}>
      <li className="list-style">
        <div className="list-cont">
          <img src={teamImageUrl} alt={name} className="teamImage" />
          <p className="teamName">{name}</p>
        </div>
      </li>
    </Link>
  )
}
export default TeamCard
