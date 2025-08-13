import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherSearchComponent } from './components/weatherSearch/weatherSearch.component';
import { SavedLocationsComponent } from './components/savedLocations/savedLocations.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, WeatherSearchComponent, SavedLocationsComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  selectedLocation: string | null = null;
  triggerUpdate: boolean = false;

  onLocationSelected(location: string) {
    this.selectedLocation = location;
  }

  onLocationSaved() {
    this.triggerUpdate = !this.triggerUpdate;
  }
}