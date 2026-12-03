export type AuthenticatedIdentity = {
  user: { id: string; email: string };
  roles: string[];
};

export type ApiProblem = {
  type: string;
  title: string;
  status: number;
  code: string;
  instance?: string;
  detail?: string;
};

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly problem?: ApiProblem,
  ) {
    super(problem?.title ?? "Não foi possível concluir a operação.");
  }
}
