import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';
import { Card } from '../../components/card/card';

@Component({
  selector: 'app-package',
  standalone: true,
  imports: [CommonModule, Card],
  templateUrl: './package.html',
  styleUrl: './package.css',
})
export class Package implements OnInit {

  packages: any[] = [];

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.api.getAllPackages().subscribe({
      next: (res: any) => {
        this.packages = res;
        this.cdr.detectChanges();   // Detect changes after data loads
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

}