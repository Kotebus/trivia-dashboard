import React from "react";
import ReactDOM from "react-dom/client";
import {App} from "./App.tsx";

export interface CreateTriviaDashboardOptions {
    appProps?: React.ComponentProps<typeof App>;
}

export const createTriviaDashboard = (
    container: HTMLElement,
    options?: CreateTriviaDashboardOptions,
): void => {
    const root = ReactDOM.createRoot(container);

    root.render(
        <React.StrictMode>
            <App {...options?.appProps}/>
        </React.StrictMode>,
    );
};

