import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private storageKey = 'savedLocations';

  getSavedLocations(): string[] {
    const locations = localStorage.getItem(this.storageKey);
    return locations ? JSON.parse(locations) : [];
  }

  saveLocation(location: string) {
    const locations = this.getSavedLocations();
    if (!locations.includes(location)) {
      locations.push(location);
      localStorage.setItem(this.storageKey, JSON.stringify(locations));
    }
  }

  removeLocation(location: string) {
    let locations = this.getSavedLocations();
    locations = locations.filter(loc => loc !== location);
    localStorage.setItem(this.storageKey, JSON.stringify(locations));
  }
}