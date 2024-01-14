import { FieldValues } from "react-hook-form";

export interface ILoginUser extends FieldValues {
  email: string;
  password: string;
}
