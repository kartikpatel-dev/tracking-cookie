// resources/js/Components/ResponsiveNavLink.tsx
import { Link, InertiaLinkProps } from '@inertiajs/react';

interface ResponsiveNavLinkProps extends InertiaLinkProps {
    active?: boolean;
    children: React.ReactNode;
}

export default function ResponsiveNavLink({ active = false, children, ...props }: ResponsiveNavLinkProps) {
    return (
        <Link
            {...props}
            className={
                'block pl-3 pr-4 py-2 border-l-4 text-base font-medium focus:outline-none transition duration-150 ease-in-out ' +
                (active
                    ? 'border-primary text-primary bg-primary/10 focus:text-primary/80 focus:bg-primary/10 focus:border-primary/80'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300 focus:text-gray-800 focus:bg-gray-50 focus:border-gray-300')
            }
        >
            {children}
        </Link>
    );
}