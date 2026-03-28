import React from 'react'
import Info from './components/Info'
import Form from './components/form'
import Weather from './components/Weather'

const API_KEY = '0cbd4190ac515bdc3bf748ab310007d5'

class App extends React.Component {
  state = {
    temp: undefined,
    city: undefined,
    country: undefined,
    sunrise: undefined,
    sunset: undefined,
    error: undefined,
    hideField: false,
  }

  hideFieldMethod = () => {
    this.setState({
      hideField: !this.state.hideField,
    })
  }

  gettingWeather = async (e) => {
    e.preventDefault()
    let city = e.target.elements.city.value

    if (city) {
      const api_url = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      )
      const data = await api_url.json()
      if (data.cod !== 200) {
        this.setState({
          error: 'Город не найден',
          temp: undefined,
          city: undefined,
          country: undefined,
          pressure: undefined,
          sunset: undefined,
        })
        return
      }

      let sunset = data.sys.sunset
      let date = new Date()
      date.setTime(sunset * 1000)
      let sunset_date =
        date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds()

      this.setState({
        temp: data.main.temp,
        city: data.name,
        country: data.sys.country,
        pressure: data.main.pressure,
        sunset: sunset_date,
        error: undefined,
      })
    } else {
      this.state({
        temp: undefined,
        city: undefined,
        country: undefined,
        sunrise: undefined,
        sunset: undefined,
        error: 'Введите названия города',
      })
    }
  }
  render() {
    return (
      <div className="wrapper">
        <div className="main">
          <div className="container">
            <div className="row">
              <div className="col-sm-5 info">
                <Info />
              </div>
              <div className="col-sm-7 form">
                <Form
                  weatherMethod={this.gettingWeather}
                  hideField={this.state.hideField}
                  hideFieldMethod={this.hideFieldMethod}
                />
                <Weather
                  temp={this.state.temp}
                  city={this.state.city}
                  country={this.state.country}
                  pressure={this.state.pressure}
                  sunset={this.state.sunset}
                  error={this.state.error}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default App
