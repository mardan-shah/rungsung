const sentenceCaseFormatter = new Intl.Segmenter("en", {
  granularity: "word",
});

export function formatCurrency(
  value: number,
  currency = "PKR",
  locale = "en-PK",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPlainNumber(value: number, locale = "en-PK") {
  return new Intl.NumberFormat(locale).format(value);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toTitleCase(value: string) {
  return value
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

export function toSentenceCase(value: string) {
  const trimmed = value.trim();
  const segments = Array.from(sentenceCaseFormatter.segment(trimmed));
  const firstWord = segments.find((segment) => segment.isWordLike);

  if (!firstWord) {
    return trimmed;
  }

  return (
    trimmed.slice(0, firstWord.index) +
    firstWord.segment.charAt(0).toUpperCase() +
    firstWord.segment.slice(1) +
    trimmed.slice(firstWord.index + firstWord.segment.length)
  );
}

export function truncateText(value: string, length: number) {
  if (value.length <= length) {
    return value;
  }

  return `${value.slice(0, Math.max(0, length - 3)).trimEnd()}...`;
}

export function getImageUrl(pathOrUrl: string) {
  if (/^https?:\/\//.test(pathOrUrl)) {
    return pathOrUrl;
  }

  return pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
}

export function parseCurrencyInput(value: string) {
  const normalized = value.replace(/[^\d.]/g, "");
  const parsed = Number(normalized);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function buildPublicImageUrl(baseUrl: string, key: string) {
  const normalizedBaseUrl = /^https?:\/\//i.test(baseUrl) ? baseUrl : `https://${baseUrl}`;
  const sanitizedBaseUrl = normalizedBaseUrl.replace(/\/+$/, "");
  const sanitizedKey = key.replace(/^\/+/, "");

  return `${sanitizedBaseUrl}/${sanitizedKey}`;
}

export function getImageObjectPosition(image: {
  positionX?: number;
  positionY?: number;
}) {
  return `${image.positionX ?? 50}% ${image.positionY ?? 50}%`;
}
