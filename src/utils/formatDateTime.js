export const formatDateTime = (date = new Date()) => {
  const day = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
  }).format(date);

  const dayNumber = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
  }).format(date);

  const month = new Intl.DateTimeFormat("en-US", {
    month: "long",
  }).format(date);

  const year = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
  }).format(date);

  const time = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return `${day}, ${dayNumber} ${month} ${year} • ${time}`;
};
