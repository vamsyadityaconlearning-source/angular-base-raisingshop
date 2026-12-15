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
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Performance', route: '/purchase-performance', icon: 'analytics' },
    { label: 'Purchase Product', route: '/', icon: 'shopping_cart' },
    { label: 'Purchase Ice cream', route: '/purchase-ice-cream', icon: 'icecream' },
    { label: 'Purchase Bus Tickets', route: '/purchase-bus-ticket', icon: 'directions_bus' },
    { label: 'Purchase Train Tickets', route: '/purchase-train-ticket', icon: 'train' },
    { label: 'Purchase Cruise Tickets', route: '/purchase-cruise-ticket', icon: 'directions_boat' },
    { label: 'Purchase Hotel Bookings', route: '/purchase-hotel-booking', icon: 'hotel' },
    { label: 'Purchase Air Tickets', route: '/purchase-airlines-ticket', icon: 'flight' },
    { label: 'Weather', route: '/weather', icon: 'wb_sunny' }
    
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
