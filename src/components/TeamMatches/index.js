import {Component} from 'react'

import './index.css'

import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'

import MatchCard from '../MatchCard'

class TeamMatches extends Component {
  state = {teamsList: {}, isLoading: true, matchCard: []}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    console.log(data)
    const updated = {
      id: data.latest_match_details.id,
      banner: data.team_banner_url,
      competingTeam: data.latest_match_details.competing_team,
      competingLogo: data.latest_match_details.competing_team_logo,
      date: data.latest_match_details.date,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      man: data.latest_match_details.man_of_the_match,
      status: data.latest_match_details.match_status,
      result: data.latest_match_details.result,
      umpires: data.latest_match_details.umpires,
      venue: data.latest_match_details.venue,
    }
    const updatedList = data.recent_matches.map(each => ({
      id: each.id,
      competeTeam: each.competing_team,
      competeLogo: each.competing_team_logo,
      first: each.first_innings,
      result: each.result,
      status: each.match_status,
    }))
    console.log(updatedList)

    this.setState({
      teamsList: updated,
      isLoading: false,
      matchCard: updatedList,
    })
  }

  render() {
    const {isLoading, teamsList, matchCard} = this.state
    const {banner} = teamsList

    return isLoading ? (
      <div data-testid="loader">
        <Loader type="Oval" color="#ffffff" height={50} width={50} />
      </div>
    ) : (
      <div className="team-single">
        <img src={banner} alt="team banner" className="banner-image" />
        <div className="">
          <p>Latest Matches</p>

          <LatestMatch details={teamsList} />
        </div>
        <div className="">
          <ul className="ul-style">
            {matchCard.map(each => (
              <MatchCard details={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default TeamMatches
