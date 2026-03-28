import React from 'react'

const Form = (props) => (
  <form onSubmit={props.weatherMethod}>
    {!props.hideField && (
      <input
        type="text"
        name="city"
        placeholder="Город"
      />
    )}
    <br />
    <input
      onClick={props.hideFieldMethod}
      type="checkbox"
      name="hide"
    />{' '}
    Скрыть поле
    <br />
    <button>Получить погоду</button>
  </form>
)

export default Form
