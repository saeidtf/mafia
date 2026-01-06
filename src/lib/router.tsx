import { createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { RootComponent } from '../routes/__root';
import { IndexComponent } from '../routes/index';
import { SelectRolesComponent } from '../routes/select-roles';
import { DashboardComponent } from '../routes/dashboard';
import { NightComponent } from '../routes/night';
import { DayComponent } from '../routes/day';
import { PlayersComponent } from '../routes/players';
import { LogsComponent } from '../routes/logs';
import { GameOverComponent } from '../routes/game-over';
import { RevealRolesComponent } from '../routes/reveal-roles';
import { SettingsComponent } from '../routes/settings';

const rootRoute = createRootRoute({
  component: RootComponent,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexComponent,
});

const selectRolesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/select-roles',
  component: SelectRolesComponent,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: DashboardComponent,
});

const nightRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/night',
  component: NightComponent,
});

const dayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/day',
  component: DayComponent,
});

const playersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/players',
  component: PlayersComponent,
});

const logsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/logs',
  component: LogsComponent,
});

const gameOverRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/game-over',
  component: GameOverComponent,
});

const revealRolesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reveal-roles',
  component: RevealRolesComponent,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsComponent,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  selectRolesRoute,
  revealRolesRoute,
  dashboardRoute,
  nightRoute,
  dayRoute,
  playersRoute,
  logsRoute,
  gameOverRoute,
  settingsRoute,
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

