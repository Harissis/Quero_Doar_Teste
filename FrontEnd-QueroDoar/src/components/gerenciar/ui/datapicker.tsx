"use client";

import * as React from "react";

export function DatePicker({
  selected,
  onSelect,
}: {
  selected?: string;
  onSelect: (date: Date | undefined) => void;
}) {
  const [value, setValue] = React.useState<string | undefined>(
    selected ?? undefined
  );

  React.useEffect(() => {
    setValue(selected ?? undefined);
  }, [selected]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    setValue(v);
    onSelect(v ? new Date(v) : undefined);
  }

  return (
    <input
      type="date"
      value={value ?? ""}
      onChange={handleChange}
      className="border rounded-md px-3 py-2 focus:border-[#2b7cd3] focus:ring-2 focus:ring-[#2b7cd3]/20"
    />
  );
}
