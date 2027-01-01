export function getPasswordStrength(pw: string) {
  if (pw.length < 8) return 0;
  let score = 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0–4
}

export function userNameExtractFirstLetter(
  firstName: string | undefined,
  lastName?: string,
) {
  let identifier: string[] = [];
  if (firstName) identifier.push(firstName.charAt(0).toUpperCase());
  if (lastName) identifier.push(lastName.charAt(0).toUpperCase());
  return identifier.join("");
}

export function formatDate(iso?: string) {
  if (!iso) return "-";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getLocalTime(date: string, timezone: boolean = false): string {
  return new Date(date).toLocaleTimeString("en-US", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    ...(timezone ? { timeZoneName: "short" } : {}),
  });
}

export function capitalizeFirstLetter(key: string) {
  return key.charAt(0).toUpperCase() + key.slice(1).toLowerCase();
}

export function getFormattedYear(key: string) {
  return new Date(key).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function getS3Url(key?: string | null) {
  if (!key) return "";
  if (key.startsWith("http")) return key;
  const base = import.meta.env.VITE_S3_BASE_URL;
  return `${base}${key}`;
}

export function formatRemainingTTL(expiresAt: number): string {
  const totalSeconds = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${seconds} seconds`;
  }

  return `${minutes} minutes ${seconds} seconds`;
}

export function extractMonthYear(date: string) {
  const formattedDate = new Date(date);
  return formattedDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const formatLastSeen = (
  value: string | Date | null | undefined,
): string => {
  if (!value) return "Never active";

  const date = new Date(value);
  const now = new Date();

  if (Number.isNaN(date.getTime())) return "Unknown";

  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const diffInMinutes = Math.floor(diffInSeconds / 60);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const time = date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  if (diffInSeconds < 60) {
    return "Last seen just now";
  }

  if (diffInMinutes < 60) {
    return `Last seen ${diffInMinutes} min ago`;
  }

  if (date >= today) {
    return `Last seen today at ${time}`;
  }

  if (date >= yesterday) {
    return `Last seen yesterday at ${time}`;
  }

  return `Last seen ${date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })} at ${time}`;
};

export function formatCallDuration(duration: number): string {
  const hours = Math.floor(duration / 3600);
  const minutes = Math.floor((duration % 3600) / 60);
  const seconds = duration % 60;

  const pad = (value: number) => String(value).padStart(2, "0");

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${pad(minutes)}:${pad(seconds)}`;
}

export function formatDateTime(
  date?: string | Date | null,
  timezone: boolean = false,
): string {
  if (!date) return "-";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "-";

  return value.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    ...(timezone ? { timeZoneName: "short" } : {}),
  });
}

export function formatDuration(duration: number): string {
  const totalSeconds = Math.max(0, Math.floor(duration));

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
}
