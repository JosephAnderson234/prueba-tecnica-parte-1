import { NotificationData } from "../notification/NotificationData";

export interface NotificationContextProps {
    showNotification: (data: NotificationData) => void;
    hideNotification: () => void;
}