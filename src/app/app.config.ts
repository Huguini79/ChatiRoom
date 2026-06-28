import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular'

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAuth0({
      domain: "dev-veb434g6f7gej5sn.us.auth0.com",
      clientId: "vHWBpuPHYGbDtFRbHiDzlB47p8MvXVJ7",
      authorizationParams: {
        redirect_uri: window.location.origin,
      },
    })
  ]
};
