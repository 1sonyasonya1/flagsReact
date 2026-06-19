import './Select.css'
import { useState } from 'react';

function Select({ selectedRegion, setSelectedRegion }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="select" >
            <div className={isOpen ? 'select__default open' : 'select__default'} onClick={() => setIsOpen(!isOpen)}>
                <div className="select_text">Filter by Region</div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </div>
            <ul className={isOpen ? 'select__options open' : 'select__options'}>
                <li
                    onClick={() => {
                        setSelectedRegion('')
                        setIsOpen(false)
                    }}>All Regions</li>
                <li
                    className={selectedRegion === 'Africa' ? 'active' : ''}
                    onClick={() => {
                        setSelectedRegion('Africa')
                        setIsOpen(false)
                    }}>Africa</li>
                <li
                    className={selectedRegion === 'Americas' ? 'active' : ''}
                    onClick={() => {
                        setSelectedRegion('Americas')
                        setIsOpen(false)
                    }}>Americas</li>
                <li
                    className={selectedRegion === 'Asia' ? 'active' : ''}
                    onClick={() => {
                        setSelectedRegion('Asia')
                        setIsOpen(false)
                    }}>Asia</li>
                <li
                    className={selectedRegion === 'Europe' ? 'active' : ''}
                    onClick={() => {
                        setSelectedRegion('Europe')
                        setIsOpen(false)
                    }}>Europe</li>
                <li
                    className={selectedRegion === 'Oceania' ? 'active' : ''}
                    onClick={() => {
                        setSelectedRegion('Oceania')
                        setIsOpen(false)
                    }}>Oceania</li>
            </ul>
        </div>
    )
}

export default Select