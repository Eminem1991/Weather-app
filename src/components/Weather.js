import React from 'react'

const Weather = (props) => (
  <div className="infoWeath">
    {props.city && (
      <div>
        <p>
          Местоположение: {props.city}, {props.country}
        </p>
        <p>Температура: {props.temp}</p>
        <p>Давление: {props.pressure}</p>
        <p>Заход солнца: {props.sunset}</p>
      </div>
    )}
    <div className="error">
      <p>{props.error}</p>
    </div>
  </div>
)

export default Weather
