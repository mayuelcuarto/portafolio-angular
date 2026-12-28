import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'sobre-mi', renderMode: RenderMode.Prerender },
  { path: 'proyectos', renderMode: RenderMode.Prerender },
  { path: 'crear-proyecto', renderMode: RenderMode.Client },
  { path: 'contacto', renderMode: RenderMode.Prerender },
  { path: 'proyecto/:id', renderMode: RenderMode.Server }, // o RenderMode.Client
  { path: 'editar-proyecto/:id', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server }, // o RenderMode.Client si no tienes SSR
];
