"use client";

import {
  ApolloClient,
  ApolloLink,
  ApolloProvider,
  fromPromise,
  InMemoryCache,
} from "@apollo/client";
import createUploadLink from "apollo-upload-client/createUploadLink.mjs";
import { useAccessTokenStore } from "../stores/access-token-store";
import { useEffect, useMemo } from "react";
import { onError } from "@apollo/client/link/error";
import { setContext } from "@apollo/client/link/context";
import { getAccessToken } from "../libraries/get-access-token";
import { useLoadStore } from "../stores/load-store";
const cache = new InMemoryCache();

export default function ApolloSetting({
  children,
}: {
  children: React.ReactNode;
}) {
  const { accessToken, setAccessToken } = useAccessTokenStore();
  const { setIsLoaded } = useLoadStore();

  useEffect(() => {
    //새로고침하면 accessToken이 사라짐 그렇기에 refreshToken이 있으면 accessToken으로 자동으로 다시 가져옴
    getAccessToken()
      .then((token) => setAccessToken(token)) // token은 string으로
      .finally(setIsLoaded);
  }, [setAccessToken, setIsLoaded]);

  const errorLink = useMemo(
    () =>
      // 요청단계에서는 그냥 통과
      // 응답 단계에서 에러가 있으면 해당 응답을 체크해서 다시 재요청
      onError(({ graphQLErrors, operation, forward }) => {
        // 에러가 없으면 그냥 통과
        if (!graphQLErrors) return;
        // 에러에 "UNAUTHENTICATED" 이 있으면 hasUnauth는 true 이므로 에러 처리를 실행
        const hasUnauth = graphQLErrors.some(
          (e) => e.extensions?.code === "UNAUTHENTICATED",
        );
        if (!hasUnauth) return;

        // "UNAUTHENTICATED"는 토큰 만료 에러이기에 refreshToken을 이용해서 다시 accessToken을 발급 하고 오류가난 해당 query를 재요청
        return fromPromise(
          getAccessToken().then((newToken) => {
            setAccessToken(newToken);
            operation.setContext(({ headers = {} }) => ({
              headers: {
                ...headers,
                Authorization: newToken ? `Bearer ${newToken}` : "",
              },
            }));
          }),
        ).flatMap(() => forward(operation));
      }),
    [setAccessToken],
  );

  const authLink = useMemo(
    // 요청 전에 실행되는 링크 accessToken이 있으면 헤더에 authorization에 bearer 를 추가 없으면 추가 x
    () =>
      setContext((_, { headers }) => ({
        headers: {
          ...headers,
          Authorization: accessToken ? `Bearer ${accessToken}` : "",
        },
      })),
    [accessToken],
  );

  const uploadLink = useMemo(
    //
    () =>
      // 원래는 httpLink로 graphql 요청만 가능하지만 이미지 파일 업로드요청 까지 해주는게 createUploadLink
      createUploadLink({
        uri: "https://main-practice.codebootcamp.co.kr/graphql",
        credentials: "include",
      }),
    [],
  );
  const client = useMemo(
    () =>
      new ApolloClient({
        // 아폴로 링크랑 요청단계에서 요청 수정, 중단, 재시도과 응답 가공을 하는것을 말함
        link: ApolloLink.from([errorLink, authLink, uploadLink]),
        // cache: new InMemoryCache(), => accessToken이 변경되서 리랜더 되면 새로만들어짐 > 캐시 나라감
        cache, // 컴포넌트는 새로만들어져도 글로벌 스테이트는 유지됨
      }),
    [errorLink, authLink, uploadLink],
  );

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
/**
 * 
 * 모든 페이지

접속 > getaccesstoken으로 refreshtoken이 있으면 accesstoken을 발급 못받아도 파이널리로 로딩 전역변수에 로딩이 끝났다고 true 보내기

로그인 전용 페이지

getAccesstoken으로 accestoken 가져오기 만약 없으면 withlogincheck 함수로 로그인 페이지 보내기

authlink로 accesstoken있을때 헤더에 추가해주기
createuploadlink로 요청

만약 이용중 accestoken 만료가 되면 onerror롤 체크해서 재발급후 재요청 만약 refresh토큰 기간까지 끝나서 없으면 accesstoken을 빈값으로 넣어서 로그인 페이지 보내기
 */
