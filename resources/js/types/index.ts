// resources/js/types/index.ts
export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    created_at: string;
    updated_at: string;
}

export interface TrackingCode {
    id: number;
    user_id: number;
    name: string;
    script: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

// Base page props that every page has
export interface PageProps {
    auth: {
        user: User;
    };
    flash?: {
        success?: string;
        error?: string;
        warning?: string;
        info?: string;
    };
    [key: string]: unknown; // This index signature allows additional props
}

export interface SharedPageProps {
    auth: {
        user: User;
    };
    flash?: {
        success?: string;
        error?: string;
        warning?: string;
        info?: string;
    };
}

// Type for usePage hook
export type UsePageProps<T = Record<string, unknown>> = {
    props: PageProps & T;
};

export type Page<T = Record<string, unknown>> = {
    props: T & SharedPageProps;
};

// Helper type for page components
export type InertiaPage<T = Record<string, unknown>> = React.FC<PageProps & T>;