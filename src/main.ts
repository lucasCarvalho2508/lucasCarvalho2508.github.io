import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { removerPreload } from './app/preload';

bootstrapApplication(App, appConfig)
  .then(() => removerPreload())
  .catch((err) => {
    console.error(err);
    removerPreload();
  });
