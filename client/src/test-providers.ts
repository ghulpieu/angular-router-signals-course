import { PRECONNECT_CHECK_BLOCKLIST } from '@angular/common';
import { EnvironmentProviders, Provider } from '@angular/core';

const testProviders: (Provider | EnvironmentProviders)[] = [
  {
    provide: PRECONNECT_CHECK_BLOCKLIST,
    useValue: [
      'http://example.com',
      'https://example.com',
      'https://d3vigmphadbn9b.cloudfront.net',
    ],
    multi: true,
  },
];

export default testProviders;
