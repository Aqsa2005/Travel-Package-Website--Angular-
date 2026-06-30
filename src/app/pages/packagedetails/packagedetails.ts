import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-packagedetails',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packagedetails.html',
  styleUrl: './packagedetails.css'
})
export class Packagedetails implements OnInit {

  package: any;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    this.api.getPackageById(id).subscribe({
      next: (res: any) => {
        this.package = res;

        // Force Angular to update the view
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

}