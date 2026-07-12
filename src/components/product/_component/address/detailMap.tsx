import { Map, MapMarker } from "react-kakao-maps-sdk";

export const DetailMap = ({
  lat,
  lng,
}: {
  lat?: number | string;
  lng?: number | string;
}) => {
  lat = Number(lat);
  lng = Number(lng);
  return lng && lat ? (
    <Map
      center={{ lat, lng }}
      className="h-full bg-[#E4E4E4] rounded-lg text-[#919191] flex items-center justify-center"
      level={3}
      draggable={false}
    >
      <MapMarker position={{ lat, lng }}></MapMarker>
    </Map>
  ) : (
    <div className="h-full bg-[#E4E4E4] rounded-lg text-[#919191] flex items-center justify-center">
      주소를 먼저 입력해 주세요.
    </div>
  );
};
