import { useMemo, useState } from "react";
import { FieldValues, Path, useFormContext } from "react-hook-form";
interface IInputTagsBaseProps<T> {
  keyname: Path<T>;
  tags?: string[];
}
export const InputTags = <T extends FieldValues>(
  props: IInputTagsBaseProps<T>,
) => {
  const { setValue } = useFormContext<T>();
  const [tagInput, setTagInput] = useState("");

  const safeTags = useMemo(() => props.tags ?? [], [props.tags]);
  const addTag = (raw: string) => {
    const next = raw.trim();
    if (!next) return;

    // # 제거, 공백 내부 정리 등 필요하면 여기서 전처리
    const normalized = next.replace(/^#/, "");

    // 중복 방지
    if (safeTags.includes(normalized)) return;

    const nextTags = [...safeTags, normalized];
    setValue(props.keyname as Path<T>, nextTags as any, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };
  const removeTag = (tag: string) => {
    const nextTags = safeTags.filter((t: string) => t !== tag);
    setValue(props.keyname as Path<T>, nextTags as any, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const onKeyDownTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    addTag(tagInput);
    setTagInput("");
  };

  return (
    <div className="flex flex-col gap-2">
      <div>태그 입력</div>
      <input
        type="text"
        placeholder="태그를 입력하고 Enter를 누르세요."
        className="w-full h-12 border border-[#d4d3d3] rounded-lg px-4 py-3 resize-none "
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
        onKeyDown={onKeyDownTagInput}
      />
      <div className="flex gap-2 flex-wrap">
        {safeTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="
                  px-3 py-1 rounded-full
                  bg-gray-200 text-sm
                  cursor-pointer
                  "
            onClick={() => removeTag(tag)}
            title="클릭해서 삭제"
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  );
};
