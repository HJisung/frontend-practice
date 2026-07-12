import { gql } from "@apollo/client";

export const TOGGLE_TRAVEL_PRODUC_TPICK = gql`
  mutation toggleTravelproductPick($travelproductId: ID!) {
    toggleTravelproductPick(travelproductId: $travelproductId)
  }
`;
