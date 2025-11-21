import { Injectable } from '@angular/core';
import { ProductResponse, ProductShows } from '../models/product-shows.model';
import { HttpClient } from '@angular/common/http';

import { map, Observable } from 'rxjs';
import { User } from '../models/users.model';




@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private apiUrl ='https://dummyjson.com/users'

  constructor(private http: HttpClient) { }

  login(email: string, password: string): Observable<User | null> {
    
    return this.http.get<{ users: User[] }>(this.apiUrl, { observe: 'body' }).pipe(
      map(res => {
        const user = res.users.find(u => u.email === email && u.password === password);
        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          return user;
        }
        return null;
      })
    );
  }
 
}
