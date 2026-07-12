export const RequiredLabel = ({
  fontSize,
  children,
}: {
  fontSize?: number;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={`h-6 font-[400] after:content-["_*"] after:text-[#f66a6a]`}
      style={{ fontSize: fontSize ?? 16 }}
    >
      {children}
    </div>
  );
};
