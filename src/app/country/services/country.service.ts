import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import type { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { Region } from '../pages/by-region-page/by-region-page.component';

const BASE_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  searchByCapital(query: string): Observable<Country[]> {
    query = query.trim().toLowerCase();

    if (this.queryCacheCapital.has(query)) {
      return of(this.queryCacheCapital.get(query) ?? []);
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(`${BASE_URL}/capital/${query}`).pipe(
      map((response) => CountryMapper.mapRestCountryArrayToCountryArray(response)),
      tap((countries) => this.queryCacheCapital.set(query, countries)),
      //delay(2000),
      catchError((err) => {
        console.log('Error Fetching', err);
        return throwError(() => new Error(`No se puedo obtener paises con esa capital: ${query}`));
      })
    );
  }

  searchByCountry(query: string) {
    if (this.queryCacheCapital.has(query)) {
      return of(this.queryCacheCountry.get(query) ?? []);
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(`${BASE_URL}/translation/${query}`).pipe(
      map((response) => CountryMapper.mapRestCountryArrayToCountryArray(response)),
      delay(2000),
      tap((countries) => this.queryCacheCountry.set(query, countries)),
      catchError((error) => {
        console.log('Error Fetching ', error);
        return throwError(() => new Error(`No se puedo obtener paises con este nombre: ${query}`));
      })
    );
  }

  searchByAlphaCode(code: string) {
    return this.http.get<RESTCountry[]>(`${BASE_URL}/alpha/${code}`).pipe(
      map((response) => CountryMapper.mapRestCountryArrayToCountryArray(response)),
      map((countries) => countries.at(0)),
      catchError((error) => {
        console.log('Error Fetching ', error);
        return throwError(() => new Error(`No se puedo obtener paises con este code: ${code}`));
      })
    );
  }

  searchByRegion(region: Region) {
    if (this.queryCacheRegion.has(region)) {
      return of(this.queryCacheRegion.get(region) ?? []);
    }

    console.log(`Llegando al servidor por ${region}`);

    return this.http.get<RESTCountry[]>(`${BASE_URL}/region/${region}`).pipe(
      map((response) => CountryMapper.mapRestCountryArrayToCountryArray(response)),
      tap((countries) => this.queryCacheRegion.set(region, countries)),
      catchError((error) => {
        console.log('Error Fetching ', error);
        return throwError(() => new Error(`No se puedo obtener paises con esta region: ${region}`));
      })
    );
  }
}
