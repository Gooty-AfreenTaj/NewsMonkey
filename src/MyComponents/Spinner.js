import React, { Component } from 'react'
import loader from './loader.gif';

export class Spinner extends Component {
  render() {
    return (
      <div className="d-flex justify-content-center align-items-center my-3">
        <img  src={loader} alt="loading" />
      </div>
    )
  }
}

export default Spinner
