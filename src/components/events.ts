export function track(event: string, source: string) {
  const w = window as Window & { dataLayer?: Array<Record<string, string>> };
  (w.dataLayer ??= []).push({ event, source });
}
