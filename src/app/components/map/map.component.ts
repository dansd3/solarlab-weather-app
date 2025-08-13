import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoogleMapsModule } from '@angular/google-maps';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule, GoogleMapsModule],
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements OnChanges {
  @Input() lat: number = 0;
  @Input() lon: number = 0;

  center: google.maps.LatLngLiteral = { lat: 0, lng: 0 };
  zoom = 10;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['lat'] || changes['lon']) {
      this.center = { lat: this.lat, lng: this.lon };
    }
  }
}