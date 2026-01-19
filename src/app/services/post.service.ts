import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private _http: HttpClient) { }
  BASE_URL: string = environment.BASE_URL
  POST_URL: string = `${this.BASE_URL}/blog.json`

  fetchALlPost() {
    return this._http.get(this.POST_URL)
  }

}
