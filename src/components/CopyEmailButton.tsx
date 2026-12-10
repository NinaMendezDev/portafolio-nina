import { useState } from "react";

interface Props {
  email: string;
  copiedText: string;
}

export default function CopyEmailButton({ email, copiedText }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition cursor-pointer"
    >
      {copied ? copiedText : email}
    </button>
  );
}