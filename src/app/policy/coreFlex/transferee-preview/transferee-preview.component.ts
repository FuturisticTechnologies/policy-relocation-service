import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common'

@Component({
  selector: 'app-transferee-preview',
  templateUrl: './transferee-preview.component.html',
  styleUrls: ['./transferee-preview.component.css']
})
export class TransfereePreviewComponent implements OnInit {

  constructor(private location: Location) { }

  ngOnInit(): void {
  }

  back(): void {
    this.location.back()
  }

}
