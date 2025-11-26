import { Component, signal, inject, linkedSignal } from '@angular/core';
import { CountrySearchComponent } from '../../components/country-search/country-search.component';
import { CountryListComponent } from '../../components/country-list/country-list.component';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'by-country-page',
  imports: [CountrySearchComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',
})
export class ByCountryPageComponent {
  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  search = linkedSignal<string>(() => this.queryParam);

  countryResource = rxResource({
    params: () => ({ search: this.search() }),
    stream: ({ params }) => {
      if (!params.search) return of([]);

      this.router.navigate(['/country/by-country'], {
        queryParams: {
          query: params.search
        }
      });

      return this.countryService.searchByCountry(params.search);
    },
  });
}
