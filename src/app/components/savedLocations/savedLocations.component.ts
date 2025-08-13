import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-saved-locations',
  standalone: true,
  imports: [CommonModule, MatListModule, MatCardModule, MatButtonModule],
  templateUrl: './savedLocations.component.html',
  styleUrls: ['./savedLocations.component.scss']
})
export class SavedLocationsComponent implements OnInit {
  @Output() locationSelected = new EventEmitter<string>();
  @Input() triggerUpdate: boolean = false;
  savedLocations: string[] = [];

  constructor(private storageService: StorageService) {}

  ngOnInit() {
    this.updateLocations();
  }
  ngOnChanges() {
    this.updateLocations();
  }

  updateLocations() {
    this.savedLocations = this.storageService.getSavedLocations();
  }

  selectLocation(location: string) {
    this.locationSelected.emit(location);
  }

  removeLocation(location: string) {
    this.storageService.removeLocation(location);
    this.updateLocations();
  }
}