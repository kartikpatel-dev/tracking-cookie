// resources/js/Components/CookieBanner/CookieConsentProvider.tsx
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import CookieBanner from './CookieBanner';

interface CookieConsentContextType {
    hasConsent: boolean | null;
    setConsent: (consent: boolean) => void;
}

const CookieConsentContext = createContext<CookieConsentContextType>({
    hasConsent: null,
    setConsent: () => {},
});

export const useCookieConsent = () => useContext(CookieConsentContext);

interface CookieConsentProviderProps {
    children: ReactNode;
    trackingCodes: Array<{ script: string }>;
}

export default function CookieConsentProvider({ 
    children, 
    trackingCodes 
}: CookieConsentProviderProps) {
    const [hasConsent, setHasConsent] = useState<boolean | null>(null);
    const [shouldLoadScripts, setShouldLoadScripts] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie_consent_v1');
        const expiry = localStorage.getItem('cookie_consent_expiry');
        
        if (consent && expiry) {
            const expiryDate = new Date(expiry);
            if (expiryDate > new Date()) {
                setHasConsent(consent === 'accepted');
                setShouldLoadScripts(consent === 'accepted');
            } else {
                localStorage.removeItem('cookie_consent_v1');
                localStorage.removeItem('cookie_consent_expiry');
            }
        }
    }, []);

    useEffect(() => {
        if (shouldLoadScripts && trackingCodes.length > 0) {
            trackingCodes.forEach(({ script }) => {
                try {
                    // Create and execute the script
                    const scriptElement = document.createElement('script');
                    scriptElement.textContent = script;
                    document.body.appendChild(scriptElement);
                } catch (error) {
                    console.error('Error executing tracking script:', error);
                }
            });
        }
    }, [shouldLoadScripts, trackingCodes]);

    const handleAccept = () => {
        setHasConsent(true);
        setShouldLoadScripts(true);
    };

    const handleReject = () => {
        setHasConsent(false);
        setShouldLoadScripts(false);
    };

    return (
        <CookieConsentContext.Provider value={{ hasConsent, setConsent: setHasConsent }}>
            {children}
            
            {hasConsent === null && (
                <CookieBanner onAccept={handleAccept} onReject={handleReject} />
            )}
        </CookieConsentContext.Provider>
    );
}