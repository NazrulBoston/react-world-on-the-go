import { use } from "react";
import Country from "../Country/Country";
import './Countries.css';

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise)
    const countries = countriesData.countries;
    console.log(countries);

    return (
        <div>
            <h2>World countries name with flags {countries.length}</h2>
           <div className="countries"> 
             {
                countries.map(country => <Country country={country}></Country>)
            }
           </div>
        </div>
    );
};

export default Countries;