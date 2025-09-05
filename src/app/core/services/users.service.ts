import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _http: HttpClient) { }

  getUser = () => {
    return this._http.get<any>(`https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json`)
  }
}
