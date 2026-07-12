import { CalendarOutlined } from "@ant-design/icons";
import { DatePicker, Space } from "antd";
import { Dispatch, SetStateAction } from "react";

export const SearchPicker = ({
  setStartDate,
  setEndDate,
}: {
  setStartDate: Dispatch<SetStateAction<string>>;
  setEndDate: Dispatch<SetStateAction<string>>;
}) => {
  const { RangePicker } = DatePicker;
  return (
    <Space vertical size={12}>
      <RangePicker
        className="h-[48px] w-[290px] bg-[#f2f2f2] border-none rounded-[10px] px-4 flex items-center shadow-none focus:shadow-none"
        showTime={{ format: "HH:mm" }}
        format="YYYY-MM-DD HH:mm"
        placeholder={["YYYY.MM.DD", "YYYY.MM.DD"]}
        separator=" - "
        suffixIcon={<CalendarOutlined />}
        onChange={(_, dateString) => {
          const start = Array.isArray(dateString) ? dateString[0] : "";
          const end = Array.isArray(dateString) ? dateString[1] : "";
          setStartDate(start || "");
          setEndDate(end || "");
        }}
      />
    </Space>
  );
};
