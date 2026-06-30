import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) {}

  getAllPackages() {
    return this.http.get<any>('/db.json').pipe(
      map(data => data.packages)
    );
  }

  getPackageById(id: any) {
    return this.http.get<any>('/db.json').pipe(
      map(data => data.packages.find((p: any) => p.id == id))
    );
  }
}