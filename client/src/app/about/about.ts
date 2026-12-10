import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'about',
  templateUrl: './about.html',
  styleUrls: ['./about.scss'],
  imports: [RouterLink, NgOptimizedImage],
})
export class About {}
