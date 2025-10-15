
export const getTimeGap = (startDateTime: number, endDateTime: number): string => {
    const diffMs = endDateTime - startDateTime;
    const diffMinutes = Math.floor(diffMs / 60000); // ms → minutes
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    if (diffMinutes <= 1) return "";
    return `${hours > 0 ? hours + "h " : ""}${minutes}m`;
};

export const getIntermediateGap = (tasks: any[], index: number): string | 0 => {
    if (!tasks || !tasks[index] || !tasks[index + 1]) return 0;

    const diffMs = tasks[index + 1].startDateTime - tasks[index].endDateTime;
    const diffMinutes = Math.round(diffMs / 60000);
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    if (diffMinutes < 15) return 0;

    return `${hours > 0 ? hours + "h " : ""}${minutes}m`;
};

export const parseStartTime = (startDateTime: number): string => {
    const date = new Date(startDateTime);

    let hours = date.getHours();
    let minutes = date.getMinutes();
    const meridian = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours; // 0 → 12
    const minStr = minutes.toString().padStart(2, "0");

    return `${hours}:${minStr} ${meridian}`;
};

export const parseDate = (startDateTime: Date): string => {
    const date = new Date(startDateTime);
    return date.toLocaleDateString();
};

export const stripToMinutes = (d: Date) => {
    const clean = new Date(d);
    clean.setSeconds(0, 0); // remove seconds + ms
    return clean;
};