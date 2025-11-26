import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { NotFound } from "../../../shared/components/not-found/not-found";
import { CountryInformationComponent } from './country-information.component/country-information.component';

@Component({
  selector: 'app-country-page',
  imports: [NotFound, CountryInformationComponent],
  templateUrl: './country-page.component.html',
})
export class CountryPageComponent {
  countryService = inject(CountryService);
  //
  countryCode = inject(ActivatedRoute).snapshot.params['code'];
  countryResource = rxResource({
    params: () => ({ code: this.countryCode }),
    stream: ({ params }) => {
      return this.countryService.searchByAlphaCode(params.code);
    },
  });
}
