// resources/js/types/index.ts
export interface TrackingCode {
    id: number;
    user_id: number;
    name: string;
    script_code: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}