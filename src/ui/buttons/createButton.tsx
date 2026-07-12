import { FormOutlined } from "@ant-design/icons";

export const CreateButton = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <button
      onClick={onClick}
      className="whitespace-nowrap flex justify-center items-center gap-2 font-[600] bg-[#2974e5] text-white h-12 px-3 py-4 rounded-lg"
    >
      <FormOutlined />
      {children}
    </button>
  );
};
