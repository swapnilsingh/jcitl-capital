import Image from "next/image";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo/white_logo.png"
      alt="JCiTL"
      width={1000}
      height={1000}
      priority
      className={`w-auto ${className}`}
    />
  );
}
