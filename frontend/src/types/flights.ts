export interface flights {
    id: string;
    callsign: string;
    origin: string;
    destination: string;
    status: 'Coming' | 'Landed' | 'Scheduled'; 
}
 
 