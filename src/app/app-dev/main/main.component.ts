import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
})
export class MainComponent implements OnInit {
  constructor(
    public router: Router,
  ) { }

  ngOnInit(): void { }
  navigate() {
    this.router.navigate(["development/demo"], {
      queryParams: {},
    });
  }
  navigateApi() {
    this.router.navigate(["development/config-api"], {
      queryParams: {},
    });
  }
  navigateScreen() {
    this.router.navigate(["development/config-screen"], {
      queryParams: {},
    });
  }
}
