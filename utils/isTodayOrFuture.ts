const isTodayOrFuture = (date: Date) => {
    const now = new Date();
    now.setHours(0, 0, 0, 0); // strip time → midnight today

    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);

    return compareDate.getTime() >= now.getTime();
};
export default isTodayOrFuture