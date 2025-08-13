import { Component, Input, OnChanges, SimpleChanges, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { switchMap } from 'rxjs/operators';
import { WeatherService } from '../../services/weather.service';
import { StorageService } from '../../services/storage.service';
import { MapComponent } from '../map/map.component';

@Component({
  selector: 'app-weather-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MapComponent
  ],
  templateUrl: './weatherSearch.component.html',
  styleUrls: ['./weatherSearch.component.scss']
})
export class WeatherSearchComponent implements OnChanges {
  @Input() selectedLocation: string | null = null;
  @Output() locationSaved = new EventEmitter<void>();

  searchForm = new FormGroup({
    city: new FormControl('')
  });
  suggestions: any[] = [];
  weatherData: any = null;
  errorMessage: string | null = null;
  isLoading: boolean = false;
  selectedCoordinates: { lat: string, lon: string } | null = null;

  constructor(
    private weatherService: WeatherService,
    private storageService: StorageService,
    private cdr: ChangeDetectorRef
  ) {
    this.searchForm.get('city')!.valueChanges.pipe(
      switchMap(value => this.weatherService.getCitySuggestions(value || ''))
    ).subscribe({
      next: (suggestions) => {
        this.suggestions = suggestions;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Suggestions error:', err);
        this.suggestions = [];
        this.cdr.markForCheck();
      }
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedLocation'] && this.selectedLocation) {
      this.searchForm.get('city')!.setValue(this.selectedLocation, { emitEvent: false });
      this.selectedCoordinates = null;
      this.cdr.markForCheck();
    }
  }

  onOptionSelected(event: MatAutocompleteSelectedEvent) {
    const selectedValue = event.option.value;
    const selectedSuggestion = this.suggestions.find(s => s.value === selectedValue);
    this.searchForm.get('city')!.setValue(selectedValue, { emitEvent: false });
    this.selectedCoordinates = selectedSuggestion?.data ? {
      lat: selectedSuggestion.data.geo_lat,
      lon: selectedSuggestion.data.geo_lon
    } : null;
    this.cdr.markForCheck();
  }

  getWeather() {
    const city = this.searchForm.get('city')!.value?.trim();
    if (!city) {
      this.errorMessage = 'Please, enter city name.';
      this.weatherData = null;
      this.isLoading = false;
      this.cdr.markForCheck();
      return;
    }

    if (!this.selectedCoordinates || !this.selectedCoordinates.lat || !this.selectedCoordinates.lon) {
      this.errorMessage = 'Please select a city from the suggestions.';
      this.weatherData = null;
      this.isLoading = false;
      this.cdr.markForCheck();
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.weatherData = null;
    this.cdr.markForCheck();

    this.weatherService.getWeatherByCoordinates(this.selectedCoordinates.lat, this.selectedCoordinates.lon).subscribe({
      next: (data) => {
        console.log('Weather data received:', data);
        this.weatherData = data;
        this.errorMessage = null;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Weather error:', err);
        this.errorMessage = 'No weather data available for this location.';
        this.weatherData = null;
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  saveLocation() {
    const city = this.searchForm.get('city')!.value?.trim();
    if (city) {
      this.storageService.saveLocation(city);
      this.locationSaved.emit();
      this.cdr.markForCheck();
    }
  }
}