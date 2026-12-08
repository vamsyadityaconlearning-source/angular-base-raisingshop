import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderService } from '../header/header.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
  navigationItems = [
    { label: 'Admin', route: '/products', icon: 'storefront' },
    { label: 'Purchase Product', route: '/', icon: 'shopping_cart' },
    { label: 'Purchase Performance', route: '/purchase-performance', icon: 'analytics' },
    { label: 'Purchase Ice cream', route: '/purchase-ice-cream', icon: 'icecream' }
  ];

  constructor(private router: Router, private headerService: HeaderService) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const currentRoute = event.urlAfterRedirects.split('?')[0];
        const selectedItem = this.navigationItems.find((item) =>
          item.route === '/'
            ? currentRoute === '/'
            : currentRoute === item.route || currentRoute.startsWith(item.route + '/')
        );

        if (selectedItem) {
          this.headerService.headerData = {
            ...this.headerService.headerData,
            title: selectedItem.label,
            icon: selectedItem.icon,
            routeUrl: selectedItem.route
          };
        }
      });
  }

  ngOnInit(): void {
  }

}
