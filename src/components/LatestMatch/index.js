import './index.css'

const LatestMatch = props => {
  const {details} = props
  const {
    competingTeam,
    competingLogo,
    date,
    firstInnings,
    secondInnings,
    man,

    result,
    umpires,
    venue,
  } = details
  return (
    <div className="total">
      <div className="left">
        <p>{competingTeam}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
      </div>
      <div className="center">
        <img
          src={competingLogo}
          alt={`latest match ${competingTeam}`}
          className="team-img"
        />
      </div>
      <div className="right">
        <p>First Innings</p>
        <p>{firstInnings}</p>
        <p>Second Innings</p>
        <p>{secondInnings}</p>
        <p>Man Of The Match</p>
        <p>{man}</p>
        <p>Umpires</p>
        <p>{umpires}</p>
      </div>
    </div>
  )
}
export default LatestMatch
