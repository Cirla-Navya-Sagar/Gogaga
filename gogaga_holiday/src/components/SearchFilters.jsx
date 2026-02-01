import {FaStar,FaSearch} from "react-icons/fa"
const SearchFilters=()=>
{
    return(
        <div className="filters">
            <div className="filter-row">
                <div className="filter-item">
                    <label>Destination</label>
                    <input type="text" placeholder="City" />
                </div>

                <div className="filter-item">
                    <label>Trip start date</label>
                    <input type='date'></input>
                </div>

                <div className="filter-item">
                    <label>No. of Passengers</label>
                    <select>
                        <option>1 adult</option>
                        <option>2 adult</option>
                        <option>2 adult, 1 child</option>
                        <option>2 adult, 2 children</option>
                    </select>
                </div>

                <div>
                    <button className="search-btn"><FaSearch/></button>
                </div>
            </div>

            <div className="filter-row">
                <div className="filter-item">
                    <label>Hotel Standard</label>
                    <div className="stars">
                        <button>3<FaStar/></button>
                        <button>4<FaStar/></button>
                        <button>5<FaStar/></button>
                    </div>
                </div>

                <div className="addons">
                    <label><input type="checkbox" />Add Lunch</label>
                    <label><input type="checkbox" />Add Dinner</label>
                </div>
            </div>

        </div>
    )
}

export default SearchFilters