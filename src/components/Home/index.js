import {Component} from 'react'

import Loader from 'react-loader-spinner'

import TeamCard from '../TeamCard'

import './index.css'

class Home extends Component {
  state = {teamsList: [], isLoading: true}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()

    const updated = data.teams.map(each => ({
      id: each.id,
      name: each.name,
      teamImageUrl: each.team_image_url,
    }))

    this.setState({teamsList: updated, isLoading: false})
  }

  render() {
    const {teamsList, isLoading} = this.state
    return isLoading ? (
      <div data-testid="loader">
        <Loader type="Oval" color="#ffffff" height={50} width={50} />
      </div>
    ) : (
      <div className="main" data-testid="loader">
        <div className="home-cont">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png "
            alt="ipl logo"
            className="image"
          />
          <h1>IPL Dashboard</h1>
        </div>
        <ul className="ul-style">
          {teamsList.map(each => (
            <TeamCard teamdetails={each} key={each.id} />
          ))}
        </ul>
      </div>
    )
  }
}
export default Home
