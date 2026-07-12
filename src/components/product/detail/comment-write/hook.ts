import { ChangeEvent, useState } from "react";
import { ICommentWriteProps } from "./types";
import { ApolloError, useMutation } from "@apollo/client";
import {
  CreateTravelproductQuestionAnswerDocument,
  CreateTravelproductQuestionDocument,
  FetchTravelproductQuestionAnswersDocument,
  FetchTravelproductQuestionsDocument,
  UpdateTravelproductQuestionAnswerDocument,
  UpdateTravelproductQuestionDocument,
} from "@/commons/graphql/graphql";

export const useCommentWrite = ({
  mode,
  onSuccess,
  travelproductId,
  data,
}: ICommentWriteProps) => {
  const MAX_LENGTH = 100;
  const [contents, setContents] = useState(data?.contents ?? "");

  const [createTravelproductQuestion] = useMutation(
    CreateTravelproductQuestionDocument,
  );
  const [updateTravelproductQuestion] = useMutation(
    UpdateTravelproductQuestionDocument,
  );
  const [createTravelproductQuestionAnswer] = useMutation(
    CreateTravelproductQuestionAnswerDocument,
  );
  const [updateTravelproductQuestionAnswer] = useMutation(
    UpdateTravelproductQuestionAnswerDocument,
  );
  const isEdit = mode === "questionEdit" || mode === "answerEdit";

  const isDisabled = !contents;

  const onChangeContents = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const text = event.target.value;
    if (text.length > MAX_LENGTH) return;
    setContents(text);
  };

  const onClickSubmit = async () => {
    if (mode === "questionCreate") {
      if (!travelproductId) return;

      await createTravelproductQuestion({
        variables: {
          createTravelproductQuestionInput: { contents },
          travelproductId,
        },
        refetchQueries: [
          {
            query: FetchTravelproductQuestionsDocument,
            variables: { page: 1, travelproductId },
          },
        ],
        awaitRefetchQueries: true,
      });
      setContents("");
      return;
    }
    if (mode === "answerCreate") {
      const id = data?._id;
      if (!id) return;
      await createTravelproductQuestionAnswer({
        variables: {
          createTravelproductQuestionAnswerInput: { contents },
          travelproductQuestionId: id,
        },
        refetchQueries: [
          {
            query: FetchTravelproductQuestionAnswersDocument,
            variables: { page: 1, travelproductQuestionId: id },
          },
        ],
        awaitRefetchQueries: true,
      });
      onSuccess?.();
      setContents("");
      return;
    }
  };

  const onClickUpdate = async () => {
    try {
      if (mode === "questionEdit") {
        const id = data?._id;
        if (!id) return;

        await updateTravelproductQuestion({
          variables: {
            updateTravelproductQuestionInput: { contents },
            travelproductQuestionId: id,
          },
        });

        onSuccess?.();
        return;
      }

      if (mode === "answerEdit") {
        // await updateTravelproductAnswer({ ... })
        const id = data?._id;
        if (!id) return;
        await updateTravelproductQuestionAnswer({
          variables: {
            updateTravelproductQuestionAnswerInput: { contents },
            travelproductQuestionAnswerId: id,
          },
        });
        onSuccess?.();
        return;
      }
    } catch (error) {
      if (error instanceof ApolloError) {
        const message = error.graphQLErrors[0]?.message;
        console.log(message);
      }
    }
  };

  const handleCommentClick = () => {
    if (isEdit) {
      onClickUpdate();
    } else {
      onClickSubmit();
    }
  };
  return {
    isEdit,
    MAX_LENGTH,
    disabled: isDisabled,
    contents,
    onChangeContents,
    handleCommentClick,
  };
};
