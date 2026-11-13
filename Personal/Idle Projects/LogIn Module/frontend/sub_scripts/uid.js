export function generateUID(){
    const now = new Date();
    const userTimeZone = 'Asia/Kolkata'; // Uses IST even if run on a UTC server

    const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: userTimeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
    });

    const parts = Object.fromEntries(
        formatter.formatToParts(now).map(({ type, value }) => [type, value])
    );
    const hours = parts.hour === '24' ? '00' : parts.hour;

    const UID_STAMP = `${parts.year}${parts.month}${parts.day}${hours}${parts.minute}${parts.second}`;
    return UID_STAMP;
}