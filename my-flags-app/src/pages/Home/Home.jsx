import Filters from '../../components/Filters/Filters'
import Cards from '../../components/Cards/Cards'
import countries from '../../../data.json'
import { useState } from 'react'

function Home() {
    const [selectedRegion, setSelectedRegion] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    let visibleCountries;
    if (!selectedRegion) {
        visibleCountries = countries;
    } else {
        visibleCountries = countries.filter((country) => country.region === selectedRegion)
    }
    if (searchQuery) {
        visibleCountries = visibleCountries.filter((country) =>
            country.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
    }
    return (
        <>
            <Filters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedRegion={selectedRegion}
                setSelectedRegion={setSelectedRegion}
            />
            <Cards countries={visibleCountries} />
        </>
    )
}

export default Home