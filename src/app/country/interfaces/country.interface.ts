export interface Country {
  cca2: string;
  flag: string;
  flagSvg: string;
  name: string;
  capital: string;
  population: number;
  officialName: string;
  region: string;
  subregion: string;
  area: number;
  maps: MapsInfo;
}

interface MapsInfo {
  googleMaps: string;
  openStreetMaps: string;
}
