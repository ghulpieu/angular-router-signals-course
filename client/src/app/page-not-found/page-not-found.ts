import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'about',
  templateUrl: './page-not-found.html',
  styleUrls: ['./page-not-found.scss'],
  imports: [RouterLink, NgOptimizedImage],
})
export class PageNotFound {}
