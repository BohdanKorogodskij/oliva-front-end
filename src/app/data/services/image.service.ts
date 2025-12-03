import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { FileSaverService } from 'ngx-filesaver';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  // получаю возможнность отправлять запросы на сервер
  http: HttpClient = inject(HttpClient)

  getImage(imageUrl: string): Observable<Blob> {
    return this.http
      .get(imageUrl, {
        headers: new HttpHeaders().set('Access-Control-Allow-Origin', '*'),//Content-Type':'application/json; charset=utf-8',
        // observe: 'response',
        responseType: 'blob'
      });
  }
}
