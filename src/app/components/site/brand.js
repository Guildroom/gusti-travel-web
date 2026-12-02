import Image from "next/image";

export default function BrandImages({ stacked = false, priority = false }) {
  if (stacked) {
    return (
      <Image
        className="brand-stacked"
        src="/brand/sunya-stacked.png"
        alt="Sunya Journeys"
        width={888}
        height={584}
        priority={priority}
      />
    );
  }

  return (
    <>
      <Image
        className="brand-emblem"
        src="/brand/sunya-emblem.png"
        alt=""
        width={489}
        height={327}
        priority={priority}
      />
      <Image
        className="brand-wordmark"
        src="/brand/sunya-wordmark.png"
        alt="Sunya Journeys"
        width={888}
        height={209}
        priority={priority}
      />
    </>
  );
}
