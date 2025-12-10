import React from 'react'
import CountryFlags from '../comp/CountrFlag'

const Home = ({filteredCountries}) => {
  return (
    <div>
      <CountryFlags countries={filteredCountries} />
    </div>
  )
}

export default Home