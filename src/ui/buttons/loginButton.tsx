export const LoginButton = ({
  children,
  // onClick,
}: {
  children: React.ReactNode;
  // onClick: () => void;
}) => {
  return (
    <button
      className="w-full rounded-lg flex justify-center items-center text-white bg-[#2974E5] px-3 py-4"
      // onClick={onClick}
    >
      {children}
    </button>
  );
};
