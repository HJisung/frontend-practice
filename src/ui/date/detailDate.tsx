export const DetailDate = ({
  date,
  fontSize = 14,
}: {
  date: string;
  fontSize?: number;
}) => {
  return (
    <div className="text-[#818181]" style={{ fontSize }}>
      {date?.slice(0, 10)}
    </div>
  );
};
