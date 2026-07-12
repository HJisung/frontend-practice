export const CoordinateInput = ({
  lat,
  lng,
}: {
  lat?: number;
  lng?: number;
}) => {
  return (
    <div className="flex flex-col gap-4">
      {/* LAT/LNG는 API 연동 전까지 disabled 유지 */}
      <div className="flex flex-col gap-2">
        <div>위도(LAT)</div>
        <input
          type="text"
          placeholder="주소를 먼저 입력해 주세요."
          className="w-full px-4 py-3 bg-[#E4E4E4] rounded-lg text-[#919191]"
          value={lat}
          disabled
        />
      </div>
      <div className="flex flex-col gap-2">
        <div>경도(LNG)</div>
        <input
          type="text"
          placeholder="주소를 먼저 입력해 주세요."
          className="w-full px-4 py-3 bg-[#E4E4E4] rounded-lg text-[#919191]"
          value={lng}
          disabled
        />
      </div>
    </div>
  );
};
