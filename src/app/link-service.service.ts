import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LinkService {
  constructor(private http: HttpClient) {}

  createLink(
    type: string,
    content: string,

    vanityurl: string,
    expires: number | null
  ): Observable<string> {
    const newresource = {
      resource_type: { type: type, content: content },
      vanity: vanityurl,
    };

    let expiringresource;
    if (expires) {
      expiringresource = {
        resource_type: { type: type, content: content },
        vanity: vanityurl,
        expires_in: expires,
      };
    }

    return this.http.post<string>(
      'https://ex01-comp590-140-25sp-anyav.apps.unc.edu/',
      expires ? expiringresource : newresource,

      { responseType: 'text' as 'json' }
    );
  }

  getResources(): Observable<JSON> {
    return this.http.get<JSON>(
      'https://ex01-comp590-140-25sp-anyav.apps.unc.edu/'
    );
  }

  deleteResource(identifier: string) {
    let endpoint: string =
      'https://ex01-comp590-140-25sp-anyav.apps.unc.edu/' + identifier;
    return this.http.delete(endpoint);
  }
}
