import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../environments/environments';

@Injectable({
    providedIn: 'root'
})
export class WeatherService {
  private openWeatherKey = environment.openWeatherKey;
  private daDataToken = environment.dadataToken;
  private weatherUrl = 'https://api.openweathermap.org/data/2.5/weather';
  private suggestionsUrl = 'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address';

  constructor(private http: HttpClient) { }

  getCitySuggestions(query: string): Observable<any[]> {
  if (!query) return of([]);

  const headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Token ${this.daDataToken}`
  });

  const body = { query };

  return this.http.post<any>(this.suggestionsUrl, body, { headers }).pipe(
    map(response => response.suggestions || []),
    catchError(() => of([]))
  );
}


  getWeatherByCoordinates(lat: string, lon: string): Observable<any> {
    const params = { lat, lon, appid: this.openWeatherKey, units: 'metric' };
    return this.http.get<any>(this.weatherUrl, { params }).pipe(
      catchError(() => {
        throw new Error('Weather data not found');
      })
    );
  }
}