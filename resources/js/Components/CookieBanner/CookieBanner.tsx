// resources/js/Components/CookieBanner/CookieBanner.tsx
import { useEffect, useState } from 'react';
import { Button } from '@/Components/ui/button';
import { X } from 'lucide-react';
import { T } from '@tolgee/react';

interface CookieBannerProps {
    onAccept: () => void;
    onReject: () => void;
}

export default function CookieBanner({ onAccept, onReject }: CookieBannerProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const hasMadeChoice = localStorage.getItem('cookie_consent_v1');
        const choiceExpiry = localStorage.getItem('cookie_consent_expiry');
        
        // Check if choice has expired (30 days)
        if (choiceExpiry) {
            const expiryDate = new Date(choiceExpiry);
            if (expiryDate < new Date()) {
                localStorage.removeItem('cookie_consent_v1');
                localStorage.removeItem('cookie_consent_expiry');
                setIsVisible(true);
                return;
            }
        }
        
        if (!hasMadeChoice) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        
        localStorage.setItem('cookie_consent_v1', 'accepted');
        localStorage.setItem('cookie_consent_expiry', expiryDate.toISOString());
        setIsVisible(false);
        onAccept();
    };

    const handleReject = () => {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        
        localStorage.setItem('cookie_consent_v1', 'rejected');
        localStorage.setItem('cookie_consent_expiry', expiryDate.toISOString());
        setIsVisible(false);
        onReject();
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-gray-200 shadow-lg">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            <T keyName="cookie_banner_title" />
                        </h3>
                        <p className="text-gray-600">
                            <T keyName="cookie_banner_description" />
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            onClick={handleReject}
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                            <T keyName="reject_all_button" />
                        </Button>
                        <Button
                            onClick={handleAccept}
                            className="bg-primary hover:bg-primary/90"
                        >
                            <T keyName="accept_all_button" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}