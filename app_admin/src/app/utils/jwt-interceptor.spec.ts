import { TestBed } from '@angular/core/testing';
import { JwtInterceptor } from './jwt-interceptor';
import { Authentication } from '../services/authentication';

describe('JwtInterceptor', () => {
  it('should be created', () => {
    const authStub = {
      isLoggedIn: () => false,
      getToken: () => '',
    } as unknown as Authentication;

    const interceptor = new JwtInterceptor(authStub);
    expect(interceptor).toBeTruthy();
  });
});
