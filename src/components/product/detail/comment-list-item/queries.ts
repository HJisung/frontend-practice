import { gql } from "@apollo/client";

export const FETCH_TRAVEL_PRODUCT_QUESTION_ANSWERS = gql`
  query fetchTravelproductQuestionAnswers(
    $page: Int
    $travelproductQuestionId: ID!
  ) {
    fetchTravelproductQuestionAnswers(
      page: $page
      travelproductQuestionId: $travelproductQuestionId
    ) {
      _id
      contents
      user {
        name
        email
        createdAt
      }
    }
  }
`;
export const DELETE_TRAVEL_PRODUCT_QUESTION_ANSWER = gql`
  mutation deleteTravelproductQuestionAnswer(
    $travelproductQuestionAnswerId: ID!
  ) {
    deleteTravelproductQuestionAnswer(
      travelproductQuestionAnswerId: $travelproductQuestionAnswerId
    )
  }
`;
