import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CountrySearchComponent } from "../../components/country-search/country-search.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [CountrySearchComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  search = linkedSignal<string>(() => this.queryParam);

  // getting data using rxResources with observables
    countryResource = rxResource({
    params: () => ({search: this.search()}),
    stream: ({params}) => {
      if(!params.search) return of([]);
      this.router.navigate(['/country/by-capital'], {
        queryParams: {
          query: params.search
        }
      });
      return this.countryService.searchByCapital(params.search);
    }
  });

  // getting data using signals with resources with promises
/*
  countryResource = resource({
    params: () => ({search: this.search()}),
    loader: async ({params}) => {
      if(!params.search) return [];
      return await firstValueFrom(this.countryService.searchByCapital(params.search));
    }
  });*/

// getting data with signals through service (without resources)
/*
  isLoading = signal(false);
  isError = signal<string|null>(null);
  countries = signal<Country[]>([]);

  onSearch(value: string){
    if(this.isLoading()) return;
    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchByCapital(value).subscribe({
      next: (countries) => {
          this.isLoading.set(false);
          this.countries.set(countries);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.countries.set([]);
        this.isError.set(err);
      },
    });
  }

  */
}
