// 1) 왜 문제가 생기냐 (동시 만료 Race Condition)

// 예를 들어 페이지 로드 시에 쿼리 5개가 동시에 나간다고 치자.

// accessToken 만료된 상태

// Q1, Q2, Q3, Q4, Q5 모두 UNAUTHENTICATED로 떨어짐

// errorLink는 요청마다 실행되니까:

// Q1이 refresh 호출

// Q2도 refresh 호출

// Q3도 refresh 호출...

// refresh 요청이 동시에 여러 번 날아감

// 이게 왜 위험하냐?

// refresh는 보통 “1회성”이거나 서버가 마지막 토큰만 유효하게 만들거나

// refresh 결과를 서로 덮어쓰면서 새 토큰이 꼬임

// 어떤 요청은 옛 토큰으로 재시도해버려서 다시 UNAUTHENTICATED → 무한 재시도/취소(canceled)/간헐 403 같은 현상

import { fromPromise } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { getAccessToken } from "../libraries/get-access-token";
import { useAccessTokenStore } from "../stores/access-token-store";

// 🔥 모듈 스코프(파일 최상단)에 둬야 전역처럼 동작함
let isRefreshing = false;
let pendingResolvers: Array<(token: string) => void> = [];
let pendingRejectors: Array<(err: unknown) => void> = [];

function enqueueRequest() {
  return new Promise<string>((resolve, reject) => {
    pendingResolvers.push(resolve);
    pendingRejectors.push(reject);
  });
}

function resolveQueue(token: string) {
  pendingResolvers.forEach((resolve) => resolve(token));
  pendingResolvers = [];
  pendingRejectors = [];
}

function rejectQueue(err: unknown) {
  pendingRejectors.forEach((reject) => reject(err));
  pendingResolvers = [];
  pendingRejectors = [];
}

export const errorLink = onError(({ graphQLErrors, operation, forward }) => {
  if (!graphQLErrors) return;

  const isUnauth = graphQLErrors.some(
    (e) => e.extensions?.code === "UNAUTHENTICATED",
  );
  if (!isUnauth) return;

  // ✅ 이미 refresh 중이면: 큐에 등록해서 새 토큰 올 때까지 기다린 뒤 재시도
  if (isRefreshing) {
    return fromPromise(enqueueRequest()).flatMap((newToken) => {
      operation.setContext(({ headers = {} }) => ({
        headers: {
          ...headers,
          Authorization: newToken ? `Bearer ${newToken}` : "",
        },
      }));
      return forward(operation);
    });
  }

  // ✅ refresh 시작
  isRefreshing = true;

  return fromPromise(
    getAccessToken()
      .then((newToken) => {
        // refresh 성공
        isRefreshing = false;

        // store 업데이트 (zustand 훅은 여기서 직접 못 쓰니, 보통 setState를 사용)
        useAccessTokenStore.getState().setAccessToken(newToken);

        // 대기열 풀기
        resolveQueue(newToken);

        // 현재 실패했던 요청도 새 토큰으로 재시도
        operation.setContext(({ headers = {} }) => ({
          headers: {
            ...headers,
            Authorization: newToken ? `Bearer ${newToken}` : "",
          },
        }));

        return newToken;
      })
      .catch((err) => {
        // refresh 실패
        isRefreshing = false;

        // 대기열도 전부 실패 처리
        rejectQueue(err);

        // 여기서 로그아웃/리다이렉트 같은 “종료”가 보통 필요
        useAccessTokenStore.getState().setAccessToken("");

        throw err;
      }),
  ).flatMap(() => forward(operation));
});
