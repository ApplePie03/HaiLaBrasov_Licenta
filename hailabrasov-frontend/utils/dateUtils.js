export const formatDateRange = (startStr, endStr) => {
  if (!startStr) return null;
  try {
    const d1 = new Date(startStr);
    if (isNaN(d1.getTime())) return startStr;

    if (!endStr) {
      return d1.toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    const d2 = new Date(endStr);
    if (isNaN(d2.getTime()))
      return d1.toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

    if (d1.getTime() === d2.getTime()) {
      return d1.toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    if (
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear()
    ) {
      return `${d1.getDate()} - ${d2.getDate()} ${d1.toLocaleDateString("ro-RO", { month: "long", year: "numeric" })}`;
    }

    if (d1.getFullYear() === d2.getFullYear()) {
      return `${d1.getDate()} ${d1.toLocaleDateString("ro-RO", { month: "long" })} - ${d2.getDate()} ${d2.toLocaleDateString("ro-RO", { month: "long", year: "numeric" })}`;
    }

    return `${d1.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })} - ${d2.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}`;
  } catch {
    return startStr;
  }
};

export const formatSubmittedDate = (dateStr) => {
  if (!dateStr) return "Dată necunoscută";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return `Propus pe: ${d.toLocaleDateString("ro-RO", { day: "2-digit", month: "2-digit", year: "numeric" })}`;
  } catch {
    return dateStr;
  }
};
