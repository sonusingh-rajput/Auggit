export function openSalesEmailDraft(subject: string, fields: Record<string, string>) {
  const body = Object.entries(fields)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  const mailtoUrl = `mailto:sales@auggit.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
}
