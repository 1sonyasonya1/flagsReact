import Input from "../Input/Input";
import Select from "../Select/Select";
import "./Filters.css"

function Filters({ searchQuery, setSearchQuery, selectedRegion, setSelectedRegion }) {
    return (
        <div className="searchbox">
            <Input
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />
            <Select
                selectedRegion={selectedRegion}
                setSelectedRegion={setSelectedRegion}
            />
        </div>
    )
}

export default Filters