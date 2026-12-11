import { Component } from '@angular/core';

@Component({
  selector: 'video-placeholder',
  template: `
    <svg
      aria-hidden="true"
      class="video-placeholder"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 800 450"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vp-bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#0d0d14" />
          <stop offset="100%" stop-color="#12101e" />
        </linearGradient>
        <linearGradient id="vp-accent" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stop-color="#E40035" />
          <stop offset="100%" stop-color="#9717E7" />
        </linearGradient>
      </defs>
      <rect fill="url(#vp-bg)" height="450" width="800" />
      <rect fill="url(#vp-accent)" height="4" width="800" x="0" y="446" />
      <line
        stroke="white"
        stroke-opacity="0.03"
        stroke-width="1"
        x1="0"
        x2="800"
        y1="150"
        y2="150"
      />
      <line
        stroke="white"
        stroke-opacity="0.03"
        stroke-width="1"
        x1="0"
        x2="800"
        y1="300"
        y2="300"
      />
      <circle
        cx="400"
        cy="210"
        fill="white"
        fill-opacity="0.06"
        r="52"
        stroke="white"
        stroke-opacity="0.18"
        stroke-width="1.5"
      />
      <polygon fill="white" fill-opacity="0.55" points="390,188 390,232 434,210" />
    </svg>
  `,
  styles: [
    `
      :host {
        display: contents;
      }
    `,
  ],
})
export class VideoPlaceholder {}
