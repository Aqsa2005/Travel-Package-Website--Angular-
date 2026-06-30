import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) {}

  getAllPackages() {
  return this.http.get('http://localhost:3000/packages');
}
getPackageById(id: any) {
    return this.http.get(`http://localhost:3000/packages/${id}`);
  }
}
