import React from "react";

export const ErrorComment = ({
  children,
  size = 12,
}: {
  children: React.ReactNode;
  size?: number;
}) => {
  return (
    <div className={`font-[400] text-[#F66A6A] text-[${size}px] pl-2 `}>
      {children}
    </div>
  );
};
