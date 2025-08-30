import './index.css'

const MatchCard = props => {
  const {details} = props
  const {result, status, competeLogo, competeTeam} = details
  const StatusCheck = status === 'Won' ? 'won' : 'lost'
  return (
    <li className="l-style">
      <div className="deva" data-testid="loader">
        <img
          src={competeLogo}
          alt={`competing team ${competeTeam}`}
          className="lokesh"
        />
        <p>{competeTeam}</p>
        <p>{result}</p>
        <p className={StatusCheck}>{status}</p>
      </div>
    </li>
  )
}
export default MatchCard
