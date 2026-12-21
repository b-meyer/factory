// PixiJS normally builds shader/uniform sync functions with `new Function`, which the site's CSP
// (script-src 'self', no 'unsafe-eval') blocks. This polyfill installs eval-free versions.
// oxlint-disable-next-line import/no-unassigned-import -- side-effect polyfill
import 'pixi.js/unsafe-eval';
import { createSSGApp } from '@quickwire/qssg';
import { createPinia } from 'pinia';
import { routes } from 'vue-router/auto-routes';
import App from './App.vue';
import './styles/main.css';

export const createApp = createSSGApp(
  App,
  {
    routes,
    scrollBehavior(_to, _from, savedPosition) {
      if (savedPosition) return savedPosition;
      return { top: 0 };
    },
  },
  ({ app }) => {
    app.use(createPinia());
  },
);
