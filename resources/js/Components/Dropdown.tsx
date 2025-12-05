// resources/js/Components/Dropdown.tsx
import { ReactNode, useState, useRef, useEffect } from 'react';
import { Link } from '@inertiajs/react';

interface DropdownProps {
    children: ReactNode;
}

interface DropdownTriggerProps {
    children: ReactNode;
}

interface DropdownContentProps {
    align?: 'left' | 'right';
    width?: string;
    contentClasses?: string;
    children: ReactNode;
}

interface DropdownLinkProps {
    href: string;
    method?: string;
    as?: string;
    children: ReactNode;
}

const Dropdown = ({ children }: DropdownProps) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            {children}
        </div>
    );
};

const Trigger = ({ children }: DropdownTriggerProps) => {
    return <>{children}</>;
};

const Content = ({ align = 'right', width = '48', contentClasses = 'py-1 bg-white', children }: DropdownContentProps) => {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    let alignmentClasses = 'origin-top-right right-0';
    if (align === 'left') {
        alignmentClasses = 'origin-top-left left-0';
    }

    let widthClass = 'w-48';
    if (width === '48') {
        widthClass = 'w-48';
    }

    return (
        <div className="relative" ref={triggerRef}>
            <div onClick={() => setOpen(!open)}>
                {children}
            </div>

            {open && (
                <div
                    className={`absolute z-50 mt-2 rounded-md shadow-lg ${alignmentClasses} ${widthClass}`}
                    onClick={() => setOpen(false)}
                >
                    <div className={`rounded-md ring-1 ring-black ring-opacity-5 ${contentClasses}`}>
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
};

const LinkItem = ({ href, method = 'get', as = 'a', children }: DropdownLinkProps) => {
    return (
        <Link
            href={href}
            method={method}
            as={as}
            className="block w-full px-4 py-2 text-left text-sm leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out"
        >
            {children}
        </Link>
    );
};

Dropdown.Trigger = Trigger;
Dropdown.Content = Content;
Dropdown.Link = LinkItem;

export { Dropdown };