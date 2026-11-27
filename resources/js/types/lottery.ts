export interface Participant {
    id: number;
    tnkb: string;
    nama_pemilik: string;
    alamat: string;
    is_winner: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface Prize {
    id: number;
    category: 'utama' | 'hiburan';
    name: string;
    unit: string;
    total_quantity: number;
    remaining_quantity: number;
    order_num: number;
    is_active: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface Winner {
    id: number;
    prize_id: number;
    participant_id: number;
    tnkb: string;
    nama_pemilik: string;
    alamat: string;
    prize_name: string;
    prize_category: string;
    drawn_at: string;
    is_confirmed: boolean;
    notes?: string | null;
    prize?: Prize;
    created_at?: string;
    updated_at?: string;
}

export interface DrawLog {
    id: number;
    action: string;
    payload: Record<string, unknown> | null;
    ip_address?: string | null;
    user_agent?: string | null;
    created_at: string;
}

export interface DrawCandidateResult {
    candidate: Participant;
    prize: Prize;
    sample_pool: Participant[];
    total_eligible: number;
    random_index: number;
    audit_signature: string;
    timestamp: string;
}

export interface OperatorPageProps {
    prizes: Prize[];
    stats: {
        total_participants: number;
        eligible_count: number;
        winner_count: number;
    };
    recentWinners: Winner[];
    recentLogs: DrawLog[];
}

export interface StagePageProps {
    prizes: Prize[];
    confirmedWinners: Winner[];
}

export type BroadcastMessage =
    | { type: 'SELECT_PRIZE'; payload: { prize: Prize }; msgId?: string }
    | { type: 'START_ROLL'; payload: { prize: Prize; candidate: Participant; samplePool: Participant[]; auditSignature?: string }; msgId?: string }
    | { type: 'STOP_ROLL'; payload: { candidate: Participant; prize?: Prize; auditSignature?: string }; msgId?: string }
    | { type: 'CONFIRM_WINNER'; payload: { winner: Winner }; msgId?: string }
    | { type: 'CANCEL_WINNER'; payload: { winnerId: number }; msgId?: string }
    | { type: 'RESET_DISPLAY'; payload?: Record<string, never>; msgId?: string }
    | { type: 'STAGE_PING'; payload: { timestamp: number }; msgId?: string }
    | { type: 'STAGE_PONG'; payload: { isConnected: boolean }; msgId?: string };
