export interface NotificationData {
    message: string;
    type?: "success" | "error" | "info";
    duration?: number; 
}