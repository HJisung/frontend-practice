import { gql } from "@apollo/client";
import { Dispatch, SetStateAction } from "react";

export interface LoginInputProps {
  setEmail: Dispatch<SetStateAction<string>>;
  setPassword: Dispatch<SetStateAction<string>>;
  error: boolean;
}
export interface JoinInputProps {
  email: string;
  password: string;
  passwordCheck?: string;
  name?: string;
  setEmail: Dispatch<SetStateAction<string>>;
  setPassword: Dispatch<SetStateAction<string>>;
  setPasswordCheck: Dispatch<SetStateAction<string>>;
  setName: Dispatch<SetStateAction<string>>;
  error: boolean;
  // emailError: boolean;
}
export const LOGIN_USER = gql`
  mutation loginUser($email: String!, $password: String!) {
    loginUser(email: $email, password: $password) {
      accessToken
    }
  }
`;
export const CREATE_USER = gql`
  mutation createUser($createUserInput: CreateUserInput!) {
    createUser(createUserInput: $createUserInput) {
      _id
    }
  }
`;
