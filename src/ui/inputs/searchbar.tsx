import { SearchOutlined } from "@ant-design/icons";
import { ChangeEvent } from "react";

export const SearchBar = ({
  placeholder,
  onChange,
}: {
  placeholder: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="h-12 w-full xl:w-[640px] flex gap-2 text-[#919191] bg-[#f2f2f2] border  border-[#f2f2f2] rounded-lg p-3">
      <SearchOutlined />
      <input
        type="text"
        className="w-full bg-[#f2f2f2] text-[#919191]"
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
};
