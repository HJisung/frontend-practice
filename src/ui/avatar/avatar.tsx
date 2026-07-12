"use client";

import Image from "next/image";

export const Avatar = ({
  picture,
  size = 40,
}: {
  picture?: string | null;
  size?: number;
}) => {
  if (!picture) {
    return (
      <div
        className={`relative aspect-square rounded-full overflow-hidden `}
        style={{ width: size, height: size }}
      >
        <Image
          src={`/assets/profile_image.png`}
          alt="프로필 이미지"
          fill
          sizes="100vw"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square rounded-full overflow-hidden`}
      style={{ width: size, height: size }}
    >
      <Image
        src={`https://storage.googleapis.com/${picture}`}
        alt="프로필 이미지"
        fill
        sizes="100vw"
      />
    </div>
  );
};
