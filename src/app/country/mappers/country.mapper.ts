import type { Country } from "../interfaces/country.interface";
import type { RESTCountry } from "../interfaces/rest-countries.interface";
import { map } from 'rxjs';

export class CountryMapper {

  constructor() {}
  //static RestCountry => Country

 static mapRestCountryToCountry(restCountry: RESTCountry): Country {
  return {
    capital: restCountry.capital?.join(', ') ?? 'No Capital',
    cca2: restCountry.cca2,
    flag: restCountry.flag,
    flagSvg: restCountry.flags.svg,
    name: restCountry.translations['spa'].common ?? 'No Spanish Name',
    officialName: restCountry.translations['spa'].official ?? 'No Spanish Name',
    population: restCountry.population,
    region: restCountry.region,
    subregion: restCountry.subregion,
    area: restCountry.area,
    maps: restCountry.maps,
  }
 }

  // static RestCountry[] => Country[]
  static mapRestCountryArrayToCountryArray(restCountries: RESTCountry[]): Country[]{
    return restCountries.map((country) => this.mapRestCountryToCountry(country));
  }
}
