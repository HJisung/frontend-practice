import { gql, GraphQLClient } from "graphql-request";
const RESTORE_ACCESS_TOKEN = gql`
  mutation RestoreAccessToken {
    restoreAccessToken {
      accessToken
    }
  }
`;
export const getAccessToken = async () => {
  try {
    const grpahqlClient = new GraphQLClient(
      "https://main-practice.codebootcamp.co.kr/graphql",
      { credentials: "include" },
    );
    const result = await grpahqlClient.request(RESTORE_ACCESS_TOKEN);
    const newAccessToken = result.restoreAccessToken.accessToken;
    return newAccessToken ?? "";
  } catch (error) {
    console.log(error);
    return null;
  }
};
