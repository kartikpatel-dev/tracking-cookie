// resources/js/app.tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { TolgeeProvider } from "@tolgee/react";
import { tolgee } from "./tolgee"; 

createInertiaApp({
    title: (title) => `${title} - Your App`,
    resolve: (name) => resolvePageComponent(
        `./Pages/${name}.tsx`,
        import.meta.glob('./Pages/**/*.tsx')
    ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        //root.render(<App {...props} />);
        root.render(
        <React.StrictMode>
            <TolgeeProvider tolgee={tolgee} fallback={<div>Loading…</div>}>
            <App {...props} />
            </TolgeeProvider>
        </React.StrictMode>
        );
    },
});